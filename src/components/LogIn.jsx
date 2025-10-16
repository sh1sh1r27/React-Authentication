import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const LogIn = () => {
  const { loginData, setLoginData, navigate, setIsLogged } = useContext(AppContext)

  function handleChangeLogin(e) {
    setLoginData((preObj) => ({
      ...preObj,
      [e.target.name]: e.target.value
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const userData = JSON.parse(localStorage.getItem('user'))
    console.log(loginData)

    if (
      userData &&
      userData.email === loginData.email &&
      userData.password === loginData.password
    ) {
      navigate('/dashboard')
      setIsLogged(true)
      toast.success('Login successful')
    } else {
      toast.error('Wrong email or password')
    }

    setLoginData({ email: '', password: '' })
  }

  return (
    <div className="flex flex-col gap-8 items-center mt-12">
      <h1 className="text-3xl">Login</h1>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 items-center">
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          className="border px-4 py-2"
          value={loginData.email}
          onChange={handleChangeLogin}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          className="border px-4 py-2"
          value={loginData.password}
          onChange={handleChangeLogin}
        />
        <button
          type="button"
          onClick={() => navigate('/forgetpass')}
          className="cursor-pointer text-blue-500 underline"
        >
          Forget Password?
        </button>
        <button
          type="submit"
          className="border px-8 py-2 cursor-pointer bg-gray-100 hover:bg-gray-200"
        >
          Log In
        </button>
      </form>
    </div>
  )
}

export default LogIn
