<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable ,HasApiTokens;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'role',
        'phone',
        'is_active',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * الحصول على العقارات المفضلة للمستخدم.
     */
    public function favorites()
    {
        return $this->hasMany(Favorite::class);
    }

    /**
     * الحصول على العقارات المفضلة للمستخدم.
     */
    public function favoriteProperties()
    {
        return $this->belongsToMany(Property::class, 'favorites', 'user_id', 'property_id')->withTimestamps();
    }

    /**
     * الحصول على العقارات التي يملكها المستخدم
     */
    public function properties()
    {
        return $this->hasMany(Property::class);
    }

    /**
     * الحصول على عروض المزادات التي قدمها المستخدم
     */
    public function auctionBids()
    {
        return $this->hasMany(AuctionBid::class);
    }

    /**
     * الحصول على طلبات شراء العقارات للمستخدم (كمشتري)
     */
    public function purchaseRequests()
    {
        return $this->hasMany(PropertyPurchaseRequest::class, 'buyer_id');
    }

    /**
     * الحصول على طلبات شراء العقارات للمستخدم (كبائع)
     */
    public function saleRequests()
    {
        return $this->hasMany(PropertyPurchaseRequest::class, 'seller_id');
    }

    /**
     * الحصول على طلبات الإجراءات على العقارات للمستخدم
     */
    public function actionRequests()
    {
        return $this->hasMany(PropertyActionRequest::class);
    }

    /**
     * الحصول على المزادات التي فاز بها المستخدم
     */
    public function wonAuctions()
    {
        return $this->hasMany(Auction::class, 'winner_id');
    }
}
