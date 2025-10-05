import { ArrowLeft } from 'lucide-react';
import { Link } from './router';

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-teal-200 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold">Privacy Policy</h1>
          <p className="text-teal-200 mt-4">Last updated: January 2025</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-teal-50 border-l-4 border-teal-700 p-6 mb-8 rounded-r-lg">
          <h3 className="text-xl font-bold text-teal-900 mb-2">Your Privacy Matters</h3>
          <p className="text-teal-800">
            Exiscale is committed to protecting your privacy and personal information. This policy outlines how we collect, use, and safeguard your data.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>

            <h3 className="text-2xl font-semibold text-gray-800 mb-3 mt-6">Personal Information</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              We collect information you provide directly to us:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Name and contact information (email, phone number)</li>
              <li>Company name and business details</li>
              <li>Billing and payment information</li>
              <li>Account credentials and login information</li>
              <li>Communication preferences</li>
              <li>Support ticket content and correspondence</li>
            </ul>

            <h3 className="text-2xl font-semibold text-gray-800 mb-3 mt-6">Automatically Collected Information</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>IP addresses and device information</li>
              <li>Browser type and operating system</li>
              <li>Usage data and service interactions</li>
              <li>Cookies and similar tracking technologies</li>
              <li>Access times and referring website addresses</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use collected information for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Providing and maintaining our services</li>
              <li>Processing transactions and billing</li>
              <li>Sending service updates and notifications</li>
              <li>Responding to support requests</li>
              <li>Improving our services and user experience</li>
              <li>Detecting and preventing fraud or abuse</li>
              <li>Complying with legal obligations</li>
              <li>Sending marketing communications (with consent)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">3. Information Sharing and Disclosure</h2>

            <h3 className="text-2xl font-semibold text-gray-800 mb-3 mt-6">We Share Information With:</h3>

            <div className="mb-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Service Providers</h4>
              <p className="text-gray-700 leading-relaxed">
                Third-party vendors who perform services on our behalf (payment processing, hosting, analytics). These providers are bound by confidentiality agreements.
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Legal Requirements</h4>
              <p className="text-gray-700 leading-relaxed">
                When required by law, court order, or government request, or to protect our rights and safety.
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Business Transfers</h4>
              <p className="text-gray-700 leading-relaxed">
                In connection with a merger, acquisition, or sale of assets, your information may be transferred to the acquiring entity.
              </p>
            </div>

            <h3 className="text-2xl font-semibold text-gray-800 mb-3 mt-6">We Never:</h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Sell your personal information to third parties</li>
              <li>Share your data with advertisers without consent</li>
              <li>Disclose sensitive information publicly</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">4. Data Security</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We implement robust security measures to protect your information:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Restricted access to personal information</li>
              <li>Secure data centers with physical security</li>
              <li>Employee training on data protection</li>
              <li>Multi-factor authentication for account access</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              While we strive to protect your data, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">5. Data Retention</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We retain your information for as long as:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Your account is active</li>
              <li>Needed to provide services</li>
              <li>Required by law or regulation</li>
              <li>Necessary for legitimate business purposes</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              After account termination, we may retain certain information for up to 7 years for legal, tax, and accounting purposes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">6. Your Rights and Choices</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li><strong>Access:</strong> Request copies of your personal information</li>
              <li><strong>Correction:</strong> Update or correct inaccurate data</li>
              <li><strong>Deletion:</strong> Request deletion of your data (subject to legal retention requirements)</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
              <li><strong>Portability:</strong> Receive your data in a structured format</li>
              <li><strong>Object:</strong> Object to certain processing of your information</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              To exercise these rights, contact us at privacy@exiscale.com. We will respond within 30 days.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">7. Cookies and Tracking</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use cookies and similar technologies to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Remember your preferences and settings</li>
              <li>Analyze site traffic and usage patterns</li>
              <li>Provide personalized content</li>
              <li>Improve site functionality</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              You can control cookies through your browser settings. Note that disabling cookies may affect site functionality.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">8. Third-Party Links</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our services may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">9. Children's Privacy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our services are not intended for individuals under 18 years of age. We do not knowingly collect information from children. If we discover we have collected data from a child, we will delete it immediately.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">10. International Data Transfers</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your data in compliance with applicable laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">11. California Privacy Rights</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              California residents have additional rights under the CCPA:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Right to know what personal information is collected</li>
              <li>Right to know if personal information is sold or disclosed</li>
              <li>Right to say no to the sale of personal information</li>
              <li>Right to access personal information</li>
              <li>Right to equal service and price</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              We do not sell personal information. To exercise your CCPA rights, contact privacy@exiscale.com.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">12. GDPR Compliance</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For European Union residents, we comply with GDPR requirements:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Lawful basis for processing (consent, contract, legitimate interest)</li>
              <li>Right to data portability</li>
              <li>Right to be forgotten</li>
              <li>Right to restrict processing</li>
              <li>Right to lodge a complaint with supervisory authority</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">13. Changes to This Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of material changes via email or prominent notice on our website. Continued use after changes constitutes acceptance.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">14. Contact Us</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For privacy-related questions or concerns:
            </p>
            <ul className="list-none text-gray-700 space-y-2 mb-4">
              <li><strong>Email:</strong> privacy@exiscale.com</li>
              <li><strong>Address:</strong> Exiscale LLC, [Address]</li>
              <li><strong>Live Chat:</strong> Available 24/7</li>
            </ul>
          </section>

          <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mt-8">
            <h3 className="text-xl font-bold text-orange-900 mb-2">Data Protection Officer</h3>
            <p className="text-orange-800">
              For EU residents, you may contact our Data Protection Officer at dpo@exiscale.com for any data privacy concerns.
            </p>
          </div>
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

export default PrivacyPolicy;
