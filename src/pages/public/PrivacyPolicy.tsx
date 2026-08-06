import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-8">
        <Link to="/pokety" className="inline-flex items-center text-orange-500 hover:text-orange-400 font-medium transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
      
      <div className="bg-gray-900 rounded-3xl p-8 md:p-12 border border-gray-800 prose prose-invert prose-orange max-w-none">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-8">Last Updated: August 2026</p>
        
        <div className="space-y-8 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
            <p>
              Welcome to Pokety juice ("we", "our", "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at support@juicevending.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
            <p>
              When you use our smart IoT vending machines, we only collect the minimum basic transaction data necessary to process your payment via Cashfree and UPI. This includes:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Transaction IDs and timestamps</li>
              <li>Payment status (success, failure, pending)</li>
              <li>Amount paid</li>
              <li>Vending machine Location ID (for inventory tracking)</li>
            </ul>
            <p className="mt-4 text-orange-200 bg-orange-950/50 p-4 rounded-lg border border-orange-900/50">
              <strong>Note:</strong> We do not store your UPI ID, bank account details, or any sensitive financial information on our servers. All payments are processed securely by Cashfree.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
            <p>
              We use the collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>To facilitate and process your juice purchase.</li>
              <li>To handle refunds in case of a hardware or network failure.</li>
              <li>To monitor machine performance and inventory levels.</li>
              <li>To comply with legal and regulatory requirements in India.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Data Sharing</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share transaction data with our payment gateway partner (Cashfree) strictly for the purpose of payment processing and reconciliation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Contact Us</h2>
            <p>
              If you have questions or comments about this notice, you may email us at support@juicevending.com or contact us by phone at +91 99999 99999.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
