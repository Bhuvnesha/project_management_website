import { useForm, usePage } from '@inertiajs/react'
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout'

export default function Settings() {
    const { auth } = usePage().props

    return (
        <div>
            <h2 className="mb-4">Settings</h2>
            <div className="row">
                <div className="col-md-6 mb-4">
                    <ProfileForm user={auth.user} />
                </div>
                <div className="col-md-6 mb-4">
                    <PasswordForm />
                </div>
            </div>
        </div>
    )
}

function ProfileForm({ user }) {
    const { data, setData, patch, processing, errors } = useForm({
        name: user.name,
        email: user.email,
    })

    function handleSubmit(e) {
        e.preventDefault()
        patch('/settings/profile')
    }

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="mb-0">Profile Information</h5>
            </div>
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
                        <label>Email</label>
                        <input
                            type="email"
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={processing}>
                        Update Profile
                    </button>
                </form>
            </div>
        </div>
    )
}

function PasswordForm() {
    const { data, setData, patch, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    })

    function handleSubmit(e) {
        e.preventDefault()
        patch('/settings/password', {
            onSuccess: () => reset('current_password', 'password', 'password_confirmation'),
        })
    }

    return (
        <div className="card">
            <div className="card-header">
                <h5 className="mb-0">Change Password</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Current Password</label>
                        <input
                            type="password"
                            className={`form-control ${errors.current_password ? 'is-invalid' : ''}`}
                            value={data.current_password}
                            onChange={e => setData('current_password', e.target.value)}
                        />
                        {errors.current_password && <div className="invalid-feedback">{errors.current_password}</div>}
                    </div>
                    <div className="form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                        />
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>
                    <div className="form-group">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            className={`form-control ${errors.password_confirmation ? 'is-invalid' : ''}`}
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                        />
                        {errors.password_confirmation && <div className="invalid-feedback">{errors.password_confirmation}</div>}
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={processing}>
                        Update Password
                    </button>
                </form>
            </div>
        </div>
    )
}

Settings.layout = page => <AuthenticatedLayout children={page} />
