import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { apiRequest } from '../services/api';

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (event) => {
        event.preventDefault();
        setError('');

        const formData = new FormData(event.currentTarget);

        const email = formData.get('email').trim();
        const password = formData.get('password');

        setIsSubmitting(true);

        try {
            const data = await apiRequest('login/', {
                method: 'POST',
                body: JSON.stringify({
                    username: email,
                    password: password,
                }),
            });

            localStorage.setItem('caresphere_token', data.token);

            const profile = await apiRequest('patients/');

            localStorage.setItem(
                'caresphere_user',
                JSON.stringify({
                    id: data.user_id,
                    first_name: profile.first_name,
                    last_name: profile.last_name,
                    email: email,
                })
            );

            localStorage.setItem(
                'caresphere_welcome_type',
                'returning'
            );

            navigate('/patient/dashboard');

        } catch (err) {
            setError(err.message || 'Unable to sign in. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthLayout
            brandCopy={
                <>
                    <span className="eyebrow">
                        <i className="fa-solid fa-shield-heart"></i>
                        {' '}YOUR HEALTH, CONNECTED
                    </span>

                    <h2>Care that moves with you.</h2>

                    <p>
                        Access your appointments, health information and
                        care journey in one secure place.
                    </p>

                    <span className="auth-quote">
                        <i className="fa-solid fa-quote-left"></i>
                        {' '}Feel supported at every step.
                    </span>
                </>
            }
            heading={
                <>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1 id="login-title">Welcome back</h1>
                    <p>Sign in to continue your healthcare journey.</p>
                </>
            }
            authSwitch={
                <p>
                    New to CareSphere?{' '}
                    <a href="/register">Create an account</a>
                </p>
            }
            authNote={
                <p>
                    <i className="fa-solid fa-lock"></i>
                    {' '}Your information is kept private and secure.
                </p>
            }
            onSubmit={handleLogin}
        >
            <div className="field-group">
                <label htmlFor="login-email">Email address</label>
                <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                />
            </div>

            <div className="field-group">
                <div className="label-row">
                    <label htmlFor="login-password">Password</label>
                    <a className="field-link" href="#forgot-password">
                        Forgot password?
                    </a>
                </div>

                <div className="password-field">
                    <input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        required
                    />

                    <button
                        className="password-toggle"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword ? 'Hide password' : 'Show password'
                        }
                    >
                        <i
                            className={`fa-regular ${
                                showPassword ? 'fa-eye-slash' : 'fa-eye'
                            }`}
                        ></i>
                    </button>
                </div>
            </div>

            <label className="check-label">
                <input type="checkbox" name="remember" />
                <span>Remember me</span>
            </label>

            {error && (
                <p className="form-message" role="alert" aria-live="polite">
                    {error}
                </p>
            )}

            <button
                className="button auth-submit"
                type="submit"
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Signing In...' : 'Sign In'}
                {!isSubmitting && (
                    <i className="fa-solid fa-arrow-right"></i>
                )}
            </button>
        </AuthLayout>
    );
}

export default Login;