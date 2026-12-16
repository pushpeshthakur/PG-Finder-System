import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <div className='min-h-screen flex justify-center items-center bg-gray-200' >
        <div className='w-full max-w-md p-8 bg-white rounded-2xl shadow-lg border border-emerald-500' >
            <h1 className='text-2xl font-bold text-gray-900 text-center'>
                Create Account
            </h1>
            <p className='text-gray-900 text-center'>
                Find your perfect PG with us.
            </p>

            <form className='space-y-2'>
                <div>
                    <label className='block mb-2 text-sm text-gray-900'>
                        Full Name
                    </label>
                    <input 
                        type="text" 
                        placeholder="Enter your name"
                        className='w-full border border-emerald-500 p-2 rounded-lg outline-none focus:ring-1 focus:ring-emerald-500'
                    />
                </div>
                <div>
                    <label className='block mb-2 text-sm text-gray-900'>
                        Email address
                    </label>
                    <input 
                        type="text" 
                        placeholder="Enter email address"
                        className='w-full border border-emerald-500 p-2 rounded-lg outline-none focus:ring-1 focus:ring-emerald-500'
                    />
                </div>

                <div>
                    <label htmlFor='register-role' className='block mb-2 text-sm font-semibold text-emerald-800'>
                        Register as
                    </label>
                    <select
                        id='register-role'
                        name='role'
                        className='w-full border border-emerald-500 bg-emerald-50 p-2 rounded-lg font-medium text-gray-900 outline-none focus:ring-1 focus:ring-emerald-500'
                    >
                        <option value="user">I am looking for PG.</option>
                        <option value="owner">I am a PG owner.</option>
                    </select>
                </div>
            
                <div>
                    <label className='block mb-2 text-sm text-gray-900'>
                        Password
                    </label>
                    <input 
                        type="text" 
                        placeholder="Create password"
                        className='w-full border border-emerald-500 p-2 rounded-lg outline-none focus:ring-1 focus:ring-emerald-500'
                    />
                </div>
                <div>
                    <label className='block mb-2 text-sm text-gray-900'>
                        Confirm password
                    </label>
                    <input 
                        type="text" 
                        placeholder="Confirm password"
                        className='w-full border border-emerald-500 p-2 rounded-lg outline-none focus:ring-1 focus:ring-emerald-500'
                    />
                </div>
                <button
                    type="submit"
                    className='w-full bg-emerald-500 rounded-xl p-2 mt-3 font-semibold hover:bg-emerald-600'
                >
                    Create Account
                </button>
                <p className='text-center text-gray-800 mt-3'>
                    Already have an account?
                    <Link to="/login" className='text-blue-500 ml-3'>
                        Login
                    </Link>
                </p>
            </form>
        </div>
    </div>
  )
}

export default Register