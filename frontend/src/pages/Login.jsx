import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (event) => {
        event.preventDefault();
        navigate('/patient/dashboard');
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

            <p
                className="form-message"
                role="alert"
                aria-live="polite"
            ></p>

            <button className="button auth-submit" type="submit">
                Sign In <i className="fa-solid fa-arrow-right"></i>
            </button>
        </AuthLayout>
    );
}

export default Login;