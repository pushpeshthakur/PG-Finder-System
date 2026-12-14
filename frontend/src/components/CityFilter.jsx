import {Filter} from 'lucide-react';
const  cities = [
    "All cities",
    "Mumbai",
    "Bangalore",
    "Delhi",
    "Pune",
    "Hyderabad",
    "Kolkata"
];

const CityFilter = ({selectedCity, setSelectedCity}) => {
    
  return (
    <div className='flex items-center gap-3 flex-wrap m-4 '>
        <Filter size={20} className='text-gray-800'></Filter>

        {cities.map((city) => (
            <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-5 py-2 rounded-xl border font-medium transition ${
                selectedCity === city
                    ? "bg-emerald-500 text-white border-emerald-500"
                    : "bg-white text-gray-700 border-gray-300 hover:border-emerald-500"
                }`}
            >
                {city}
            </button>
        ))}

    </div>
  )
}

export default CityFilter