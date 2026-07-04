import { Link, useForm, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout'

export default function Show({ project }) {
    const { auth } = usePage().props
    const { delete: destroy } = useForm()

    function handleDelete() {
        if (confirm('Are you sure you want to delete this project?')) {
            destroy(`/projects/${project.id}`)
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>{project.name}</h1>
                <div>
                    {auth.user.role === 'admin' && (
                        <>
                            <Link href={`/projects/${project.id}/edit`} className="btn btn-outline-secondary mr-1">Edit</Link>
                            <button onClick={handleDelete} className="btn btn-outline-danger mr-1">Delete</button>
                        </>
                    )}
                    <Link href="/projects" className="btn btn-outline-primary">Back</Link>
                </div>
            </div>
            <div className="card mb-4">
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6">
                            <p><strong>Status:</strong> <span className={`badge badge-${project.status === 'completed' ? 'success' : project.status === 'in_progress' ? 'warning' : 'secondary'}`}>
                                {project.status.replace('_', ' ')}
                            </span></p>
                            <p><strong>Description:</strong> {project.description || 'No description'}</p>
                            <p><strong>Owner:</strong> {project.user?.name}</p>
                        </div>
                        <div className="col-md-6">
                            {project.github_url && (
                                <p><strong>GitHub:</strong> <a href={project.github_url} target="_blank" rel="noopener noreferrer">{project.github_url}</a></p>
                            )}
                            <p><strong>Start Date:</strong> {project.start_date || 'Not set'}</p>
                            <p><strong>End Date:</strong> {project.end_date || 'Not set'}</p>
                            <p><strong>Actual Hours:</strong> {project.actual_hours ?? '0.00'}</p>
                            <p><strong>Total Logged Hours (from tasks):</strong> {project.total_logged_hours ?? '0.00'}</p>
                        </div>
                    </div>
                    <p><strong>Created:</strong> {project.created_at}</p>
                </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Tasks</h2>
                {auth.user.role === 'admin' && (
                    <Link href={`/tasks/create?project_id=${project.id}`} className="btn btn-sm btn-primary">Add Task</Link>
                )}
            </div>
            <div className="card">
                <div className="card-body">
                    {project.tasks.length === 0 ? (
                        <p className="text-muted mb-0">No tasks yet.</p>
                    ) : (
                        <table className="table table-striped mb-0">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Assigned To</th>
                                    <th>Est. Hrs</th>
                                    <th>Logged Hrs</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {project.tasks.map(task => (
                                    <tr key={task.id}>
                                        <td>{task.name}</td>
                                        <td>{task.user?.name}</td>
                                        <td>{task.estimated_hours ?? '-'}</td>
                                        <td>{task.logged_hours ?? '0.00'}</td>
                                        <td>
                                            <span className={`badge badge-${task.status === 'completed' ? 'success' : task.status === 'in_progress' ? 'warning' : 'secondary'}`}>
                                                {task.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td>
                                            <Link href={`/tasks/${task.id}/edit`} className="btn btn-sm btn-outline-secondary mr-1">Edit</Link>
                                            <TaskStatus task={task} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    )
}

function TaskStatus({ task }) {
    const { data, setData, patch } = useForm({ status: task.status })

    function handleStatusChange(e) {
        const newStatus = e.target.value
        setData('status', newStatus)
        patch(`/tasks/${task.id}/status`)
    }

    return (
        <select
            className="form-control form-control-sm d-inline-block"
            style={{ width: 'auto' }}
            value={data.status}
            onChange={handleStatusChange}
        >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
        </select>
    )
}

Show.layout = page => <AuthenticatedLayout children={page} />
