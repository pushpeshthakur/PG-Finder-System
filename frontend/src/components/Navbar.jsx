import {Link} from 'react-router-dom';

const Navbar = () => {
    return(
        <nav className='bg-white shadow-sm' >
            <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
                <Link to="/" className='text-2xl font-bold text-emerald-700'>
                    PG Finder
                </Link>

                <div className='hidden md:flex items-center gap-8 text-gray-700' >
                    <Link to="/" className='font-medium hover:text-emerald-700'>Home</Link>
                    <Link to="/properties" className='font-medium hover:text-emerald-700'>Properties</Link>
                    <Link to="/about" className='font-medium hover:text-emerald-700'>About</Link>
                    <Link to="/contact" className= 'font-medium hover:text-emerald-700'>Contact</Link>
                </div>

                <div className="flex gap-3">
                    <button className="border-2 border-emerald-700 text-emerald-700 px-5 py-2 rounded-lg font-semibold hover:bg-emereld-50">
                        Login
                    </button>
                    <button className="bg-emerald-700 text-white px-5 py-2 rounded-lg font-semibold hover:bg-emerald-700">
                        Register
                    </button>
                </div>
            </div>
        </nav>
    )
}
export default Navbar