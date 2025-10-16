import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const ResetPass = () => {
  const { oldPass, setOldPass, newPass, setNewPass, navigate } = useContext(AppContext)
  const userData = JSON.parse(localStorage.getItem('user'))

  function handleOldPass(e) {
    setOldPass(e.target.value)
  }

  function handleNewPass(e) {
    setNewPass(e.target.value)
  }

  function handleSub(e) {
    e.preventDefault()

    if (userData.password === oldPass) {
      userData.password = newPass
      localStorage.setItem('user', JSON.stringify(userData))
      toast.success('Password changed successfully 🔐')
      navigate('/login')
    } else {
      toast.error('Invalid old password ❌')
    }

    setOldPass('')
    setNewPass('')
  }

  return (
    <div className="flex flex-col gap-6 items-center mt-12">
      <h1 className="text-3xl">Reset Password</h1>
      <form
        onSubmit={handleSub}
        className="mt-8 flex flex-col gap-4 items-center"
      >
        <input
          type="password"
          placeholder="Enter old password"
          className="border px-4 py-2"
          value={oldPass}
          onChange={handleOldPass}
        />
        <input
          type="password"
          placeholder="Enter new password"
          className="border px-4 py-2"
          value={newPass}
          onChange={handleNewPass}
        />
        <button
          type="submit"
          className="border px-6 py-2 bg-gray-100 hover:bg-gray-200 cursor-pointer"
        >
          Reset
        </button>
      </form>
    </div>
  )
}

export default ResetPass
