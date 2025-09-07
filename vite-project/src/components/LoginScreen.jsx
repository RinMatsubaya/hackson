import '../styles/Login.css';

import React, { useState } from 'react';
import '../styles/Login.css';

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="login-container">
      <h2>LOGIN</h2>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={onLogin}>LOGIN</button>
    </div>
  );
}

export default LoginScreen;
