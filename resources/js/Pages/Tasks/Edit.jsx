import { useForm } from '@inertiajs/react'
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout'

export default function Edit({ task, projects }) {
    const { data, setData, put, processing, errors } = useForm({
        project_id: task.project_id,
        name: task.name,
        description: task.description || '',
        estimated_hours: task.estimated_hours?.toString() || '',
        logged_hours: task.logged_hours?.toString() || '0.00',
        status: task.status,
    })

    function handleSubmit(e) {
        e.preventDefault()
        put(`/tasks/${task.id}`)
    }

    return (
        <div>
            <h1 className="mb-4">Edit Task</h1>
            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Project</label>
                            <select
                                className={`form-control ${errors.project_id ? 'is-invalid' : ''}`}
                                value={data.project_id}
                                onChange={e => setData('project_id', e.target.value)}
                            >
                                <option value="">Select a project</option>
                                {Object.entries(projects).map(([id, name]) => (
                                    <option key={id} value={id}>{name}</option>
                                ))}
                            </select>
                            {errors.project_id && <div className="invalid-feedback">{errors.project_id}</div>}
                        </div>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                rows="3"
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                            />
                            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="form-group">
                                    <label>Estimated Hours</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className={`form-control ${errors.estimated_hours ? 'is-invalid' : ''}`}
                                        value={data.estimated_hours}
                                        onChange={e => setData('estimated_hours', e.target.value)}
                                        placeholder="e.g. 8.00"
                                    />
                                    {errors.estimated_hours && <div className="invalid-feedback">{errors.estimated_hours}</div>}
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-group">
                                    <label>Logged Hours</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className={`form-control ${errors.logged_hours ? 'is-invalid' : ''}`}
                                        value={data.logged_hours}
                                        onChange={e => setData('logged_hours', e.target.value)}
                                    />
                                    {errors.logged_hours && <div className="invalid-feedback">{errors.logged_hours}</div>}
                                </div>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Status</label>
                            <select
                                className={`form-control ${errors.status ? 'is-invalid' : ''}`}
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                            >
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                            {errors.status && <div className="invalid-feedback">{errors.status}</div>}
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={processing}>Update</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

Edit.layout = page => <AuthenticatedLayout children={page} />
