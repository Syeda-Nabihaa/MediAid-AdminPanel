import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";

const FIFTEEN_DAYS = 15 * 24 * 60 * 60 * 1000;

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
          console.log("Current User:", currentUser);

      if (!currentUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      // Check session expiry
      const lastLogin = localStorage.getItem("lastLogin");

      if (
        lastLogin &&
        Date.now() - Number(lastLogin) > FIFTEEN_DAYS
      ) {
        await signOut(auth);
        localStorage.removeItem("lastLogin");
        setUser(null);
      } else {
          localStorage.setItem("lastLogin", Date.now().toString());

        setUser(currentUser);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;