import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [largeFont, setLargeFont] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'medicine', message: 'Time for your morning medicine', priority: 'high', time: '8:00 AM', read: false },
    { id: 2, type: 'meal', message: 'Breakfast reminder - Have you eaten?', priority: 'medium', time: '8:30 AM', read: false },
    { id: 3, type: 'appointment', message: 'Doctor appointment tomorrow at 10 AM', priority: 'high', time: '9:00 AM', read: true },
    { id: 4, type: 'exercise', message: 'Time for your morning walk', priority: 'low', time: '9:30 AM', read: true },
  ]);

  const toggleDarkMode = () => {
    setDarkMode(p => !p);
    document.documentElement.classList.toggle('dark');
  };

  const toggleLargeFont = () => {
    setLargeFont(p => !p);
    document.body.classList.toggle('large-font');
  };

  const toggleHighContrast = () => {
    setHighContrast(p => !p);
    document.body.classList.toggle('high-contrast');
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      darkMode, toggleDarkMode,
      largeFont, toggleLargeFont,
      highContrast, toggleHighContrast,
      notifications, markNotificationRead, unreadCount
    }}>
      {children}
    </AppContext.Provider>
  );
};
