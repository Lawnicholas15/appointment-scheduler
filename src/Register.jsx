import React from 'react';
import { useFormik } from 'formik';
import { registerValidationSchema } from './validationSchema';

const Register = () => {
  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: registerValidationSchema,
    onSubmit: (values) => {
      console.log('Registration Data submitted:', values);
      alert('Registration successful! (Check console for payload)');
    },
  });

  return (
    <div style={{ maxWidth: '400px', margin: '30px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', fontFamily: 'sans-serif' }}>
      <h2>Admin Registration</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>Create an account to manage appointments</p>
      
      <form onSubmit={formik.handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Full Name</label>
          <input
            type="text"
            name="fullName"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            {...formik.getFieldProps('fullName')}
          />
          {formik.touched.fullName && formik.errors.fullName ? (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{formik.errors.fullName}</div>
          ) : null}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email Address</label>
          <input
            type="email"
            name="email"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            {...formik.getFieldProps('email')}
          />
          {formik.touched.email && formik.errors.email ? (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{formik.errors.email}</div>
          ) : null}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
          <input
            type="password"
            name="password"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            {...formik.getFieldProps('password')}
          />
          {formik.touched.password && formik.errors.password ? (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{formik.errors.password}</div>
          ) : null}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
            {...formik.getFieldProps('confirmPassword')}
          />
          {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{formik.errors.confirmPassword}</div>
          ) : null}
        </div>

        <button type="submit" style={{ width: '100%', padding: '10px', background: '#007BFF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;