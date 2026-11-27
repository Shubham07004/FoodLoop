
import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth-shared.css';

const ChooseRegister = () => {
    return (
        <div className="auth-page-wrapper">
            <div className="auth-card" role="region" aria-labelledby="welcome-title">

                <header>
                    <h1 id="welcome-title" className="auth-title">
                        Welcome to FoodLoop
                    </h1>

                    <p className="auth-subtitle">
                        Choose how you want to continue.
                    </p>
                </header>

                {/* Normal User */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <h3>User</h3>

                    <Link
                        to="/user/login"
                        className="auth-submit"
                        style={{ textDecoration: 'none', textAlign: 'center' }}
                    >
                        Login as User
                    </Link>

                    <Link
                        to="/user/register"
                        className="auth-alt-action"
                        style={{ textAlign: 'center' }}
                    >
                        Create User Account
                    </Link>
                </div>

                <hr />

                {/* Food Partner */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <h3>Food Partner</h3>

                    <Link
                        to="/food-partner/login"
                        className="auth-submit"
                        style={{ textDecoration: 'none', textAlign: 'center' }}
                    >
                        Login as Food Partner
                    </Link>

                    <Link
                        to="/food-partner/register"
                        className="auth-alt-action"
                        style={{ textAlign: 'center' }}
                    >
                        Create Food Partner Account
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default ChooseRegister;
