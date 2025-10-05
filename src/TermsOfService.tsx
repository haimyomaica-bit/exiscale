import { ArrowLeft } from 'lucide-react';
import { Link } from './router';

function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-teal-200 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold">Terms of Service</h1>
          <p className="text-teal-200 mt-4">Last updated: January 2025</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              By accessing and using Exiscale's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">2. Service Description</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Exiscale provides Facebook advertising account management services, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Aged Facebook profiles and business managers</li>
              <li>Account replacement services</li>
              <li>Dedicated IP hosting</li>
              <li>24/7 customer support</li>
              <li>Risk mitigation resources</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">3. User Obligations</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Provide accurate and complete information during registration</li>
              <li>Maintain the security of your account credentials</li>
              <li>Comply with all applicable Facebook advertising policies</li>
              <li>Use services only for lawful purposes</li>
              <li>Not share or resell access to provided accounts</li>
              <li>Notify us immediately of any unauthorized use of your account</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">4. Payment Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              All services are billed monthly in advance. By subscribing to our services, you authorize us to charge your payment method on a recurring basis. Failure to pay may result in immediate suspension or termination of services.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Prices are subject to change with 30 days notice. Continued use of services after price changes constitutes acceptance of new rates.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">5. Account Replacement Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We offer lifetime replacement for disabled accounts at no additional cost, subject to the following conditions:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Replacement requests must be submitted within 24 hours of account disability</li>
              <li>Account must have been disabled through no fault of policy violations</li>
              <li>Customer must be in good standing with active subscription</li>
              <li>Replacement accounts will be provided within 24 hours of verified request</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Exiscale shall not be liable for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Any losses resulting from Facebook policy changes</li>
              <li>Ad spend or campaign performance</li>
              <li>Business interruptions or lost profits</li>
              <li>Indirect, incidental, or consequential damages</li>
              <li>Actions taken by Facebook or third parties</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our total liability shall not exceed the amount paid by you for services in the preceding month.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">7. Service Availability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              While we strive for 99.9% uptime, we do not guarantee uninterrupted access to our services. Scheduled maintenance will be announced in advance when possible. We are not liable for any downtime beyond our control.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">8. Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Either party may terminate this agreement with 30 days written notice. We reserve the right to immediately terminate services for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Violation of these terms</li>
              <li>Fraudulent or illegal activity</li>
              <li>Non-payment of fees</li>
              <li>Abusive behavior toward support staff</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              Upon termination, access to all services will be immediately revoked with no refund for partial months.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">9. Intellectual Property</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              All content, trademarks, and materials provided by Exiscale remain our exclusive property. You may not reproduce, distribute, or create derivative works without express written permission.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">10. Governing Law</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              These terms shall be governed by and construed in accordance with the laws of the United States. Any disputes shall be resolved through binding arbitration in accordance with the American Arbitration Association rules.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">11. Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to our website. Continued use of services after changes constitutes acceptance of modified terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">12. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For questions about these Terms of Service, please contact us through our 24/7 live chat support or email us at support@exiscale.com.
            </p>
          </section>
        </div>
      </div>

      <footer className="bg-gradient-to-br from-gray-900 via-teal-900 to-gray-900 text-white py-12 mt-12">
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
    </div>
  );
}

export default TermsOfService;
