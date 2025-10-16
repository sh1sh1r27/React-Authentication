import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext';

const SignUp = () => {
  const { formData, setFormData, navigate, toast } = useContext(AppContext);

  function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify(formData));
    
    console.log(formData);
    setFormData({ name: '', email: '', password: '' });
    navigate('/login');
    toast.success('Signup successful');
  }

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  return (
    <div className="flex flex-col gap-8 items-center mt-12">
      <h1 className="text-3xl">Signup</h1>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 items-center">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          className="border px-4 py-2"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          className="border px-4 py-2"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Create Password"
          className="border px-4 py-2"
          value={formData.password}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="border px-4 py-2 ml-4 cursor-pointer"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUp;
  
