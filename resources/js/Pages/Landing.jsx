import { Link } from '@inertiajs/react'
import Layout from '../Layouts/Layout'

export default function Landing() {
    return (
        <Layout>
            <div className="jumbotron text-center bg-light py-5 mb-0">
                <div className="container">
                    <h1 className="display-4">Project Management System</h1>
                    <p className="lead mt-3">
                        Manage your projects and tasks efficiently. Track progress, assign tasks,
                        and collaborate with your team.
                    </p>
                    <hr className="my-4" />
                    <p>Get started by creating an account or logging in.</p>
                    <div className="mt-4">
                        <Link href="/register" className="btn btn-primary btn-lg mr-3">
                            Get Started
                        </Link>
                        <Link href="/login" className="btn btn-outline-secondary btn-lg">
                            Login
                        </Link>
                    </div>
                </div>
            </div>
            <div className="container py-5">
                <div className="row">
                    <div className="col-md-4 mb-4">
                        <div className="card h-100">
                            <div className="card-body text-center">
                                <h5 className="card-title">Create Projects</h5>
                                <p className="card-text">Organize your work into projects with descriptions and status tracking.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 mb-4">
                        <div className="card h-100">
                            <div className="card-body text-center">
                                <h5 className="card-title">Assign Tasks</h5>
                                <p className="card-text">Break down projects into manageable tasks and track their progress.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 mb-4">
                        <div className="card h-100">
                            <div className="card-body text-center">
                                <h5 className="card-title">Track Status</h5>
                                <p className="card-text">Update task statuses in real-time and monitor overall project health.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

Landing.layout = page => page
