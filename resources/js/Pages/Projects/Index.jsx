import { Link, usePage, useForm } from '@inertiajs/react'
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout'

export default function Index({ projects, teamMembers }) {
    const { auth } = usePage().props

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>Projects</h1>
                {auth.user.role === 'admin' && (
                    <Link href="/projects/create" className="btn btn-primary">New Project</Link>
                )}
            </div>
            <div className="card">
                <div className="card-body">
                    {projects.length === 0 ? (
                        <p className="text-muted mb-0">No projects yet.</p>
                    ) : (
                        <table className="table table-striped mb-0">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Status</th>
                                    <th>Assigned To</th>
                                    <th>Start</th>
                                    <th>End</th>
                                    <th>Tasks</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projects.map(project => (
                                    <tr key={project.id}>
                                        <td>
                                            <Link href={`/projects/${project.id}`}>{project.name}</Link>
                                        </td>
                                        <td>
                                            <span className={`badge badge-${project.status === 'completed' ? 'success' : project.status === 'in_progress' ? 'warning' : 'secondary'}`}>
                                                {project.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td>
                                            {auth.user.role === 'admin' ? (
                                                <AssignDropdown project={project} teamMembers={teamMembers} />
                                            ) : (
                                                project.user?.name || '-'
                                            )}
                                        </td>
                                        <td>{project.start_date || '-'}</td>
                                        <td>{project.end_date || '-'}</td>
                                        <td>{project.tasks_count}</td>
                                        <td>
                                            <Link href={`/projects/${project.id}`} className="btn btn-sm btn-outline-info mr-1">View</Link>
                                            {auth.user.role === 'admin' && (
                                                <Link href={`/projects/${project.id}/edit`} className="btn btn-sm btn-outline-secondary">Edit</Link>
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

function AssignDropdown({ project, teamMembers }) {
    const { data, setData, patch } = useForm({ user_id: project.user_id || '' })

    function handleChange(e) {
        const userId = e.target.value
        setData('user_id', userId)
        patch(`/projects/${project.id}/assign`)
    }

    return (
        <select
            className="form-control form-control-sm"
            style={{ width: 'auto', minWidth: '140px' }}
            value={data.user_id}
            onChange={handleChange}
        >
            <option value="">Unassigned</option>
            {teamMembers.map(member => (
                <option key={member.id} value={member.id}>{member.name}</option>
            ))}
        </select>
    )
}

Index.layout = page => <AuthenticatedLayout children={page} />
