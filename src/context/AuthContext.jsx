import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

const ADMIN_CREDENTIALS = {
  email: 'aaharsahay26@gmail.com',
  password: 'AAHAR@sahay',
  name: 'Aahar Sahay',
  role: 'admin',
  phone: '7981118292'
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userIntent, setUserIntent] = useState(null); // 'donor' | 'receiver' | null

  useEffect(() => {
    const savedUser = localStorage.getItem('zwUser');
    const savedIntent = localStorage.getItem('zwUserIntent');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
        if (savedIntent) setUserIntent(savedIntent);
      } catch {
        localStorage.removeItem('zwUser');
        localStorage.removeItem('zwUserIntent');
      }
    }
    setLoading(false);
  }, []);

  const getRegisteredUsers = () => {
    try {
      return JSON.parse(localStorage.getItem('zwRegisteredUsers') || '[]');
    } catch {
      return [];
    }
  };

  const saveRegisteredUsers = (users) => {
    localStorage.setItem('zwRegisteredUsers', JSON.stringify(users));
  };

  const register = (userData) => {
    const { name, email, phone, role, password } = userData;

    if (!name || !email || !phone || !role || !password) {
      return { success: false, message: 'All fields are required.' };
    }

    const users = getRegisteredUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Email already registered. Please login.' };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      phone,
      role, // 'donor' or 'receiver'
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveRegisteredUsers(users);

    const sessionUser = { ...newUser };
    delete sessionUser.password;
    setCurrentUser(sessionUser);
    localStorage.setItem('zwUser', JSON.stringify(sessionUser));

    return { success: true, user: sessionUser };
  };

  const login = (email, password, isAdmin = false) => {
    if (!email || !password) {
      return { success: false, message: 'Email and password are required.' };
    }

    // Admin login
    if (isAdmin) {
      if (
        email.toLowerCase() === ADMIN_CREDENTIALS.email &&
        password === ADMIN_CREDENTIALS.password
      ) {
        const adminUser = {
          id: 'admin-001',
          name: ADMIN_CREDENTIALS.name,
          email: ADMIN_CREDENTIALS.email,
          phone: ADMIN_CREDENTIALS.phone,
          role: 'admin'
        };
        setCurrentUser(adminUser);
        localStorage.setItem('zwUser', JSON.stringify(adminUser));
        return { success: true, user: adminUser };
      }
      return { success: false, message: 'Invalid admin credentials.' };
    }

    // User login
    const users = getRegisteredUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }

    const sessionUser = { ...user };
    delete sessionUser.password;
    setCurrentUser(sessionUser);
    localStorage.setItem('zwUser', JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  };

  const changeIntent = (intent) => {
    setUserIntent(intent);
    if (intent) {
      localStorage.setItem('zwUserIntent', intent);
    } else {
      localStorage.removeItem('zwUserIntent');
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setUserIntent(null);
    localStorage.removeItem('zwUser');
    localStorage.removeItem('zwUserIntent');
  };

  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    userIntent,
    setUserIntent: changeIntent,
    isAdmin: currentUser?.role === 'admin',
    isUser: currentUser?.role === 'donor' || currentUser?.role === 'receiver',
    isDonor: currentUser?.role === 'donor',
    isReceiver: currentUser?.role === 'receiver'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
