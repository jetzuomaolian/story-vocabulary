<?php

namespace App\Filament\Resources\Lessons\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class LessonForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->required(),
                TextInput::make('subtitle'),
                FileUpload::make('image')
                    ->image()
                    ->disk('public')
                    ->directory('Lessons'),
                TextInput::make('video_url')
                    ->url(),
                TextInput::make('video_link'),
                TextInput::make('sort_order')
                    ->required()
                    ->default('0'),
                Toggle::make('is_active')->default(true)
                    ->required(),
            ]);
    }
}
