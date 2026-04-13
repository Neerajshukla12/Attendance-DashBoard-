import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchUser } from '../api.js';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser()
      .then(setUser)
      .catch(() =>
        setUser({ name: 'Atul Nagar', pending_leaves: 2, avatar: 'AN', role: 'Senior React Developer' })
      );
  }, []);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

export const useUser = () => useContext(UserContext);
