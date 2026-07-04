import { Link, useForm, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout'

export default function Show({ task }) {
    const { auth } = usePage().props
    const { delete: destroy, data, setData, patch } = useForm({ status: task.status })

    function handleDelete() {
        if (confirm('Are you sure you want to delete this task?')) {
            destroy(`/tasks/${task.id}`)
        }
    }

    function handleStatusChange(e) {
        const newStatus = e.target.value
        setData('status', newStatus)
        patch(`/tasks/${task.id}/status`)
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>{task.name}</h1>
                <div>
                    {auth.user.role === 'admin' && (
                        <>
                            <Link href={`/tasks/${task.id}/edit`} className="btn btn-outline-secondary mr-1">Edit</Link>
                            <button onClick={handleDelete} className="btn btn-outline-danger mr-1">Delete</button>
                        </>
                    )}
                    <Link href="/tasks" className="btn btn-outline-primary">Back</Link>
                </div>
            </div>
            <div className="card">
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6">
                            <p><strong>Project:</strong> <Link href={`/projects/${task.project.id}`}>{task.project.name}</Link></p>
                            <p><strong>Assigned To:</strong> {task.user?.name}</p>
                            <p><strong>Description:</strong> {task.description || 'No description'}</p>
                        </div>
                        <div className="col-md-6">
                            <p>
                                <strong>Status:</strong>
                                <select
                                    className="form-control form-control-sm d-inline-block ml-2"
                                    style={{ width: 'auto' }}
                                    value={data.status}
                                    onChange={handleStatusChange}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </p>
                            <p><strong>Estimated Hours:</strong> {task.estimated_hours ?? '-'}</p>
                            <p><strong>Logged Hours:</strong> {task.logged_hours ?? '0.00'}</p>
                        </div>
                    </div>
                    <p><strong>Created:</strong> {task.created_at}</p>
                </div>
            </div>
        </div>
    )
}

Show.layout = page => <AuthenticatedLayout children={page} />
