import { Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const RefundPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="mb-8">
        <Link to="/pokety" className="inline-flex items-center text-orange-500 hover:text-orange-400 font-medium transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
      
      <div className="bg-gray-900 rounded-3xl p-8 md:p-12 border border-gray-800 prose prose-invert prose-orange max-w-none">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Refund & Cancellation Policy</h1>
        <p className="text-gray-400 text-sm mb-8">Last Updated: August 2026</p>
        
        <div className="space-y-8 text-gray-300">
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-6 flex gap-4 items-start">
            <AlertCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-white mt-0 mb-2">Our Guarantee</h3>
              <p className="text-orange-200/80 mb-0">
                If our machine fails to dispense your juice after a successful payment deduction, you are entitled to a full and automatic refund.
              </p>
            </div>
          </div>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Eligibility for Refunds</h2>
            <p>
              Refunds are exclusively issued under the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>You scan the QR code and the UPI payment is deducted from your bank account, but the machine fails to dispense the juice due to a mechanical error.</li>
              <li>There is a network failure that prevents the machine from receiving the payment confirmation, resulting in no juice dispensed, even though you were charged.</li>
              <li>The machine runs out of inventory immediately after your payment is processed.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. The Refund Process</h2>
            <p>
              Our IoT vending machines are connected to our servers in real-time. If an error occurs, the system automatically detects the failure to dispense.
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Automatic Initiation:</strong> In most cases, the refund is initiated automatically by our system via Cashfree.</li>
              <li><strong>Processing Time:</strong> Once initiated, the refund will be credited back to your original payment source (your bank account linked to the UPI ID) within <strong>5-7 business days</strong>, depending on your bank's processing time.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Manual Refund Requests</h2>
            <p>
              If a refund has not been credited to your account after 7 business days, or if you believe an error occurred that the machine did not automatically detect, please contact us immediately:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li><strong>Email:</strong> support@juicevending.com</li>
              <li><strong>Phone:</strong> +91 99999 99999</li>
            </ul>
            <p className="mt-4">
              Please include your UPI Transaction ID, Date/Time of purchase, and the Machine Location ID (visible on the machine's screen).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Cancellations</h2>
            <p>
              Due to the automated and instant nature of our vending machines, orders cannot be cancelled once the payment has been successfully processed and the dispensing mechanism has begun. Cancellations are only applicable if the machine is unable to fulfill the order, at which point the refund process takes over.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
