import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && email) {
      onLogin({
        id: Date.now(),
        username,
        email
      });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>{isSignup ? 'Sign Up' : 'Login'}</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {isSignup && (
            <input
              type="password"
              placeholder="Password"
              required
            />
          )}
          <button type="submit">
            {isSignup ? 'Create Account' : 'Login'}
          </button>
        </form>
        <p onClick={() => setIsSignup(!isSignup)} className="toggle-auth">
          {isSignup
            ? 'Already have an account? Login'
            : "Don't have an account? Sign up"}
        </p>
      </div>
    </div>
  );
}

export default Login;
