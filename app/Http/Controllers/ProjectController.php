<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->isAdmin()) {
            $projects = Project::withCount('tasks')->with('user')->latest()->get();
            $teamMembers = User::where('role', 'team_member')->get(['id', 'name']);
        } else {
            $projects = $user->projects()->withCount('tasks')->with('user')->latest()->get();
            $teamMembers = collect();
        }

        return Inertia::render('Projects/Index', [
            'projects' => $projects,
            'teamMembers' => $teamMembers,
        ]);
    }

    public function create()
    {
        $this->authorize('create', Project::class);
        return Inertia::render('Projects/Create');
    }

    public function store(Request $request)
    {
        $this->authorize('create', Project::class);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'github_url' => 'nullable|url|max:255',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'actual_hours' => 'nullable|numeric|min:0',
            'status' => 'required|in:pending,in_progress,completed',
        ]);

        $validated['user_id'] = auth()->id();
        Project::create($validated);

        return redirect()->route('projects.index')->with('success', 'Project created successfully.');
    }

    public function show(Project $project)
    {
        $this->authorize('view', $project);
        $project->load('tasks.user');
        $project->loadSum('tasks as total_logged_hours', 'logged_hours');
        return Inertia::render('Projects/Show', ['project' => $project]);
    }

    public function edit(Project $project)
    {
        $this->authorize('update', $project);
        return Inertia::render('Projects/Edit', ['project' => $project]);
    }

    public function update(Request $request, Project $project)
    {
        $this->authorize('update', $project);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'github_url' => 'nullable|url|max:255',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
            'actual_hours' => 'nullable|numeric|min:0',
            'status' => 'required|in:pending,in_progress,completed',
        ]);

        $project->update($validated);

        return redirect()->route('projects.index')->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project)
    {
        $this->authorize('delete', $project);
        $project->delete();
        return redirect()->route('projects.index')->with('success', 'Project deleted successfully.');
    }

    public function assign(Request $request, Project $project)
    {
        $this->authorize('assign', $project);

        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $project->update($validated);

        return redirect()->back()->with('success', 'Project assigned successfully.');
    }
}
