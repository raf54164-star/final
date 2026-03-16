import React, { useState, useRef, useEffect } from 'react';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const passwordRef = useRef(null);

  useEffect(() => {
    // Auto-focus on password input when page loads
    if (passwordRef.current) {
      passwordRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple condition: passwords must match and be at least 6 chars
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters.');
    } else if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
    } else {
      setMessage('Password reset successful!');
      // Auto-start: simulate auto-submit or redirect here
      // e.g., setTimeout(() => navigate('/login'), 1500);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>New Password:</label>
          <input
            type="password"
            ref={passwordRef}
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
            required
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Confirm Password:</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            style={{ width: '100%', padding: 8, marginTop: 4 }}
            required
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: 10 }}>Reset</button>
      </form>
      {message && <div style={{ marginTop: 16, color: message.includes('successful') ? 'green' : 'red' }}>{message}</div>}
    </div>
  );
};

export default ResetPassword;
