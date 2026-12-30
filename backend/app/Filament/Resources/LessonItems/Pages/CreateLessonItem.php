<?php

namespace App\Filament\Resources\LessonItems\Pages;

use App\Filament\Resources\LessonItems\LessonItemResource;
use Filament\Resources\Pages\CreateRecord;

class CreateLessonItem extends CreateRecord
{
    protected static string $resource = LessonItemResource::class;
}
