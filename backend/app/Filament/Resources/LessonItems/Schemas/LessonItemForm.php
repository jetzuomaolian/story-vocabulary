<?php

namespace App\Filament\Resources\LessonItems\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;
use App\Enums\ContentItemType;


class LessonItemForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                /*TextInput::make('lesson_id')
                    ->required()
                    ->numeric(),*/
                Select::make('lesson_id')
                    ->label('选择课程')
                    ->relationship('lesson', 'title')
                    ->default(fn () => \App\Models\Lesson::latest('id')->value('id'))
                    ->required()
                    ->searchable()
                    ->preload(),
                /*TextInput::make('type')
                    ->required(),*/
                Select::make('type')
                    ->label('词条类型')
                    ->options(ContentItemType::class)
                    ->default(ContentItemType::Sentence->value)
                    ->required(),
                TextInput::make('text')
                    ->required(),
                TextInput::make('ipa'),
                TextInput::make('pos'),
                TextInput::make('summary'),
                RichEditor::make('detail')
                    ->label('详细内容')
                    ->columnSpanFull(),
                FileUpload::make('image')
                    ->image()
                    ->disk('public')
                    ->directory('LessonItems'),
                TextInput::make('sort_order')
                    ->required()
                    ->default('0'),
                Toggle::make('is_active')->default(true)
                    ->required(),
            ]);
    }
}
