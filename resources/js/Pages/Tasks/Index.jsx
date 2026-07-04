import { Link, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout'

export default function Index({ tasks }) {
    const { auth } = usePage().props

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>Tasks</h1>
                {auth.user.role === 'admin' && (
                    <Link href="/tasks/create" className="btn btn-primary">New Task</Link>
                )}
            </div>
            <div className="card">
                <div className="card-body">
                    {tasks.length === 0 ? (
                        <p className="text-muted mb-0">No tasks yet.</p>
                    ) : (
                        <table className="table table-striped mb-0">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Project</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tasks.map(task => (
                                    <tr key={task.id}>
                                        <td>
                                            <Link href={`/tasks/${task.id}`}>{task.name}</Link>
                                        </td>
                                        <td>
                                            <Link href={`/projects/${task.project.id}`}>{task.project.name}</Link>
                                        </td>
                                        <td>
                                            <span className={`badge badge-${task.status === 'completed' ? 'success' : task.status === 'in_progress' ? 'warning' : 'secondary'}`}>
                                                {task.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td>
                                            <Link href={`/tasks/${task.id}`} className="btn btn-sm btn-outline-info mr-1">View</Link>
                                            {auth.user.role === 'admin' && (
                                                <Link href={`/tasks/${task.id}/edit`} className="btn btn-sm btn-outline-secondary">Edit</Link>
                                            )}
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

Index.layout = page => <AuthenticatedLayout children={page} />
