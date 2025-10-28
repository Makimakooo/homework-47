import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const MyForm = () => {
  // 1. Ініціалізація форми
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    // 2. Схема валідації
    validationSchema: Yup.object({
      name: Yup.string()
        .min(2, "Ім'я повинно бути мінімум 2 символи")
        .required("Обов'язкове поле"),
      email: Yup.string()
        .email("Невірний формат email")
        .required("Обов'язкове поле"),
      password: Yup.string()
        .min(6, "Пароль повинен бути мінімум 6 символів")
        .required("Обов'язкове поле"),
    }),
    // 3. Обробка submit
    onSubmit: (values) => {
      console.log("Дані форми:", values);
      alert("Форма успішно відправлена!");
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} style={{ maxWidth: "400px", margin: "50px auto" }}>
      <div>
        <label>Ім'я</label>
        <input
          type="text"
          name="name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
        />
        {formik.touched.name && formik.errors.name ? (
          <div style={{ color: "red" }}>{formik.errors.name}</div>
        ) : null}
      </div>

      <div>
        <label>Email</label>
        <input
          type="email"
          name="email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.touched.email && formik.errors.email ? (
          <div style={{ color: "red" }}>{formik.errors.email}</div>
        ) : null}
      </div>

      <div>
        <label>Пароль</label>
        <input
          type="password"
          name="password"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.password}
        />
        {formik.touched.password && formik.errors.password ? (
          <div style={{ color: "red" }}>{formik.errors.password}</div>
        ) : null}
      </div>

      <button type="submit" style={{ marginTop: "10px" }}>Відправити</button>
    </form>
  );
};

export default MyForm;
