import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { FaUserDoctor } from "react-icons/fa6";
import { Input } from "../../components/InputFields";
import { Button } from "../../components/Button";
import { auth, db } from "../../firebase/firebase";
import { browserLocalPersistence, onAuthStateChanged, setPersistence, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { showSuccess } from "../../components/Toast";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("LoginPage User:", user);

      if (user) {
        navigate("/dashboard", { replace: true });
      }
    });

    return () => unsubscribe();
  }, [navigate]);
  const onSubmit = async (data) => {
    try {
      await setPersistence(auth, browserLocalPersistence);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );
      console.log("Auth UID:", userCredential.user.uid);

      const uid = userCredential.user.uid;

      const docRef = doc(db, "User", uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        alert("User not found.");
        return;
      }

      const userData = docSnap.data();

      if (userData.role === "Admin") {
        localStorage.setItem("lastLogin", Date.now().toString());
        setTimeout(() => {
          showSuccess("Login Successful!");
          navigate("/dashboard");
        }, 1000);
      } else {
        alert("You are not authorized.");
      }
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="min-h-screen bg-primary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-border">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg">
            <FaUserDoctor className="text-white text-4xl" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mt-6">
          <h1 className="text-3xl font-bold text-heading">TheMediAid-AI</h1>

          <p className="text-body-text mt-2">
            Welcome back! Sign in to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <div>
            <label className="block mb-2 font-medium text-heading">Email</label>

            <Input
              type="email"
              placeholder="Enter your email"
              register={register}
              name="email"
              options={{
                required: "Email is required",
              }}
            />

            {errors.email && (
              <p className="text-danger text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium text-heading">
              Password
            </label>

            <Input
              type="password"
              placeholder="Enter your password"
              register={register}
              name="password"
              options={{
                required: "Password is required",
              }}
            />

            {errors.password && (
              <p className="text-danger text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button title="Login" color="primary" />
        </form>

        <div className="mt-8 text-center">
          <p className="text-light-text text-sm">
            Powered by{" "}
            <span className="text-primary font-semibold">TheMediAid-AI</span>
          </p>
        </div>
      </div>
    </div>
  );
}
