import React, { useState } from 'react'
import toast from 'react-hot-toast'

const ForgetPass = () => {
  const [email, setEmail] = useState('')
  const [foundPass, setFoundPass] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const storedUser = JSON.parse(localStorage.getItem('user'))

    if (!storedUser) {
      toast.error('No user found in system!')
      return
    }

    if (storedUser.email === email) {
      setFoundPass(storedUser.password)
      toast.success('Password recovered successfully')
    } else {
      setFoundPass('')
      toast.error('Invalid email  ')
    }
  }

  return (
    <div className="flex flex-col items-center mt-12">
      <h1 className="text-2xl font-medium mb-4 text-black">Password Recovery</h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 items-center"
      >
        <input
          type="email"
          placeholder="Enter your registered email"
          className="border px-4 py-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="border px-6 py-2 bg-gray-300 hover:bg-gray-500 cursor-pointer rounded"
        >
          Recover
        </button>
      </form>

      {foundPass && (
        <p className="mt-6 text-lg text-black">
          Your password:{" "}
          <span className="text-yellow-400 font-semibold">{foundPass}</span>
        </p>
      )}
    </div>
  )
}

export default ForgetPass

