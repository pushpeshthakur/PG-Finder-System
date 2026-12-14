import {MapPin, Star, UserRound} from 'lucide-react';


const PGCard = ({property}) => {
  return (
    <div className='bg-white shadow-md rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition'>
      <img src={property.image} alt={property.title} className='w-full h-48 object-cover' />

      <div className='p-4'>
        <h3 className='text-xl font-bold text-gray-900 mb-3'>
          {property.title}
        </h3>

        <p className='flex items-center text-sm text-gray-600 gap-3 mb-4 ' >
          <Star size={16} className='text-yellow-500' />
          {property.ratings} ratings
        </p>

        <p className="flex items-center gap-2 text-gray-600 text-sm mb-3">
          <MapPin size={17} />
          {property.location}
        </p>

        <h3 className="text-xl font-bold text-gray-900 mb-4">
          ₹ {property.price} / month
        </h3>

        <div className="flex flex-wrap gap-2 mb-4">
          {property.facilities.map((facility) => (
            <span
              key={facility}
              className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded"
            >
              {facility}
            </span>
          ))}
        </div>

        <div className="border-t pt-3 flex items-center justify-between">

          <p className="flex items-center gap-2 text-sm text-gray-600">
            <UserRound size={17} />
            {property.owner}
          </p>

          <button
            onClick={() => alert(`Contact ${property.owner}`)}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
          >
            Contact
          </button>

        </div>
      </div>
    </div>
  )
}

export default PGCard