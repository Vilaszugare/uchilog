import { useState } from 'react';
import { Mail, Phone, Droplet, Zap, ShieldCheck, Loader2 } from 'lucide-react';

export const Home = () => {
  const [loadingPayment, setLoadingPayment] = useState<number | null>(null);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async (amount: number) => {
    setLoadingPayment(amount);
    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load. Are you offline?");
      setLoadingPayment(null);
      return;
    }

    try {
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const order = await orderRes.json();

      if (order.error) {
        alert("Failed to create order");
        setLoadingPayment(null);
        return;
      }

      const options = {
        key: "rzp_test_TMNPqXZ0HkYGh1",
        amount: order.amount,
        currency: order.currency,
        name: "Pokety Juice",
        description: amount === 19 ? "Single Glass" : "Double Glass",
        order_id: order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok) {
            alert("Payment successful! Juice is dispensing...");
          } else {
            alert("Payment verification failed: " + verifyData.message);
          }
        },
        prefill: {
          name: "John Doe",
          email: "john@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#f97316",
        },
        modal: {
          ondismiss: function() {
            setLoadingPayment(null);
          }
        }
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error(err);
      alert("Payment failed!");
      setLoadingPayment(null);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-900/20 via-gray-950 to-gray-950"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8">
            Fresh Juice, <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">On Demand.</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10">
            Experience the future of refreshment with our automated, smart IoT vending machines. 100% natural, instantly squeezed, and ready when you are.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#pricing" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105">
              View Pricing
            </a>
            <a href="#about" className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-full font-semibold transition-all">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Pokety Juice</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-orange-500/50 transition-colors">
              <div className="bg-orange-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Droplet className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">100% Fresh</h3>
              <p className="text-gray-400 leading-relaxed">
                Our machines use cutting-edge technology to dispense perfectly fresh, chilled juice without any preservatives or additives.
              </p>
            </div>
            
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-orange-500/50 transition-colors">
              <div className="bg-orange-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Smart IoT Tech</h3>
              <p className="text-gray-400 leading-relaxed">
                Powered by real-time IoT sensors and dynamic QR codes for a seamless, contactless, and instant payment experience.
              </p>
            </div>
            
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-orange-500/50 transition-colors">
              <div className="bg-orange-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Secure Payments</h3>
              <p className="text-gray-400 leading-relaxed">
                Fully compliant with Indian payment standards, processing lightning-fast UPI transactions via Cashfree.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-400">Scan. Pay. Refresh. No hidden fees.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Pricing Card 1 */}
            <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 flex flex-col relative overflow-hidden group hover:border-orange-500 transition-all">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Droplet className="h-24 w-24 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Single Glass</h3>
              <p className="text-gray-400 mb-6">Perfect for a quick refreshment</p>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-extrabold text-white">₹19</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-gray-300 gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                  1 Freshly dispensed glass
                </li>
                <li className="flex items-center text-gray-300 gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                  Chilled to perfection
                </li>
                <li className="flex items-center text-gray-300 gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                  Dynamic QR payment
                </li>
              </ul>
              <div className="text-orange-500 font-semibold mb-6">Available at all machines</div>
              <button 
                onClick={() => handlePayment(19)}
                disabled={loadingPayment === 19}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition-all flex justify-center items-center gap-2"
              >
                {loadingPayment === 19 ? <Loader2 className="animate-spin w-5 h-5" /> : null}
                Pay ₹19 Now
              </button>
            </div>

            {/* Pricing Card 2 */}
            <div className="bg-gradient-to-b from-orange-900/40 to-gray-900 rounded-3xl p-8 border border-orange-500/50 flex flex-col relative overflow-hidden shadow-[0_0_30px_rgba(249,115,22,0.15)]">
              <div className="absolute top-0 right-0 bg-orange-500 text-white text-sm font-bold px-4 py-1 rounded-bl-xl z-10">
                BEST VALUE
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Double Glass</h3>
              <p className="text-orange-200 mb-6">Share with a friend</p>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-5xl font-extrabold text-white">₹28</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center text-gray-300 gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                  2 Freshly dispensed glasses
                </li>
                <li className="flex items-center text-gray-300 gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                  Save ₹10 compared to single
                </li>
                <li className="flex items-center text-gray-300 gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                  One quick scan for both
                </li>
              </ul>
              <div className="text-orange-400 font-semibold mb-6">Available at all machines</div>
              <button 
                onClick={() => handlePayment(28)}
                disabled={loadingPayment === 28}
                className="w-full bg-white text-orange-600 hover:bg-gray-100 disabled:opacity-50 font-bold py-4 rounded-2xl transition-all flex justify-center items-center gap-2"
              >
                {loadingPayment === 28 ? <Loader2 className="animate-spin w-5 h-5" /> : null}
                Pay ₹28 Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact Us</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-400">Need help with a transaction or want to partner with us?</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 flex items-center gap-6">
              <div className="bg-orange-500/10 p-4 rounded-full">
                <Mail className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Email Support</h3>
                <a href="mailto:support@juicevending.com" className="text-gray-400 hover:text-orange-500 transition-colors">
                  support@juicevending.com
                </a>
              </div>
            </div>
            
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 flex items-center gap-6">
              <div className="bg-orange-500/10 p-4 rounded-full">
                <Phone className="h-8 w-8 text-orange-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Phone Support</h3>
                <a href="tel:+919999999999" className="text-gray-400 hover:text-orange-500 transition-colors">
                  +91 99999 99999
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
