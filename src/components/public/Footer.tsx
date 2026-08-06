import { Link } from 'react-router-dom';
import { GlassWater } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/pokety" className="flex items-center gap-2 mb-4">
              <GlassWater className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-white tracking-tight">Pokety juice</span>
            </Link>
            <p className="text-gray-400 max-w-sm">
              Providing automated, real-time fresh juice dispensing solutions through our smart IoT vending machines.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Legal & Compliance
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/pokety/privacy-policy" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/pokety/terms-and-conditions" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/pokety/refund-policy" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                  Refund & Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Email: support@juicevending.com</li>
              <li>Phone: +91 99999 99999</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Pokety juice. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
