import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebaseConfig";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center text-lg font-semibold text-gray-600">
        Checking authentication...
      </div>
    );

  // اگر user login نہیں ہے تو اسے login پر redirect کرو
  if (!user) return <Navigate to="/login" replace />;

  // ورنہ children کو access کرنے دو
  return children;
}
