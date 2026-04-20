<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\AuctionService;

class CheckExpiredAuctions extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'auctions:check-expired';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'التحقق من المزادات المنتهية وتحديد الفائزين تلقائياً';

    protected $auctionService;

    public function __construct(AuctionService $auctionService)
    {
        parent::__construct();
        $this->auctionService = $auctionService;
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('بدء التحقق من المزادات المنتهية...');

        $results = $this->auctionService->processExpiredAuctions();

        if ($results['processed'] === 0) {
            $this->info('لا توجد مزادات منتهية.');
            return;
        }

        $this->info("تم الانتهاء! تم معالجة {$results['processed']} مزاد:");
        $this->info("- تم تحديد {$results['winners']} فائز");
        $this->info("- {$results['no_bids']} مزاد انتهى بدون عروض");

        if (!empty($results['errors'])) {
            $this->error('الأخطاء:');
            foreach ($results['errors'] as $error) {
                $this->error($error);
            }
        }
    }
}
