<?php

namespace App\Filament\Resources\LessonItems\Pages;

use App\Filament\Resources\LessonItems\LessonItemResource;
use Filament\Actions\DeleteAction;
use Filament\Resources\Pages\EditRecord;

class EditLessonItem extends EditRecord
{
    protected static string $resource = LessonItemResource::class;

    protected function getHeaderActions(): array
    {
        return [
            DeleteAction::make(),
        ];
    }
}
