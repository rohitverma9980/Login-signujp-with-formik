import { useFormik } from "formik";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { FaGoogle, FaGithub, FaFacebook, FaLinkedin } from "react-icons/fa";
import { auth, db } from "../Components/Firebase";
import { 
  signInWithEmailAndPassword, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "firebase/auth";
import { GithubAuthProvider } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";


const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().required("Required"),
});

const initialValues = {
  email: "",
  password: "",
};

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider); 
      const user = result.user;
      await setDoc(
        doc(db, "users", user.uid),
        {
          email: user.email,
          name: user.displayName,
          photoURL: user.photoURL,
        },
        { merge: true }
      );

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          email: user.email,
          name: user.displayName,
          photoURL: user.photoURL,
        })
      );

      alert("✅ Google Login Successful!");
      navigate("/home");
    } catch (error) {
      console.error("Google Login Error:", error.message);
      alert("❌ Google Login Failed!");
    }
  };
  const handleGithubLogin = async () => {
  const provider = new GithubAuthProvider(); 
  try {

    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    await setDoc(
      doc(db, "users", user.uid),
      {
        email: user.email || "No public email",
        name: user.displayName || user.reloadUserInfo?.screenName || "Unknown",
        photoURL: user.photoURL,
        provider: "github",
      },
      { merge: true }
    );
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("✅ GitHub Login Successful!");
    window.location.href = "/home";
  } catch (error) {
    console.error("❌ GitHub Login Error:", error.message);
    alert(" GitHub Login Failed! Check console.");
  }
};
  const { values, errors, touched, handleBlur, handleSubmit, handleChange } =
    useFormik({
      initialValues,
      validationSchema: LoginSchema,
      onSubmit: async (values) => {
        setLoading(true);
        try {
          // ✅ Firebase Authentication Email/Password Login
          const userCredential = await signInWithEmailAndPassword(
            auth,
            values.email,
            values.password
          );

          const user = userCredential.user;
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();

            // ✅ LocalStorage में save
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("currentUser", JSON.stringify(userData));

            alert("✅ Login Successful!");
            navigate("/home");
          } else {
            alert("⚠️ User data not found in Firestore!");
          }
        } catch (error) {
          console.error("Login Error:", error.message);
          alert("❌ Invalid email or password!");
        }
        setLoading(false);
      },
    });
  // const handleFacebookLogin = () => alert("Facebook login coming soon...");
  // const handleLinkedinLogin = () => alert("LinkedIn login coming soon...");

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-white to-gray-100">
      <div className="w-[350px] bg-white shadow-md rounded-md p-6">
        <h1 className="text-xl font-bold mb-4 text-center">Login</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter the Email"
              autoComplete="off"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter the Password"
              autoComplete="off"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            {errors.password && touched.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="bg-[#7c5c4c] hover:bg-[#6a4d3d] text-white px-4 py-2 rounded-md text-sm"
          >
            {loading ? "Checking..." : "LOGIN"}
          </button>

          {/* Divider */}
          <div className="flex items-center my-2">
            <hr className="flex-grow border-gray-300" />
            <span className="px-2 text-xs text-gray-500">OR</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {/* Social Logins */}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-2 border rounded-md px-3 py-2 hover:bg-gray-100"
            >
              <FaGoogle className="text-red-500" /> Continue with Google
            </button>

            <button
              type="button"
              onClick={handleGithubLogin}
              className="flex items-center justify-center gap-2 border rounded-md px-3 py-2 hover:bg-gray-100"
            >
              <FaGithub /> Continue with GitHub
            </button>

            {/* <button
              type="button"
              onClick={handleFacebookLogin}
              className="flex items-center justify-center gap-2 border rounded-md px-3 py-2 hover:bg-gray-100"
            >
              <FaFacebook className="text-blue-600" /> Continue with Facebook
            </button>

            <button
              type="button"
              onClick={handleLinkedinLogin}
              className="flex items-center justify-center gap-2 border rounded-md px-3 py-2 hover:bg-gray-100"
            >
              <FaLinkedin className="text-blue-700" /> Continue with LinkedIn
            </button> */}
          </div>
          <p className="text-center text-xs mt-2">
            Don’t have an account?{" "}
            <span
              className="text-[#7c5c4c] hover:underline cursor-pointer"
              onClick={() => navigate("/")}
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
