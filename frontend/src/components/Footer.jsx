import {footerLinks} from '../data/Contents'

const Footer = () => {
  return (
    <footer className='bg-[#a4d5bf] text-white mt-5'>
        <div className='grid grid-cols-1 max-w-7xl mx-auto px-10 py-10' >

            <div>
                <h2 className='text-2xl text-emerald-600 font-bold mb-4' >
                    PG Finder
                </h2>
                <p className='text-gray-900 text-sm leading-5 max-w-md mb-5'>
                    Find your perfect student accommodation.
                    Connect directly with property owners without
                    brokers or hidden fees.
                </p>
            </div>

            <div className='flex flex-wrap justify-between w-full md:w-[60%] gap-5' >
                {footerLinks.map((section, id) => (
                    <div key={id}>
                        <h3 className='text-base font-bold text-gray-900 mb-2 mt-3 ' >{section.title}</h3>
                        <ul className='text-sm' >
                            {section.links.map((link, ie) => (
                                <li key={ie}>
                                    <a href={link.href} className='text-gray-900 hover:underline transition'>{link.text}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

        </div>
            <div className="flex flex-col justify-start px-10 py-10 max-sm:p-5 border-b">
            
                <h3 className='text-base font-bold text-gray-900'>Contact Us</h3>

            
                <p className='text-sm text-gray-600 pb-3 hover:underline hover:text-blue-500'>Phone no: +91-9599XXXXXX</p>
                <p className='text-sm text-gray-600 pb-3 hover:underline hover:text-blue-500'>Email: support@pgfinder.com</p>
            </div>
            <p className='text-center text-sm md:text-base text-gray-600 py-5'>
                Copyright {new Date().getFullYear()} © PG Finder | All Right Reserved.
            </p>
    </footer>
  )
}

export default Footer