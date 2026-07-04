import { Link, usePage } from '@inertiajs/react'

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props

    return (
        <div className="d-flex" style={{ minHeight: '100vh' }}>
            <nav className="bg-dark text-white" style={{ width: '250px', minHeight: '100vh' }}>
                <div className="p-3">
                    <Link href="/dashboard" className="text-white text-decoration-none">
                        <h5 className="mb-4">Project Manager</h5>
                    </Link>
                    <ul className="nav flex-column">
                        <li className="nav-item">
                            <Link href="/dashboard" className="nav-link text-white">
                                Dashboard
                            </Link>
                        </li>
                        {auth.user.role === 'admin' && (
                            <li className="nav-item">
                                <Link href="/projects/create" className="nav-link text-white">
                                    New Project
                                </Link>
                            </li>
                        )}
                        <li className="nav-item">
                            <Link href="/projects" className="nav-link text-white">
                                Projects
                            </Link>
                        </li>
                        {auth.user.role === 'admin' && (
                            <li className="nav-item">
                                <Link href="/tasks/create" className="nav-link text-white">
                                    New Task
                                </Link>
                            </li>
                        )}
                        <li className="nav-item">
                            <Link href="/tasks" className="nav-link text-white">
                                Tasks
                            </Link>
                        </li>
                        <li className="nav-item mt-3">
                            <Link href="/settings" className="nav-link text-white">
                                Settings
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>
            <div className="flex-grow-1 d-flex flex-column">
                <nav className="navbar navbar-light bg-light border-bottom">
                    <span className="navbar-text ml-auto">
                        {auth.user.name} ({auth.user.role})
                    </span>
                    <Link href="/logout" as="button" method="post" className="btn btn-outline-secondary btn-sm ml-2">
                        Logout
                    </Link>
                </nav>
                <main className="p-4">
                    {children}
                </main>
            </div>
        </div>
    )
}
