import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import CityFilter from '../components/CityFilter'
import PGCard from '../components/PGCard'
import {properties} from '../data/properties'
import Footer from '../components/Footer'

const Home = () => {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All cities");

  const handleSearchChange = (value) => {
    setSearch(value);

    const normalizedSearch = value.trim().toLowerCase();
    const matchingCity = properties.find(
      (property) => property.city.toLowerCase() === normalizedSearch
    )?.city;

    setSelectedCity(matchingCity || "All cities");
  };

  const filteredProperties = properties.filter((property) => {
    const machedCity = selectedCity === "All cities" || selectedCity === property.city;

    const machedSearch = 
      property.city.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase()) ||
      property.title.toLowerCase().includes(search.toLowerCase());

     return machedCity && machedSearch; 
  });

  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <Hero
        search={search}
        setSearch={handleSearchChange}
      />

      <main
        id="properties"
        className="max-w-7xl mx-auto px-6 py-6"
      >

        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Available Accommodations
        </h2>

        <CityFilter
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
        />

        {filteredProperties.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {filteredProperties.map((property) => (
              <PGCard
                key={property.id}
                property={property}
              />
            ))}

          </div>

        ) : (

          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-700">
              No properties found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching for another city.
            </p>
          </div>

        )}

        <Footer />

      </main>

    </div>
  )
}

export default Home