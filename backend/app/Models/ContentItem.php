<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Enums\ContentItemType;

class ContentItem extends Model
{
    protected function casts(): array
    {
        return [
            'type' => ContentItemType::class, //lesson_items数据表中的一个字段是type
        ];
    }
}
