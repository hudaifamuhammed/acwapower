import React from 'react';
import PageHeader from '../components/PageHeader';
import { MapPin, Phone, Mail } from 'lucide-react';
import aboutImg from '../assets/about_corporate.png';

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Contact Us"
        subtitle="Get in touch with ACWA Power for inquiries, partnerships, and more."
        tag="Get In Touch"
        bgImage={aboutImg}
      />
      
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-black text-navy-900 mb-6">Our Headquarters</h2>
            <p className="text-gray-600 mb-10">We are a global company with operations across the world. Reach out to our main headquarters below.</p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-lime-400 flex items-center justify-center text-navy-900 rounded-sm flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 text-lg mb-1">Address</h3>
                  <p className="text-gray-600">
                    ACWA Power, Kingdom Tower<br />
                    P.O. Box 30582<br />
                    Riyadh, Saudi Arabia 11564
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-lime-400 flex items-center justify-center text-navy-900 rounded-sm flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 text-lg mb-1">Phone</h3>
                  <p className="text-gray-600">043709400</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-lime-400 flex items-center justify-center text-navy-900 rounded-sm flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 text-lg mb-1">Email</h3>
                  <p className="text-gray-600">info@acwapower.me</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-8 md:p-10 border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-navy-900 mb-6">Send us a Message</h3>
            
            {/* Note: Action points to formspree for demonstration, user will need to configure it */}
            <form action={`https://formsubmit.co/info@acwapower.me`} method="POST" className="space-y-4">
              {/* Disable Captcha for smoother UX if needed, or leave default */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New Contact Form Submission!" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-navy-900 mb-1">First Name</label>
                  <input type="text" name="name" required className="w-full px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-lime-400 transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-navy-900 mb-1">Last Name</label>
                  <input type="text" name="lastname" className="w-full px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-lime-400 transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">Email Address</label>
                <input type="email" name="email" required className="w-full px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-lime-400 transition-colors" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">Subject</label>
                <input type="text" name="subject" required className="w-full px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-lime-400 transition-colors" placeholder="How can we help?" />
              </div>

              <div>
                <label className="block text-sm font-bold text-navy-900 mb-1">Message</label>
                <textarea name="message" required rows="5" className="w-full px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-lime-400 transition-colors resize-none" placeholder="Your message here..."></textarea>
              </div>

              <button type="submit" className="w-full bg-lime-400 text-navy-900 font-black tracking-wide uppercase py-4 hover:bg-lime-500 transition-colors mt-2">
                Send Message
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
