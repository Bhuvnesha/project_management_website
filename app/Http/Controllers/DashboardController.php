<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->isAdmin()) {
            $projects = Project::withCount('tasks')->latest()->get();
            $tasks = Task::with('project')->latest()->get();
            $totalProjects = Project::count();
            $totalTasks = Task::count();
        } else {
            $projects = $user->projects()->withCount('tasks')->latest()->get();
            $tasks = $user->tasks()->with('project')->latest()->get();
            $totalProjects = $user->projects()->count();
            $totalTasks = $user->tasks()->count();
        }

        return Inertia::render('Dashboard', [
            'totalProjects' => $totalProjects,
            'totalTasks' => $totalTasks,
            'completedProjects' => $projects->where('status', 'completed')->count(),
            'completedTasks' => $tasks->where('status', 'completed')->count(),
            'inProgressProjects' => $projects->where('status', 'in_progress')->count(),
            'recentProjects' => $projects->take(5)->values(),
            'recentTasks' => $tasks->take(5)->values(),
        ]);
    }
}
