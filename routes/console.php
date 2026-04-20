<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// جدولة التحقق من المزادات المنتهية كل دقيقة
Schedule::command('auctions:check-expired')
    ->everyMinute()
    ->withoutOverlapping()
    ->runInBackground();
