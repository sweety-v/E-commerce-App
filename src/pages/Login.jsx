import React, { useState } from 'react'
import './Login.css'

const Login = () => {
    const [currentState, setCurrentState] = useState('Sign Up')

    const onSubmitHandler = (event) => {
        event.preventDefault()
    }

    return (
        <form className="login-form" onSubmit={onSubmitHandler}>

            <div className="login-header">
                <p className="login-title">{currentState}</p>
                <hr />
            </div>

            {currentState === 'Sign Up' && (
                <input
                    type="text"
                    placeholder="Name"
                    required
                />
            )}

            <input
                type="email"
                placeholder="Email"
                required
            />

            <input
                type="password"
                placeholder="Password"
                required
            />

            <div className="login-links">
                <p>Forgot your password?</p>

                {currentState === 'Login' ? (
                    <p onClick={() => setCurrentState('Sign Up')}>
                        Create account
                    </p>
                ) : (
                    <p onClick={() => setCurrentState('Login')}>
                        Login here
                    </p>
                )}
            </div>

            <button type="submit">
                {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
            </button>
        </form>
    )
}

export default Login
