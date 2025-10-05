import { Check, ShieldOff, Clock, Monitor, TrendingUp, Star, MessageCircle, Mail, Send, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from './router';

function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('');

  const testimonials = [
    {
      name: "Jack Prow",
      role: "Agency Owner",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600",
      quote: "Before I came across Exiscale I lived in a constant state of fear and anxiety while I ran ads. I was always afraid and on edge waiting for the infamous 'your Facebook account is restricted' email again. It really held me back from scaling hard! Since working with Exiscale, I haven't felt more free to run ads because I know that no matter what goes wrong, they provide me with a new account and business manager ready to run ads again in less than 24 hours. Running ads has never been an easier game!"
    },
    {
      name: "Sarah Johnson",
      role: "E-commerce Manager",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
      quote: "Exiscale transformed our advertising strategy. We went from constant account restrictions to seamless operations. The peace of mind is invaluable."
    },
    {
      name: "Mike Chen",
      role: "Marketing Director",
      image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=600",
      quote: "The 24-hour recovery guarantee is real. They've saved our campaigns multiple times and our ROI has never been better."
    },
    {
      name: "Emily Rodriguez",
      role: "Digital Strategist",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
      quote: "Professional, reliable, and effective. Exiscale is the partner every advertiser needs in today's challenging landscape."
    },
    {
      name: "David Kumar",
      role: "Growth Hacker",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=600",
      quote: "Their support team is exceptional. Available 24/7 and always ready to help. Best investment we've made for our ad operations."
    },
    {
      name: "Lisa Thompson",
      role: "Brand Manager",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=600",
      quote: "After years of struggling with Facebook restrictions, Exiscale gave us the solution we desperately needed. Game changer!"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const openModal = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPackage('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 border border-white/20 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10 h-full flex items-center">
          <div className="grid md:grid-cols-2 gap-12 items-center w-full">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-white/10 rounded-lg overflow-hidden">
                  <img src="/image.png" alt="Logo" className="w-20 h-20 object-cover" />
                </div>
                <div>
                  <div className="text-4xl font-bold">EXISCALE</div>
                  <div className="text-sm text-teal-200">Ultimate Account Systems</div>
                </div>
              </div>

              <span className="text-orange-400 text-sm font-medium">✶</span>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Banned on Facebook?<br />
                Get Advertising Now!
              </h1>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-teal-600 rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-lg">24/7 Live Chat Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-teal-600 rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-lg">Lifetime Replacement Guaranteed</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-teal-600 rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-lg">Hassle-Free Service</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-teal-600 rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-lg">Ready to Advertise from Day One</span>
                </div>
              </div>

              <button
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                Click Here To Get Set Up Today! 👉
              </button>

              <div className="flex items-center gap-2 mt-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                ))}
                <span className="ml-2 text-sm">4.6/5 star reviews</span>
              </div>

              <div className="mt-12 border-2 border-orange-500 rounded-xl p-6 inline-block">
                <div className="text-4xl font-bold">$100M+</div>
                <div className="text-teal-200">Ad Spend Via Our Accounts</div>
              </div>
            </div>

            <div className="relative max-w-lg mx-auto">
              <div className="absolute inset-0 bg-orange-500/30 rounded-full blur-3xl"></div>
              <div className="relative bg-teal-900/50 backdrop-blur-sm rounded-full p-5 border-4 border-orange-500">
                <img
                  src="https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Support representative"
                  className="rounded-full w-full h-full object-cover"
                />
              </div>
              <svg className="absolute -top-12 -left-12 w-48 h-48 text-orange-500" viewBox="0 0 200 200" fill="none">
                <path d="M 50 100 Q 80 50 150 80" stroke="currentColor" strokeWidth="3" fill="none" />
                <path d="M 150 80 L 140 70 M 150 80 L 145 90" stroke="currentColor" strokeWidth="3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-4">Trusted by top affiliates, offer owners and established brands.</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advertisers from the <span className="text-orange-500 relative inline-block">
                best.
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                  <path d="M 5 8 Q 100 2 195 8" stroke="#f97316" strokeWidth="3" fill="none" />
                </svg>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 items-center justify-items-center mb-20">
            <div className="text-3xl font-bold text-blue-600">CLICK<span className="font-normal">BANK</span></div>
            <div className="text-3xl font-bold text-blue-600">facebook</div>
            <div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-green-400 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">XI</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-green-600 rounded-lg"></div>
              <span className="text-2xl font-bold">shopify</span>
            </div>
            <div className="text-2xl font-bold text-orange-600">maxweb</div>
          </div>

          <div className="text-center mb-12">
            <p className="text-gray-600 mb-4">Results Speak for Themselves</p>
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Don't take our <span className="text-orange-500 relative inline-block">
                word
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                  <path d="M 5 8 Q 100 2 195 8" stroke="#f97316" strokeWidth="3" fill="none" />
                </svg>
              </span> for it.
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Whether you're facing an account ban, disabled ad account or restricted business manager, we can get you back advertising <span className="font-bold text-gray-900">within 24 hours</span> guaranteed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">10+</div>
              <p className="text-gray-600">Years Aged Accounts</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center">
              <p className="text-sm text-gray-600 mb-2">Tested Formula</p>
              <div className="text-5xl font-bold text-gray-900 mb-2">$100M+</div>
              <p className="text-gray-600">adspend via our accounts</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center">
              <div className="text-5xl font-bold text-gray-900 mb-2">100%</div>
              <p className="text-gray-600">US registered IPs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the content continues exactly as before... */}
      {/* Pricing Section */}
      <section id="pricing" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Intermediate Package */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-orange-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Intermediate Package</h3>
                <div className="bg-gray-100 rounded-full p-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">$199</span>
                <div className="inline-block ml-3 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  ✓ 1 x Ad Account
                </div>
              </div>

              <p className="text-gray-700 font-medium mb-2">Billed monthly - No Setup Costs</p>
              <p className="text-gray-500 text-sm mb-6">and 0% of Ad Spend</p>

              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">1 x US Profile</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">1 x Business Managers</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Account aged 10+ Years</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-orange-500 font-medium">Lifetime Replacement at No Additional Cost</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Risk mitigation PDF created by 8 figure marketers</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">1 x FREE Trusted FB Pages <span className="text-gray-500">(Normally Valued at $50)</span></span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">US Domestic Dedicated IP hosted on a Private Server</span>
                </div>
              </div>

              <button
                onClick={() => openModal('Intermediate Package - $199')}
                className="w-full mt-6 bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105"
              >
                Get Started
              </button>
            </div>

            {/* Verified Package */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-orange-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Verified Package</h3>
                <div className="bg-gray-100 rounded-full p-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">$499</span>
                <div className="inline-block ml-3 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  ✓ 10 x Ad Accounts
                </div>
              </div>

              <p className="text-gray-700 font-medium mb-2">Billed monthly - No Setup Costs</p>
              <p className="text-gray-500 text-sm mb-6">and 0% of Ad Spend</p>

              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">1 x US Profile</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">1 x Verified Business Manager</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Account aged 10+ Years</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-orange-500 font-medium">Lifetime Replacement at No Additional Cost</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Stronger Business Manager</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Risk mitigation PDF created by 8 figure marketers</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">5 x FREE Trusted FB Pages <span className="text-gray-500">(Normally Valued at $200)</span></span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">US Domestic Dedicated IP hosted on a Private Server</span>
                </div>
              </div>

              <button
                onClick={() => openModal('Verified Package - $499')}
                className="w-full mt-6 bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105"
              >
                Get Started
              </button>
            </div>

            {/* Expert Package */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-orange-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">Expert Package</h3>
                <div className="bg-gray-100 rounded-full p-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">$299</span>
                <div className="inline-block ml-3 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  ✓ 5 x Ad Accounts
                </div>
              </div>

              <p className="text-gray-700 font-medium mb-2">Billed monthly - No Setup Costs</p>
              <p className="text-gray-500 text-sm mb-6">and 0% of Ad Spend</p>

              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">1 x US Profile</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">2 x Business Managers</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Account aged 10+ Years</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-orange-500 font-medium">Lifetime Replacement at No Additional Cost</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Risk mitigation PDF created by 8 figure marketers</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">3 x FREE Trusted FB Pages <span className="text-gray-500">(Normally Valued at $100)</span></span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">US Domestic Dedicated IP hosted on a Private Server</span>
                </div>
              </div>

              <button
                onClick={() => openModal('Expert Package - $299')}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold mb-4">
                  {selectedPackage}
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Complete Your Order
                </h2>
                <p className="text-gray-600 text-lg">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Additional Information
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us more about your needs..."
                  ></textarea>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="mt-1 w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    I agree to the{' '}
                    <Link to="/terms" className="text-orange-500 hover:text-orange-600 font-semibold">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-orange-500 hover:text-orange-600 font-semibold">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-4 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
                  >
                    Submit Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Video Section */}
      <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 border border-white/20 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Scale your business to the <span className="text-orange-400 relative inline-block">
                next
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                  <path d="M 5 8 Q 100 2 195 8" stroke="#fb923c" strokeWidth="3" fill="none" />
                </svg>
              </span> level.
            </h2>
            <p className="text-teal-100 text-lg">With our tailored packages, you can finally overcome Facebook restrictions and thrive in your industry.</p>
          </div>

          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-300" />
              <span>Quick and Simple Setup</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-300" />
              <span>24/7 Live Customer Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-teal-300" />
              <span>Global Access</span>
            </div>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 shadow-2xl">
              <div className="relative bg-black rounded-xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
                <img
                  src="https://images.pexels.com/photos/5256816/pexels-photo-5256816.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Video preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="bg-orange-500 hover:bg-orange-600 rounded-full p-6 transform hover:scale-110 transition-all shadow-2xl">
                    <svg className="w-12 h-12 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
                <div className="absolute bottom-6 left-6 bg-black/80 px-4 py-2 rounded-lg">
                  <p className="text-white font-semibold">Now there's <span className="text-orange-400">some</span> good news.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-orange-500 font-semibold mb-4">Unlock Your Advertising Potential</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Seamless Facebook Advertising</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Unleash the power of our ultimate Facebook advertising set up: robust, relentless, and ready to propel your business from survival to triumph. Experience unstoppable growth and success with our tailored packages and innovative offerings.
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <div className="bg-orange-100 rounded-xl p-4 inline-block mb-4">
                    <ShieldOff className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Facebook Defense</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our system shields you from Facebook's unpredictability, ensuring your ad campaigns run smoothly. We're more than a service; we're your partner in advertising continuity.
                  </p>
                </div>

                <div>
                  <div className="bg-orange-100 rounded-xl p-4 inline-block mb-4">
                    <Clock className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">24-Hour Recovery</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Time is money in advertising. Our rapid recovery processes minimize downtime, quickly reinstating your advertising capabilities so you can focus on what really matters—your campaigns.
                  </p>
                </div>

                <div>
                  <div className="bg-orange-100 rounded-xl p-4 inline-block mb-4">
                    <Monitor className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Global Access, Local Credibility</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Operate your ads globally with the assurance of residential US IP addresses. Enjoy operational flexibility and enhanced credibility, no matter your location.
                  </p>
                </div>

                <div>
                  <div className="bg-orange-100 rounded-xl p-4 inline-block mb-4">
                    <TrendingUp className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Scalability</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our system eliminates the fear of bans, allowing you to focus on scaling your business for steady growth. Embrace the freedom to expand without platform constraints.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <svg className="absolute -top-8 -right-8 w-32 h-32 text-orange-500" viewBox="0 0 200 200" fill="none">
                <path d="M 50 100 Q 100 50 150 100 Q 100 150 50 100" stroke="currentColor" strokeWidth="3" fill="none" />
                <path d="M 150 100 L 160 90 M 150 100 L 160 110" stroke="currentColor" strokeWidth="3" />
              </svg>

              <div className="bg-gray-50 rounded-2xl p-8 relative z-10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-4">
                    Tap into Facebook's massive 2+ billion user base—ensure your ads never miss their mark.
                  </h3>
                </div>

                <div className="relative bg-white rounded-xl p-8 shadow-lg">
                  <div className="text-center">
                    <div className="inline-block bg-orange-500 p-6 rounded-2xl mb-6 shadow-xl">
                      <svg className="w-24 h-24 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </div>
                    <div className="bg-red-50 rounded-full p-4 inline-block mb-4">
                      <div className="bg-red-500 rounded-full p-3">
                        <ShieldOff className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <p className="text-gray-700 font-medium">Focus Restricted From Advertising</p>
                    <p className="text-sm text-gray-500 mt-2">You can no longer run ads on Facebook</p>
                  </div>
                </div>

                <img
                  src="https://images.pexels.com/photos/196655/pexels-photo-196655.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Device mockup"
                  className="mt-6 rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
              />
            </div>

            <div className="relative">
              <div className="bg-teal-700 text-white text-6xl font-serif mb-6 inline-block p-4 rounded-2xl">
                "
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                {testimonials[currentTestimonial].quote}
              </p>

              <div className="mb-6">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {testimonials[currentTestimonial].name}
                </h3>
                <p className="text-gray-600">{testimonials[currentTestimonial].role}</p>
              </div>

              <div className="flex items-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 fill-orange-400 text-orange-400" />
                ))}
              </div>

              <div className="flex items-center gap-2 mb-8">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-gray-700 font-medium">Verified Review</span>
              </div>

              <div className="flex items-center gap-4">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-16 h-16 rounded-full overflow-hidden border-4 transition-all ${
                      index === currentTestimonial ? 'border-orange-500 scale-110' : 'border-gray-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all transform hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all transform hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold text-lg mb-4 tracking-wide uppercase">Global reach, Local Touch</p>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Worldwide <span className="text-orange-500 relative inline-block">
                Network
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none">
                  <path d="M 5 8 Q 100 2 195 8" stroke="#f97316" strokeWidth="3" fill="none" />
                </svg>
              </span>, Round The Clock Assistance.
            </h2>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
              From the United States to New Zealand, Our 24/7 Live Customer Support spans the globe.
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-12 border border-gray-100">
            <div className="absolute -top-6 -right-6 bg-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-lg transform rotate-12">
              9 Countries
            </div>

            <img
              src="https://images.pexels.com/photos/335393/pexels-photo-335393.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="World map"
              className="w-full h-auto opacity-20 absolute inset-0 object-cover rounded-3xl"
            />

            <div className="relative">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇺🇸</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">UNITED STATES</h3>
                      <p className="text-sm text-gray-600">North America</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇨🇦</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">CANADA</h3>
                      <p className="text-sm text-gray-600">North America</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-red-600 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇬🇧</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">UNITED KINGDOM</h3>
                      <p className="text-sm text-gray-600">Europe</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-orange-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇮🇪</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">IRELAND</h3>
                      <p className="text-sm text-gray-600">Europe</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-red-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇹🇭</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">THAILAND</h3>
                      <p className="text-sm text-gray-600">Southeast Asia</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-white flex items-center justify-center shadow-lg">
                      <span className="text-red-600 font-bold text-xl">🇸🇬</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">SINGAPORE</h3>
                      <p className="text-sm text-gray-600">Southeast Asia</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-yellow-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇵🇭</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">PHILIPPINES</h3>
                      <p className="text-sm text-gray-600">Southeast Asia</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-red-600 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇦🇺</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">AUSTRALIA</h3>
                      <p className="text-sm text-gray-600">Oceania</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 transform hover:scale-105 transition-all">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-red-600 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-xl">🇳🇿</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">NEW ZEALAND</h3>
                      <p className="text-sm text-gray-600">Oceania</p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
                </div>
              </div>

              <div className="mt-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-white text-center shadow-xl">
                <div className="flex items-center justify-center gap-8 flex-wrap">
                  <div>
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <p className="text-orange-100">Support Available</p>
                  </div>
                  <div className="h-12 w-px bg-white/30"></div>
                  <div>
                    <div className="text-4xl font-bold mb-2">9+</div>
                    <p className="text-orange-100">Countries Covered</p>
                  </div>
                  <div className="h-12 w-px bg-white/30"></div>
                  <div>
                    <div className="text-4xl font-bold mb-2">100%</div>
                    <p className="text-orange-100">Global Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 text-teal-900 text-4xl font-bold p-8 rounded-full w-32 h-32 flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="text-2xl">30</div>
                  <div className="text-xs -mt-1">DAY</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-teal-700 to-teal-900 text-white px-6 py-2 rounded-full font-bold text-sm mt-4 shadow-lg">
              MONEY BACK GUARANTEE
            </div>
          </div>

          <p className="text-gray-600 text-xl mb-4">Still Got A Question?</p>

          <h2 className="text-5xl font-bold text-gray-900 mb-12">
            Contact us to speak to one<br />of our experts!
          </h2>

          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl px-12 py-5 rounded-lg mb-8 transform hover:scale-105 transition-all shadow-xl">
            Speak to Live chat. 👉
          </button>

          <p className="text-gray-500 mb-8">You can also contact us 24/7 on</p>

          <div className="flex items-center justify-center gap-6">
            <button className="bg-gray-100 hover:bg-gray-200 p-4 rounded-full transition-all transform hover:scale-110">
              <MessageCircle className="w-8 h-8 text-gray-700" />
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 p-4 rounded-full transition-all transform hover:scale-110">
              <Mail className="w-8 h-8 text-gray-700" />
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 p-4 rounded-full transition-all transform hover:scale-110">
              <Send className="w-8 h-8 text-gray-700" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-teal-900 to-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-white/10 rounded-lg overflow-hidden">
                <img src="/image.png" alt="Logo" className="w-12 h-12 object-cover" />
              </div>
              <div>
                <div className="text-2xl font-bold">EXISCALE</div>
                <div className="text-xs text-teal-200">Ultimate Account Systems</div>
              </div>
            </div>

            <div className="text-center md:text-left">
              <p className="text-gray-300">Copyright by 2025 @ Exiscale LLC</p>
            </div>

            <div className="flex items-center gap-6">
              <Link to="/terms" className="text-gray-300 hover:text-white transition-colors">Terms Of Service</Link>
              <Link to="/refund" className="text-gray-300 hover:text-white transition-colors">Refund Policy</Link>
              <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full p-4 shadow-2xl transform hover:scale-110 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default HomePage;
