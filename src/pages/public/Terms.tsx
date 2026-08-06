import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const Terms = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-8">
        <Link to="/pokety" className="inline-flex items-center text-orange-500 hover:text-orange-400 font-medium transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
      
      <div className="bg-gray-900 rounded-3xl p-8 md:p-12 border border-gray-800 prose prose-invert prose-orange max-w-none">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Terms and Conditions</h1>
        <p className="text-gray-400 text-sm mb-8">Last Updated: August 2026</p>
        
        <div className="space-y-8 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing our website and using the Pokety juice smart IoT vending machines, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Use of Vending Machines</h2>
            <p>
              Our automated vending machines are designed to dispense fresh juice upon successful payment. You agree to use the machines appropriately and not to tamper with, damage, or attempt to defraud the hardware or software systems.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Payments and Pricing</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All payments are processed securely via our payment gateway partner, Cashfree.</li>
              <li>We accept payments exclusively through UPI via the dynamic QR code displayed on the machine.</li>
              <li>Current pricing is fixed at ₹19 for a single glass and ₹28 for two glasses. Prices are subject to change without prior notice, but the price displayed on the machine at the time of purchase is final.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Machine Failures</h2>
            <p>
              In the rare event of a hardware malfunction, network error, or inventory shortage after a successful payment deduction, please refer to our Refund & Cancellation Policy. You are entitled to a full refund for any undispensed product.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Limitation of Liability</h2>
            <p>
              Pokety juice shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Governing Law</h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
