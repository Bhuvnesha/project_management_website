import { useForm } from '@inertiajs/react'
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout'

export default function Edit({ project }) {
    const { data, setData, put, processing, errors } = useForm({
        name: project.name,
        description: project.description || '',
        github_url: project.github_url || '',
        start_date: project.start_date || '',
        end_date: project.end_date || '',
        actual_hours: project.actual_hours?.toString() || '0.00',
        status: project.status,
    })

    function handleSubmit(e) {
        e.preventDefault()
        put(`/projects/${project.id}`)
    }

    return (
        <div>
            <h1 className="mb-4">Edit Project</h1>
            <div className="card">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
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
                        <div className="form-group">
                            <label>GitHub URL</label>
                            <input
                                type="url"
                                className={`form-control ${errors.github_url ? 'is-invalid' : ''}`}
                                value={data.github_url}
                                onChange={e => setData('github_url', e.target.value)}
                                placeholder="https://github.com/..."
                            />
                            {errors.github_url && <div className="invalid-feedback">{errors.github_url}</div>}
                        </div>
                        <div className="row">
                            <div className="col-md-4">
                                <div className="form-group">
                                    <label>Start Date</label>
                                    <input
                                        type="date"
                                        className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                                        value={data.start_date}
                                        onChange={e => setData('start_date', e.target.value)}
                                    />
                                    {errors.start_date && <div className="invalid-feedback">{errors.start_date}</div>}
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group">
                                    <label>End Date</label>
                                    <input
                                        type="date"
                                        className={`form-control ${errors.end_date ? 'is-invalid' : ''}`}
                                        value={data.end_date}
                                        onChange={e => setData('end_date', e.target.value)}
                                    />
                                    {errors.end_date && <div className="invalid-feedback">{errors.end_date}</div>}
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="form-group">
                                    <label>Actual Hours</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className={`form-control ${errors.actual_hours ? 'is-invalid' : ''}`}
                                        value={data.actual_hours}
                                        onChange={e => setData('actual_hours', e.target.value)}
                                    />
                                    {errors.actual_hours && <div className="invalid-feedback">{errors.actual_hours}</div>}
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
