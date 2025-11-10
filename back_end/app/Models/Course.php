<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = ['title','description','teacher','start_date','end_date'];

    public function enrollments() {
        return $this->hasMany(Enrollment::class);
    }

    public function users() {
        return $this->belongsToMany(User::class, 'enrollments');
    }
}

