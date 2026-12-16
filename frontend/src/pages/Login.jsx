import { Link } from "react-router-dom"

const Login = () => {
  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-200'>
        <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-emerald-500'>

            <h1 className='text-2xl font-bold text-gray-900 text-center'>
                Welcome back!
            </h1>
            <p className='text-gray-900 text-center'>
                Login to find your perfect PG.
            </p>

            <form className='space-y-2'>
                <div>
                    <label htmlFor='login-role' className='block mb-2 text-sm font-semibold text-emerald-800'>
                        Login as
                    </label>
                    <select
                        id='login-role'
                        name='role'
                        className='w-full border-2 border-emerald-600 bg-emerald-50 p-2 rounded-lg font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500'
                    >
                        <option value="user">User</option>
                        <option value="owner">Owner</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
                <div>
                    <label className='block mb-2 text-sm text-gray-900'>
                        Email address
                    </label>
                    <input 
                        type="text" 
                        placeholder="Enter your email"
                        className='w-full border border-emerald-500 p-2 rounded-lg outline-none focus:ring-1 focus:ring-emerald-500'
                    />
                </div>
                <div>
                    <label className='block mb-2 text-sm text-gray-900'>
                        Password
                    </label>
                    <input 
                        type="text" 
                        placeholder="Enter password"
                        className='w-full border border-emerald-500 p-2 rounded-lg outline-none focus:ring-1 focus:ring-emerald-500'
                    />
                </div>
                <button
                    type='submit'
                    className='w-full bg-emerald-500 rounded-xl p-2 mt-3 font-semibold hover:bg-emerald-600'
                >
                    Login
                </button>
                <p className='text-center text-gray-800 mt-3'>
                    Don't have an account?
                    <Link to='/register' className='text-blue-500 ml-3'>
                        Register
                    </Link>
                </p>
            </form>
        </div>
    </div>
  )
}

export default Login