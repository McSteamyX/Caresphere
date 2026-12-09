import { useState } from 'react';
import AuthLayout from '../components/AuthLayout';

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <AuthLayout
            brandCopy={
                <>
                    <span className="eyebrow">
                        <i className="fa-solid fa-hand-holding-heart"></i>
                        {' '}JOIN CARESPHERE
                    </span>

                    <h2>A clearer path to better care.</h2>

                    <p>
                        Create your patient account and keep your healthcare
                        essentials close, wherever you are.
                    </p>

                    <span className="auth-quote">
                        <i className="fa-solid fa-circle-check"></i>
                        {' '}Simple, personal and made for you.
                    </span>
                </>
            }
            heading={
                <>
                    <span className="eyebrow">PATIENT REGISTRATION</span>
                    <h1 id="register-title">Create your account</h1>
                    <p>
                        Join CareSphere to take the next step in your health journey.
                    </p>
                </>
            }
            authSwitch={
                <p>
                    Already have an account? <a href="/login">Sign in</a>
                </p>
            }
            authNote={
                <p>
                    <i className="fa-solid fa-lock"></i>
                    {' '}Patient registration is currently a frontend preview.
                </p>
            }
        >
            <div className="form-row">
                <div className="field-group">
                    <label htmlFor="first-name">First name</label>
                    <input
                        id="first-name"
                        name="first_name"
                        type="text"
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
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                />
            </div>

            <div className="field-group">
                <label htmlFor="phone">Phone number</label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. +254 700 000 000"
                    required
                />
            </div>

            <div className="form-row">
                <div className="field-group">
                    <label htmlFor="register-password">Password</label>

                    <div className="password-field">
                        <input
                            id="register-password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            required
                        />

                        <button
                            className="password-toggle"
                            type="button"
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
                            autoComplete="new-password"
                            required
                        />

                        <button
                            className="password-toggle"
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                        >
                            <i className={`fa-regular ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                        </button>
                    </div>
                </div>
            </div>

            <p
                className="password-feedback"
                aria-live="polite"
            ></p>

            <label className="check-label terms-label">
                <input type="checkbox" name="terms" required />
                <span>
                    I agree to the <a href="#terms">Terms of Service</a> and{' '}
                    <a href="#privacy">Privacy Policy</a>.
                </span>
            </label>

            <p
                className="form-message"
                role="alert"
                aria-live="polite"
            ></p>

            <button className="button auth-submit" type="submit">
                Create Account <i className="fa-solid fa-arrow-right"></i>
            </button>
        </AuthLayout>
    );
}

export default Register;