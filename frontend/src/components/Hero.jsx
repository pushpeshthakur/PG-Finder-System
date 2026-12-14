import {Search} from 'lucide-react';

const Hero = ({search, setSearch}) => {
  return (
    <section id="hero" className='bg-linear-to-r from-emerald-800 to bg-emerald-600 text-white py-15 px-5'> 
      <div className='max-w-2xl mx-auto text-center'>
        <h1 className='text-3xl mx:text-5xl font-bold mb-4 '>
          Find Your Perfect Student Accommodation
        </h1>
        <p className='text-emerald-100 mb-4'>
          Connect directly with the property owners, no brokers, no hidden fees.
        </p>

        <div className='max-w-2xl mx-auto flex flex-col sm:flex-row gap-3'>
          <div className='flex items-center bg-white rounded-lg px-3 flex-1'>
            <Search className='text-gray-800' size={30}/>
            <input 
              type="text" 
              placeholder="Search by city (e.g. Delhi, Bangalore, ...)"
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
              className='w-full p-3 text-gray-900 outline-none rounded-lg'
            />
          </div>
          <button className='bg-orange-600 hover:bg-orange-700 px-3 py-3 rounded-lg font-semibold'>
            Search
          </button>
          
        </div>
      </div>
    </section>
  )
}

export default Hero