import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    const handleRegister = (event) => {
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

                    <h2>Your health journey starts here.</h2>

                    <p>
                        Create your CareSphere account and take a more
                        connected approach to managing your healthcare.
                    </p>

                    <span className="auth-quote">
                        <i className="fa-solid fa-quote-left"></i>
                        {' '}Your wellbeing matters.
                    </span>
                </>
            }
            heading={
                <>
                    <span className="eyebrow">PATIENT PORTAL</span>
                    <h1>Create your account</h1>
                    <p>Join CareSphere and get started with your healthcare journey.</p>
                </>
            }
            authSwitch={
                <p>
                    Already have an account?{' '}
                    <a href="/login">Sign in</a>
                </p>
            }
            authNote={
                <p>
                    <i className="fa-solid fa-lock"></i>
                    {' '}Your information is kept private and secure.
                </p>
            }
            onSubmit={handleRegister}
        >
            <div className="form-row">
                <div className="field-group">
                    <label htmlFor="first-name">First name</label>
                    <input
                        id="first-name"
                        name="first_name"
                        type="text"
                        placeholder="First name"
                        autoComplete="given-name"
                        required
                    />
                </div>

                <div className="field-group">
                    <label htmlFor="last-name">Last name</label>
                    <input
                        id="last-name"
                        name="last_name"
                        type="text"
                        placeholder="Last name"
                        autoComplete="family-name"
                        required
                    />
                </div>
            </div>

            <div className="field-group">
                <label htmlFor="register-email">Email address</label>
                <input
                    id="register-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                />
            </div>

            <div className="field-group">
                <label htmlFor="phone">Phone number</label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+254 7XX XXX XXX"
                    autoComplete="tel"
                    required
                />
            </div>

            <div className="field-group">
                <label htmlFor="register-password">Password</label>

                <div className="password-field">
                    <input
                        id="register-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a password"
                        autoComplete="new-password"
                        required
                    />

                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                </div>
            </div>

            <div className="field-group">
                <label htmlFor="confirm-password">Confirm password</label>

                <div className="password-field">
                    <input
                        id="confirm-password"
                        name="confirm_password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        autoComplete="new-password"
                        required
                    />

                    <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                        <i className={`fa-regular ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                </div>
            </div>

            <label className="check-label terms-label">
                <input type="checkbox" name="terms" required />
                <span>
                    I agree to the <a href="#terms">Terms of Service</a> and{' '}
                    <a href="#privacy">Privacy Policy</a>.
                </span>
            </label>

            <button className="button auth-submit" type="submit">
                Create Account
                <i className="fa-solid fa-arrow-right"></i>
            </button>
        </AuthLayout>
    );
}

export default Register;