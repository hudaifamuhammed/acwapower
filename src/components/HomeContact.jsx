import React, { useState } from 'react';
import { MapPin, Phone, Mail, X, CheckCircle } from 'lucide-react';

export default function HomeContact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formsubmit.co/ajax/info@acwapower.me', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsModalOpen(true);
        form.reset();
      } else {
        alert('Oops! There was a problem submitting your form');
      }
    } catch (error) {
      alert('Oops! There was a problem submitting your form');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-20 border-t border-gray-100 relative">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content & Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-navy-900 mb-6 tracking-tight">
              Let's Connect
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-lg">
              Have a question about our projects or want to explore partnership opportunities? We'd love to hear from you. Drop us a line and our team will get back to you shortly.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-lime-400/20 flex items-center justify-center text-lime-600 rounded-full flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-navy-900 font-bold text-sm mb-0.5">Email Us</h4>
                  <a href="mailto:info@acwapower.me" className="text-gray-600 hover:text-lime-500 transition-colors font-medium">info@acwapower.me</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-lime-400/20 flex items-center justify-center text-lime-600 rounded-full flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-navy-900 font-bold text-sm mb-0.5">Call Us</h4>
                  <a href="tel:047076591" className="text-gray-600 hover:text-lime-500 transition-colors font-medium">047076591</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-gray-50 p-8 md:p-10 border border-gray-100 shadow-xl rounded-2xl relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-lime-400 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-10 pointer-events-none"></div>
            
            <h3 className="text-2xl font-bold text-navy-900 mb-6 relative z-10">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New Contact Form Submission from Homepage!" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_autoresponse" value="Thank you for contacting ACWA Power! We have received your message and will get back to you shortly." />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1 uppercase tracking-wide">First Name</label>
                  <input type="text" name="name" required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1 uppercase tracking-wide">Last Name</label>
                  <input type="text" name="lastname" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1 uppercase tracking-wide">Email Address</label>
                <input type="email" name="email" required className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1 uppercase tracking-wide">Message</label>
                <textarea name="message" required rows="4" className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full bg-navy-900 text-white font-bold tracking-wide py-4 rounded-lg hover:bg-lime-400 hover:text-navy-900 transition-all duration-300 mt-2 shadow-lg shadow-navy-900/20 hover:shadow-lime-400/30 disabled:opacity-70 disabled:cursor-not-allowed">
                {isSubmitting ? 'Sending...' : 'Submit Message'}
              </button>
            </form>
          </div>
          
        </div>
      </div>

      {/* Thank You Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full relative shadow-2xl animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-navy-900 transition-colors"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-lime-400/20 rounded-full flex items-center justify-center text-lime-500 mb-6">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-2xl font-black text-navy-900 mb-2">Thank You!</h3>
              <p className="text-gray-600 mb-8">
                Your message has been sent successfully. We've also sent a confirmation to your email. Our team will get back to you shortly.
              </p>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full bg-lime-400 text-navy-900 font-bold py-3 rounded-lg hover:bg-lime-500 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
