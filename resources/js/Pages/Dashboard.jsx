import { Link, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout'

export default function Dashboard({ totalProjects, totalTasks, completedProjects, completedTasks, inProgressProjects, recentProjects, recentTasks }) {
    const { auth } = usePage().props

    return (
        <div>
            <h2 className="mb-4">Dashboard</h2>
            <div className="row mb-4">
                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-primary">
                        <div className="card-body">
                            <h5 className="card-title">Total Projects</h5>
                            <h2>{totalProjects}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-success">
                        <div className="card-body">
                            <h5 className="card-title">Completed Projects</h5>
                            <h2>{completedProjects}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-warning">
                        <div className="card-body">
                            <h5 className="card-title">In Progress</h5>
                            <h2>{inProgressProjects}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-info">
                        <div className="card-body">
                            <h5 className="card-title">Total Tasks</h5>
                            <h2>{totalTasks}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-6 mb-4">
                    <div className="card">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <span>Recent Projects</span>
                            <Link href="/projects" className="btn btn-sm btn-outline-primary">View All</Link>
                        </div>
                        <div className="card-body">
                            {recentProjects.length === 0 ? (
                                <p className="text-muted mb-0">No projects yet.</p>
                            ) : (
                                <table className="table table-sm mb-0">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentProjects.map(project => (
                                            <tr key={project.id}>
                                                <td><Link href={`/projects/${project.id}`}>{project.name}</Link></td>
                                                <td>
                                                    <span className={`badge badge-${project.status === 'completed' ? 'success' : project.status === 'in_progress' ? 'warning' : 'secondary'}`}>
                                                        {project.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-md-6 mb-4">
                    <div className="card">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <span>Recent Tasks</span>
                            <Link href="/tasks" className="btn btn-sm btn-outline-primary">View All</Link>
                        </div>
                        <div className="card-body">
                            {recentTasks.length === 0 ? (
                                <p className="text-muted mb-0">No tasks yet.</p>
                            ) : (
                                <table className="table table-sm mb-0">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Project</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentTasks.map(task => (
                                            <tr key={task.id}>
                                                <td><Link href={`/tasks/${task.id}`}>{task.name}</Link></td>
                                                <td>{task.project?.name}</td>
                                                <td>
                                                    <span className={`badge badge-${task.status === 'completed' ? 'success' : task.status === 'in_progress' ? 'warning' : 'secondary'}`}>
                                                        {task.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

Dashboard.layout = page => <AuthenticatedLayout children={page} />
