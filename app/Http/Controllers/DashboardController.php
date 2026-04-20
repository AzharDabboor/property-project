<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Property;
use App\Models\Auction;
use App\Models\AuctionBid;
use App\Models\PurchasePayment;
use App\Models\PropertyPurchaseRequest;
use App\Models\PropertyActionRequest;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * الحصول على الإحصائيات العامة
     */
    public function getStats(Request $request)
    {
        $period = $request->get('period', 'monthly');
        
        $stats = [
            'overview' => [
                'total_users' => User::count(),
                'active_users' => User::where('is_active', true)->count(),
                'total_properties' => Property::count(),
                'active_properties' => Property::where('status', 'active')->count(),
                'total_auctions' => Auction::count(),
                'active_auctions' => Auction::where('status', 'active')->count(),
                'total_revenue' => PurchasePayment::where('status', 'completed')->sum('amount'),
                'pending_requests' => PropertyActionRequest::where('status', 'pending')->count(),
            ],
            'growth_data' => $this->getGrowthData($period),
            'revenue_chart' => $this->getRevenueChart($period),
            'property_distribution' => $this->getPropertiesByType(),
            'auction_performance' => $this->getAuctionSuccessRate(),
            'recent_activities' => $this->getRecentActivities(),
            'top_performers' => $this->getTopPerformers()
        ];

        return response()->json([
            'status' => 'success',
            'data' => $stats
        ]);
    }

    /**
     * الحصول على إحصائيات العقارات
     */
    public function getPropertyStats(Request $request)
    {
        $period = $request->get('period', 'monthly');
        
        $stats = [
            'overview' => [
                'total_properties' => Property::count(),
                'active_properties' => Property::where('status', 'active')->count(),
                'sold_properties' => Property::where('status', 'sold')->count(),
                'pending_properties' => Property::where('status', 'pending')->count(),
                'average_price' => Property::avg('price'),
                'total_value' => Property::sum('price')
            ],
            'properties_by_type' => $this->getPropertiesByType(),
            'properties_by_status' => $this->getPropertiesByStatus(),
            'price_distribution' => $this->getPriceDistribution(),
            'properties_timeline' => $this->getPropertiesTimeline($period),
            'location_stats' => $this->getLocationStats(),
            'recent_properties' => Property::with(['user', 'images'])
                ->latest()
                ->take(10)
                ->get()
        ];

        return response()->json([
            'status' => 'success',
            'data' => $stats
        ]);
    }

    /**
     * الحصول على إحصائيات المزادات المحسنة
     */
    public function getAuctionStats(Request $request)
    {
        $period = $request->get('period', 'monthly');
        
        $stats = [
            'overview' => [
                'total_auctions' => Auction::count(),
                'active_auctions' => Auction::where('status', 'active')->count(),
                'ended_auctions' => Auction::where('status', 'ended')->count(),
                'cancelled_auctions' => Auction::where('status', 'cancelled')->count(),
                'total_bids' => AuctionBid::count(),
                'average_bids_per_auction' => round(AuctionBid::count() / max(Auction::count(), 1), 2),
                'highest_bid' => AuctionBid::max('amount'),
                'total_auction_value' => Auction::where('status', 'ended')->sum('winning_bid_amount')
            ],
            'auction_timeline' => $this->getAuctionTimeline($period),
            'bid_activity' => $this->getBidActivity($period),
            'auction_success_rate' => $this->getAuctionSuccessRate(),
            'top_auctions' => $this->getTopAuctions(),
            'recent_auctions' => Auction::with(['property', 'property.images', 'bids'])
                ->latest()
                ->take(10)
                ->get()
        ];

        return response()->json([
            'status' => 'success',
            'data' => $stats
        ]);
    }

    /**
     * الحصول على إحصائيات المستخدمين المحسنة
     */
    public function getUserStats(Request $request)
    {
        $period = $request->get('period', 'monthly');
        
        $stats = [
            'overview' => [
                'total_users' => User::count(),
                'active_users' => User::where('is_active', true)->count(),
                'inactive_users' => User::where('is_active', false)->count(),
                'admins' => User::where('role', 'admin')->count(),
                'regular_users' => User::where('role', 'user')->count(),
                'users_with_properties' => User::whereHas('properties')->count(),
                'users_with_bids' => User::whereHas('auctionBids')->count()
            ],
            'user_growth' => $this->getUserGrowth($period),
            'user_activity' => $this->getUserActivity($period),
            'top_users' => $this->getTopUsers(),
            'recent_users' => User::latest()->take(10)->get()
        ];

        return response()->json([
            'status' => 'success',
            'data' => $stats
        ]);
    }

    /**
     * الحصول على إحصائيات المدفوعات المحسنة
     */
    public function getPaymentStats(Request $request)
    {
        $period = $request->get('period', 'monthly');
        
        $stats = [
            'overview' => [
                'total_transactions' => PurchasePayment::count(),
                'completed_transactions' => PurchasePayment::where('status', 'completed')->count(),
                'pending_transactions' => PurchasePayment::where('status', 'pending')->count(),
                'failed_transactions' => PurchasePayment::where('status', 'failed')->count(),
                'total_revenue' => PurchasePayment::where('status', 'completed')->sum('amount'),
                'average_transaction' => PurchasePayment::where('status', 'completed')->avg('amount'),
                'success_rate' => $this->getPaymentSuccessRate()
            ],
            'revenue_timeline' => $this->getRevenueTimeline($period),
            'payment_methods' => $this->getPaymentMethods(),
            'transaction_trends' => $this->getTransactionTrends($period),
            'recent_transactions' => PurchasePayment::with(['purchaseRequest', 'purchaseRequest.property'])
                ->latest()
                ->take(10)
                ->get()
        ];

        return response()->json([
            'status' => 'success',
            'data' => $stats
        ]);
    }

    /**
     * بيانات النمو العام
     */
    private function getGrowthData($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $data[] = [
                'date' => $date['label'],
                'users' => User::where('created_at', '<=', $date['end'])->count(),
                'properties' => Property::where('created_at', '<=', $date['end'])->count(),
                'auctions' => Auction::where('created_at', '<=', $date['end'])->count(),
                'revenue' => PurchasePayment::where('status', 'completed')
                    ->where('created_at', '<=', $date['end'])
                    ->sum('amount')
            ];
        }

        return $data;
    }

    /**
     * مخطط الإيرادات
     */
    private function getRevenueChart($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $revenue = PurchasePayment::where('status', 'completed')
                ->whereBetween('created_at', [$date['start'], $date['end']])
                ->sum('amount');

            $data[] = [
                'period' => $date['label'],
                'revenue' => $revenue,
                'transactions' => PurchasePayment::where('status', 'completed')
                    ->whereBetween('created_at', [$date['start'], $date['end']])
                    ->count()
            ];
        }

        return $data;
    }

    /**
     * توزيع العقارات حسب النوع
     */
    private function getPropertiesByType()
    {
        return Property::select('type', DB::raw('count(*) as count'))
            ->groupBy('type')
            ->get()
            ->map(function ($item) {
                return [
                    'name' => $this->getTypeLabel($item->type),
                    'value' => $item->count,
                    'type' => $item->type
                ];
            });
    }

    /**
     * توزيع العقارات حسب الحالة
     */
    private function getPropertiesByStatus()
    {
        return Property::select('status', DB::raw('count(*) as count'))
            ->groupBy('status')
            ->get()
            ->map(function ($item) {
                return [
                    'name' => $this->getStatusLabel($item->status),
                    'value' => $item->count,
                    'status' => $item->status
                ];
            });
    }

    /**
     * توزيع الأسعار
     */
    private function getPriceDistribution()
    {
        return [
            ['range' => '0 - 100K', 'count' => Property::where('price', '<', 100000)->count()],
            ['range' => '100K - 500K', 'count' => Property::whereBetween('price', [100000, 500000])->count()],
            ['range' => '500K - 1M', 'count' => Property::whereBetween('price', [500000, 1000000])->count()],
            ['range' => '1M - 2M', 'count' => Property::whereBetween('price', [1000000, 2000000])->count()],
            ['range' => '2M+', 'count' => Property::where('price', '>', 2000000)->count()]
        ];
    }

    /**
     * الخط الزمني للعقارات
     */
    private function getPropertiesTimeline($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $data[] = [
                'period' => $date['label'],
                'created' => Property::whereBetween('created_at', [$date['start'], $date['end']])->count(),
                'sold' => Property::where('status', 'sold')
                    ->whereBetween('updated_at', [$date['start'], $date['end']])
                    ->count()
            ];
        }

        return $data;
    }

    /**
     * إحصائيات المواقع
     */
    private function getLocationStats()
    {
        return Property::select('location', DB::raw('count(*) as count'), DB::raw('avg(price) as avg_price'))
            ->groupBy('location')
            ->orderBy('count', 'desc')
            ->take(10)
            ->get()
            ->map(function ($item) {
                return [
                    'location' => $item->location,
                    'count' => $item->count,
                    'avg_price' => round($item->avg_price, 2)
                ];
            });
    }

    /**
     * الخط الزمني للمزادات
     */
    private function getAuctionTimeline($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $data[] = [
                'period' => $date['label'],
                'created' => Auction::whereBetween('created_at', [$date['start'], $date['end']])->count(),
                'ended' => Auction::where('status', 'ended')
                    ->whereBetween('updated_at', [$date['start'], $date['end']])
                    ->count(),
                'total_bids' => AuctionBid::whereBetween('created_at', [$date['start'], $date['end']])->count()
            ];
        }

        return $data;
    }

    /**
     * نشاط المزايدة
     */
    private function getBidActivity($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $bids = AuctionBid::whereBetween('created_at', [$date['start'], $date['end']]);
            
            $data[] = [
                'period' => $date['label'],
                'bids' => $bids->count(),
                'avg_amount' => round($bids->avg('amount') ?? 0, 2),
                'unique_bidders' => $bids->distinct('user_id')->count()
            ];
        }

        return $data;
    }

    /**
     * معدل نجاح المزادات
     */
    private function getAuctionSuccessRate()
    {
        $totalAuctions = Auction::where('status', 'ended')->count();
        $successfulAuctions = Auction::where('status', 'ended')
            ->whereNotNull('winner_id')
            ->count();

        return [
            'total' => $totalAuctions,
            'successful' => $successfulAuctions,
            'rate' => $totalAuctions > 0 ? round(($successfulAuctions / $totalAuctions) * 100, 2) : 0
        ];
    }

    /**
     * أفضل المزادات
     */
    private function getTopAuctions()
    {
        return Auction::with(['property', 'winner'])
            ->where('status', 'ended')
            ->whereNotNull('winning_bid_amount')
            ->orderBy('winning_bid_amount', 'desc')
            ->take(5)
            ->get();
    }

    /**
     * نمو المستخدمين
     */
    private function getUserGrowth($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $data[] = [
                'period' => $date['label'],
                'new_users' => User::whereBetween('created_at', [$date['start'], $date['end']])->count(),
                'total_users' => User::where('created_at', '<=', $date['end'])->count()
            ];
        }

        return $data;
    }

    /**
     * نشاط المستخدمين
     */
    private function getUserActivity($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $data[] = [
                'period' => $date['label'],
                'active_users' => User::where('last_login_at', '>=', $date['start'])
                    ->where('last_login_at', '<=', $date['end'])
                    ->count(),
                'new_properties' => Property::whereBetween('created_at', [$date['start'], $date['end']])->count(),
                'new_bids' => AuctionBid::whereBetween('created_at', [$date['start'], $date['end']])->count()
            ];
        }

        return $data;
    }

    /**
     * أفضل المستخدمين
     */
    private function getTopUsers()
    {
        return [
            'by_properties' => User::withCount('properties')
                ->orderBy('properties_count', 'desc')
                ->take(5)
                ->get(),
            'by_bids' => User::withCount('auctionBids')
                ->orderBy('auction_bids_count', 'desc')
                ->take(5)
                ->get(),
            'by_revenue' => User::select('users.*', DB::raw('SUM(purchase_payments.amount) as total_spent'))
                ->join('property_purchase_requests', 'users.id', '=', 'property_purchase_requests.buyer_id')
                ->join('purchase_payments', 'property_purchase_requests.id', '=', 'purchase_payments.purchase_request_id')
                ->where('purchase_payments.status', 'completed')
                ->groupBy('users.id')
                ->orderBy('total_spent', 'desc')
                ->take(5)
                ->get()
        ];
    }

    /**
     * الخط الزمني للإيرادات
     */
    private function getRevenueTimeline($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $payments = PurchasePayment::where('status', 'completed')
                ->whereBetween('created_at', [$date['start'], $date['end']]);

            $data[] = [
                'period' => $date['label'],
                'revenue' => $payments->sum('amount'),
                'transactions' => $payments->count(),
                'avg_transaction' => round($payments->avg('amount') ?? 0, 2)
            ];
        }

        return $data;
    }

    /**
     * طرق الدفع
     */
    private function getPaymentMethods()
    {
        return PurchasePayment::select('payment_method', DB::raw('count(*) as count'), DB::raw('sum(amount) as total'))
            ->where('status', 'completed')
            ->groupBy('payment_method')
            ->get()
            ->map(function ($item) {
                return [
                    'method' => $item->payment_method ?? 'غير محدد',
                    'count' => $item->count,
                    'total' => $item->total
                ];
            });
    }

    /**
     * اتجاهات المعاملات
     */
    private function getTransactionTrends($period)
    {
        $dates = $this->getDateRange($period);
        $data = [];

        foreach ($dates as $date) {
            $data[] = [
                'period' => $date['label'],
                'completed' => PurchasePayment::where('status', 'completed')
                    ->whereBetween('created_at', [$date['start'], $date['end']])
                    ->count(),
                'pending' => PurchasePayment::where('status', 'pending')
                    ->whereBetween('created_at', [$date['start'], $date['end']])
                    ->count(),
                'failed' => PurchasePayment::where('status', 'failed')
                    ->whereBetween('created_at', [$date['start'], $date['end']])
                    ->count()
            ];
        }

        return $data;
    }

    /**
     * معدل نجاح المدفوعات
     */
    private function getPaymentSuccessRate()
    {
        $total = PurchasePayment::count();
        $completed = PurchasePayment::where('status', 'completed')->count();

        return $total > 0 ? round(($completed / $total) * 100, 2) : 0;
    }

    /**
     * الأنشطة الأخيرة
     */
    private function getRecentActivities()
    {
        $activities = collect();

        // المستخدمين الجدد
        $newUsers = User::latest()->take(3)->get()->map(function ($user) {
            return [
                'type' => 'user_registered',
                'title' => 'مستخدم جديد',
                'description' => "انضم {$user->name} إلى المنصة",
                'time' => $user->created_at,
                'icon' => 'user-plus'
            ];
        });

        // العقارات الجديدة
        $newProperties = Property::with('user')->latest()->take(3)->get()->map(function ($property) {
            return [
                'type' => 'property_created',
                'title' => 'عقار جديد',
                'description' => "تم إضافة عقار جديد: {$property->title}",
                'time' => $property->created_at,
                'icon' => 'home'
            ];
        });

        // المزادات الجديدة
        $newAuctions = Auction::with('property')->latest()->take(3)->get()->map(function ($auction) {
            return [
                'type' => 'auction_created',
                'title' => 'مزاد جديد',
                'description' => "تم إنشاء مزاد جديد: {$auction->title}",
                'time' => $auction->created_at,
                'icon' => 'gavel'
            ];
        });

        return $activities->merge($newUsers)
            ->merge($newProperties)
            ->merge($newAuctions)
            ->sortByDesc('time')
            ->take(10)
            ->values();
    }

    /**
     * أفضل الأداء
     */
    private function getTopPerformers()
    {
        return [
            'top_properties' => Property::select('properties.*', DB::raw('COUNT(favorites.id) as favorites_count'))
                ->leftJoin('favorites', 'properties.id', '=', 'favorites.property_id')
                ->groupBy('properties.id')
                ->orderBy('favorites_count', 'desc')
                ->take(5)
                ->get(),
            'most_active_users' => User::withCount(['properties', 'auctionBids'])
                ->orderBy('properties_count', 'desc')
                ->take(5)
                ->get()
        ];
    }

    /**
     * الحصول على نطاق التواريخ
     */
    private function getDateRange($period)
    {
        $dates = [];
        $now = Carbon::now();

        switch ($period) {
            case 'daily':
                for ($i = 6; $i >= 0; $i--) {
                    $date = $now->copy()->subDays($i);
                    $dates[] = [
                        'start' => $date->copy()->startOfDay(),
                        'end' => $date->copy()->endOfDay(),
                        'label' => $date->format('M d')
                    ];
                }
                break;

            case 'weekly':
                for ($i = 11; $i >= 0; $i--) {
                    $date = $now->copy()->subWeeks($i);
                    $dates[] = [
                        'start' => $date->copy()->startOfWeek(),
                        'end' => $date->copy()->endOfWeek(),
                        'label' => 'Week ' . $date->weekOfYear
                    ];
                }
                break;

            case 'yearly':
                for ($i = 4; $i >= 0; $i--) {
                    $date = $now->copy()->subYears($i);
                    $dates[] = [
                        'start' => $date->copy()->startOfYear(),
                        'end' => $date->copy()->endOfYear(),
                        'label' => $date->format('Y')
                    ];
                }
                break;

            default: // monthly
                for ($i = 11; $i >= 0; $i--) {
                    $date = $now->copy()->subMonths($i);
                    $dates[] = [
                        'start' => $date->copy()->startOfMonth(),
                        'end' => $date->copy()->endOfMonth(),
                        'label' => $date->format('M Y')
                    ];
                }
        }

        return $dates;
    }

    /**
     * تسميات الأنواع
     */
    private function getTypeLabel($type)
    {
        $labels = [
            'sale' => 'للبيع',
            'rent' => 'للإيجار',
            'auction' => 'مزاد'
        ];

        return $labels[$type] ?? $type;
    }

    /**
     * تسميات الحالات
     */
    private function getStatusLabel($status)
    {
        $labels = [
            'active' => 'نشط',
            'sold' => 'مباع',
            'pending' => 'قيد المراجعة',
            'inactive' => 'غير نشط'
        ];

        return $labels[$status] ?? $status;
    }
}