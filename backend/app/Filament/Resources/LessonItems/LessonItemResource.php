<?php

namespace App\Filament\Resources\LessonItems;

use App\Filament\Resources\LessonItems\Pages\CreateLessonItem;
use App\Filament\Resources\LessonItems\Pages\EditLessonItem;
use App\Filament\Resources\LessonItems\Pages\ListLessonItems;
use App\Filament\Resources\LessonItems\Schemas\LessonItemForm;
use App\Filament\Resources\LessonItems\Tables\LessonItemsTable;
use App\Models\LessonItem;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use UnitEnum;

class LessonItemResource extends Resource
{
    protected static ?string $model = LessonItem::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    protected static ?string $recordTitleAttribute = 'id';

    protected static string|UnitEnum|null $navigationGroup = 'navigationGroup';
    protected static ?string $navigationLabel = '词条管理';

    public static function form(Schema $schema): Schema
    {
        return LessonItemForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return LessonItemsTable::configure($table);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListLessonItems::route('/'),
            'create' => CreateLessonItem::route('/create'),
            'edit' => EditLessonItem::route('/{record}/edit'),
        ];
    }
}
