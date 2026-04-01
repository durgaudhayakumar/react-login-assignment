import React from "react";
import { useFormik } from "formik";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

function Login() {
  // 🔥 API function
  const loginUser = async (values) => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      values
    );
    return res.data;
  };

  // 🔥 TanStack Mutation
  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log("Success:", data);
      alert("Login Success 🎉");
    },
    onError: (error) => {
      console.log("Error:", error);
      alert("Login Failed ❌");
    },
  });

  // 🔥 Formik
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    onSubmit: (values) => {
      mutation.mutate(values);
    },
  });

  return (
    <div style={{ margin: "50px" }}>
      <h2>Business Login Page</h2>

      <form onSubmit={formik.handleSubmit}>
        <input
          name="email"
          placeholder="Email / Mobile"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <br /><br />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formik.values.password}
          onChange={formik.handleChange}
        />

        <br /><br />

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;