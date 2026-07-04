import { Link } from '@inertiajs/react'

export default function Layout({ children }) {
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
                <div className="container">
                    <Link className="navbar-brand" href="/">Project Manager</Link>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ml-auto">
                            <li className="nav-item">
                                <Link className="nav-link" href="/login">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/register">Register</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            <main>{children}</main>
        </div>
    )
}
