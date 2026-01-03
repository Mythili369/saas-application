// // import { createContext, useContext, useEffect, useRef, useState } from 'react';

// // const AuthContext = createContext();

// // export function AuthProvider({ children }) {
// //   const [user, setUser] = useState(null);
// //   const [token, setToken] = useState(null);
// //   const [loading, setLoading] = useState(true);

// //   const logoutTimerRef = useRef(null);

// //   const clearLogoutTimer = () => {
// //     if (logoutTimerRef.current) {
// //       clearTimeout(logoutTimerRef.current);
// //       logoutTimerRef.current = null;
// //     }
// //   };

// //   const logout = () => {
// //     clearLogoutTimer();
// //     localStorage.removeItem('auth');
// //     setUser(null);
// //     setToken(null);
// //   };

// //   const login = ({ token, user, expiresIn }) => {
// //     clearLogoutTimer();

// //     const expiresAt = Date.now() + expiresIn * 1000;
// //     localStorage.setItem(
// //       'auth',
// //       JSON.stringify({ token, user, expiresAt })
// //     );

// //     setToken(token);
// //     setUser(user);

// //     logoutTimerRef.current = setTimeout(logout, expiresIn * 1000);
// //   };

// //   useEffect(() => {
// //     try {
// //       const stored = localStorage.getItem('auth');
// //       if (!stored) return;

// //       const parsed = JSON.parse(stored);
// //       const { token, user, expiresAt } = parsed;

// //       if (!token || !expiresAt) return logout();

// //       const remaining = expiresAt - Date.now();
// //       if (remaining <= 0) return logout();

// //       setToken(token);
// //       setUser(user);

// //       logoutTimerRef.current = setTimeout(logout, remaining);
// //     } finally {
// //       setLoading(false);
// //     }

// //     return clearLogoutTimer;
// //   }, []);

// //   return (
// //     <AuthContext.Provider value={{ user, token, login, logout, loading }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // }

// // export const useAuth = () => useContext(AuthContext);
// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     try {
//       const stored = localStorage.getItem('auth');
//       if (stored) {
//         const parsed = JSON.parse(stored);
//         setUser(parsed.user || null);
//         setToken(parsed.token || null);

//         if (parsed.expiresAt) {
//           const timeout = parsed.expiresAt - Date.now();
//           if (timeout <= 0) {
//             logout();
//           } else {
//             setTimeout(logout, timeout);
//           }
//         }
//       }
//     } catch {
//       localStorage.removeItem('auth');
//     } finally {
//       setLoading(false); // ✅ IMPORTANT
//     }
//   }, []);

//   const login = ({ token, user, expiresIn }) => {
//     const expiresAt = Date.now() + expiresIn * 1000;
//     localStorage.setItem('auth', JSON.stringify({ token, user, expiresAt }));
//     setToken(token);
//     setUser(user);
//     setTimeout(logout, expiresIn * 1000);
//   };

//   const logout = () => {
//     localStorage.removeItem('auth');
//     setUser(null);
//     setToken(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, login, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }
import { createContext, useContext, useEffect, useState, useRef } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const logoutTimer = useRef(null);

  const logout = () => {
    localStorage.removeItem('auth');
    setUser(null);
    setToken(null);
  };

  const clearTimer = () => {
    if (logoutTimer.current) {
      clearTimeout(logoutTimer.current);
      logoutTimer.current = null;
    }
  };

  const login = ({ token, user, expiresIn }) => {
    clearTimer();

    const expiresAt = Date.now() + expiresIn * 1000;
    localStorage.setItem(
      'auth',
      JSON.stringify({ token, user, expiresAt })
    );

    setToken(token);
    setUser(user);

    logoutTimer.current = setTimeout(logout, expiresIn * 1000);
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem('auth');
      if (!stored) return;

      const { token, user, expiresAt } = JSON.parse(stored);

      if (!token || !expiresAt) return logout();

      const remaining = expiresAt - Date.now();
      if (remaining <= 0) return logout();

      setToken(token);
      setUser(user);
      logoutTimer.current = setTimeout(logout, remaining);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }

    return clearTimer;
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
