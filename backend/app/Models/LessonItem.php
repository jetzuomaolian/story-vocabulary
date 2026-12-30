<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LessonItem extends Model
{
    protected $fillable = [
'lesson_id',
'text',
'type',
'ipa',
'pos',
'summary',
'detail',
'image',
'sort_order',
'is_active',
];

    public function lesson(): BelongsTo
    {
        return $this->belongsTo(Lesson::class);
    }

}
