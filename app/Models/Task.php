<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Task extends Model
{
    protected $fillable = [
        'user_id',
        'project_id',
        'name',
        'description',
        'estimated_hours',
        'logged_hours',
        'status',
    ];

    public function getDurationAttribute(): string
    {
        $minutes = $this->timeEntries()->sum('duration_minutes');
        if (!$minutes) return '0h';
        $hours = intdiv($minutes, 60);
        $mins = $minutes % 60;
        return $hours ? "{$hours}h {$mins}m" : "{$mins}m";
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function timeEntries(): HasMany
    {
        return $this->hasMany(TimeEntry::class);
    }
}
