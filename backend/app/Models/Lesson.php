<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Lesson extends Model
{
    protected $fillable = [
'title',
'subtitle',
'image',
'video_url',
'video_link',
'sort_order',
'is_active',
];


    public function items(): HasMany
    {
        return $this->hasMany(LessonItem::class, 'lesson_id');
    }
}
