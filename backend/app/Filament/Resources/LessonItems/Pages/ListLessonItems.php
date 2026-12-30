<?php

namespace App\Filament\Resources\LessonItems\Pages;

use App\Filament\Resources\LessonItems\LessonItemResource;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ListRecords;

class ListLessonItems extends ListRecords
{
    protected static string $resource = LessonItemResource::class;

    protected function getHeaderActions(): array
    {
        return [
            CreateAction::make(),
        ];
    }
}
