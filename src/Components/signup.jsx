import React from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { auth, db } from "../Components/Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const signupSchema = Yup.object({
  name: Yup.string().min(2, "Too Short").required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(6, "Min 6 characters").required("Required"),
  confirm_password: Yup.string()
    .required("Required")
    .oneOf([Yup.ref("password"), null], "Password must match"),
});

// ✅ Initial Values
const initialValues = {
  name: "",
  email: "",
  password: "",
  confirm_password: "",
};

function Signup() {
  const navigate = useNavigate();

  const { values, errors, touched, handleBlur, handleSubmit, handleChange } =
    useFormik({
      initialValues,
      validationSchema: signupSchema,

      onSubmit: async (values, actions) => {
        try {
          // ✅ Firebase Auth में User Create करो
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            values.email,
            values.password
          );

          const user = userCredential.user; // Auth user object

          // ✅ Firestore में भी User का Data Save करो
          await setDoc(doc(db, "users", user.uid), {
            name: values.name,
            email: values.email,
            createdAt: new Date(),
          });

          alert("✅ Signup Successful! You can now login.");
          actions.resetForm();
          navigate("/login");

        } catch (error) {
          console.error("Signup Error:", error.message);
          alert(error.message);
        }
      },
    });

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-white to-gray-100">
      <div className="w-[400px] bg-white shadow-md rounded-md p-8">
        <h2 className="text-2xl font-bold mb-2">Welcome!</h2>
        <p className="text-sm text-gray-500 mb-6">To the Rohit Coding</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Name
            </label>
            <input
              type="text"
              name="name"
              autoComplete="off"
              placeholder="Enter Name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            {errors.name && touched.name && (
              <p className="text-red-500 text-xs">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Email
            </label>
            <input
              type="email"
              name="email"
              autoComplete="off"
              placeholder="Enter Email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Password
            </label>
            <input
              type="password"
              name="password"
              autoComplete="off"
              placeholder="Enter Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            {errors.password && touched.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirm_password"
              autoComplete="off"
              placeholder="Confirm Password"
              value={values.confirm_password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full border rounded-md px-3 py-2 text-sm"
            />
            {errors.confirm_password && touched.confirm_password && (
              <p className="text-red-500 text-xs">{errors.confirm_password}</p>
            )}
          </div>
          <button
            type="submit"
            className="bg-[#7c5c4c] hover:bg-[#6a4d3d] text-white px-4 py-2 rounded-md text-sm"
          >
            REGISTER
          </button>

          <p className="text-center text-xs mt-2">
            Already have an account?{" "}
            <span
              className="text-[#7c5c4c] hover:underline cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Sign In
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
