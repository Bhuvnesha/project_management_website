<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->isAdmin()) {
            $tasks = Task::with('project')->latest()->get();
        } else {
            $tasks = $user->tasks()->with('project')->latest()->get();
        }

        return Inertia::render('Tasks/Index', ['tasks' => $tasks]);
    }

    public function create(Project $project = null)
    {
        $this->authorize('create', Task::class);

        if (auth()->user()->isAdmin()) {
            $projects = Project::pluck('name', 'id');
        } else {
            $projects = auth()->user()->projects()->pluck('name', 'id');
        }

        return Inertia::render('Tasks/Create', ['projects' => $projects, 'selectedProject' => $project?->id]);
    }

    public function store(Request $request)
    {
        $this->authorize('create', Task::class);

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'estimated_hours' => 'nullable|numeric|min:0',
            'logged_hours' => 'nullable|numeric|min:0',
            'status' => 'required|in:pending,in_progress,completed',
        ]);

        $validated['user_id'] = auth()->id();
        Task::create($validated);

        return redirect()->route('tasks.index')->with('success', 'Task created successfully.');
    }

    public function show(Task $task)
    {
        $this->authorize('view', $task);
        $task->load('project');
        return Inertia::render('Tasks/Show', ['task' => $task]);
    }

    public function edit(Task $task)
    {
        $this->authorize('update', $task);

        if (auth()->user()->isAdmin()) {
            $projects = Project::pluck('name', 'id');
        } else {
            $projects = auth()->user()->projects()->pluck('name', 'id');
        }

        return Inertia::render('Tasks/Edit', ['task' => $task, 'projects' => $projects]);
    }

    public function update(Request $request, Task $task)
    {
        $this->authorize('update', $task);

        $validated = $request->validate([
            'project_id' => 'required|exists:projects,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'estimated_hours' => 'nullable|numeric|min:0',
            'logged_hours' => 'nullable|numeric|min:0',
            'status' => 'required|in:pending,in_progress,completed',
        ]);

        $task->update($validated);

        return redirect()->route('tasks.index')->with('success', 'Task updated successfully.');
    }

    public function destroy(Task $task)
    {
        $this->authorize('delete', $task);
        $task->delete();
        return redirect()->route('tasks.index')->with('success', 'Task deleted successfully.');
    }

    public function updateStatus(Request $request, Task $task)
    {
        $this->authorize('update', $task);

        $validated = $request->validate([
            'status' => 'required|in:pending,in_progress,completed',
        ]);

        $task->update($validated);

        return redirect()->back()->with('success', 'Task status updated successfully.');
    }
}
