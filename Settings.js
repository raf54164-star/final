import React, { useState } from 'react';

const Settings = ({ onChange }) => {
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState(true);

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
    onChange && onChange({ theme: e.target.value, notifications });
  };

  const handleNotificationsChange = (e) => {
    setNotifications(e.target.checked);
    onChange && onChange({ theme, notifications: e.target.checked });
  };

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3>Settings</h3>
      <div>
        <label>Theme: </label>
        <select value={theme} onChange={handleThemeChange}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={handleNotificationsChange}
          />
          Enable Notifications
        </label>
      </div>
    </div>
  );
};

export default Settings;
