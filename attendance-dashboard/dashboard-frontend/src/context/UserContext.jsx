import React, { createContext, useContext, useState, useEffect } from "react";
import { fetchUser } from "../api.js";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser()
      .then(setUser)
      .catch(() =>
<<<<<<< Updated upstream
        setUser({ name: 'Neeraj', pending_leaves: 2, avatar: 'NR', role: 'Senior React Developer' })
=======
        setUser({
          name: "Neeraj Shukla",
          pending_leaves: 2,
          avatar: "AN",
          role: "React Developer",
        }),
>>>>>>> Stashed changes
      );
  }, []);

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

export const useUser = () => useContext(UserContext);
