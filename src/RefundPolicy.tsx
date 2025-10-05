import { ArrowLeft } from 'lucide-react';
import { Link } from './router';

function RefundPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-teal-200 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold">Refund Policy</h1>
          <p className="text-teal-200 mt-4">Last updated: January 2025</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 mb-8 rounded-r-lg">
          <h3 className="text-xl font-bold text-orange-900 mb-2">30-Day Money Back Guarantee</h3>
          <p className="text-orange-800">
            We stand behind our services with a 30-day money back guarantee. If you're not completely satisfied, we'll refund your purchase.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Refund Eligibility</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You are eligible for a full refund within 30 days of your initial purchase if:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>This is your first subscription with Exiscale</li>
              <li>You have contacted our support team to resolve any issues</li>
              <li>The refund request is submitted within 30 days of purchase</li>
              <li>You have not violated our Terms of Service</li>
              <li>You have not engaged in fraudulent or abusive behavior</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">2. Non-Refundable Items</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The following are not eligible for refunds:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Subscription renewals after the first 30 days</li>
              <li>Services used beyond 30 days from initial purchase</li>
              <li>One-time setup fees (if applicable)</li>
              <li>Third-party costs incurred (ad spend, payment processing fees)</li>
              <li>Accounts terminated for Terms of Service violations</li>
              <li>Additional services purchased separately from main subscription</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">3. Refund Process</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              To request a refund:
            </p>
            <ol className="list-decimal pl-6 text-gray-700 space-y-3 mb-4">
              <li>Contact our support team via live chat or email at refunds@exiscale.com</li>
              <li>Provide your account details and reason for refund request</li>
              <li>Allow our team to attempt to resolve any issues (required step)</li>
              <li>If resolution is not possible, submit formal refund request</li>
              <li>Our team will review and process within 5-7 business days</li>
            </ol>
            <p className="text-gray-700 leading-relaxed mb-4">
              Approved refunds will be issued to the original payment method within 7-10 business days.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">4. Partial Refunds</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              In certain circumstances, partial refunds may be granted:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Service downtime exceeding 48 hours (prorated for downtime period)</li>
              <li>Failure to deliver replacement accounts within guaranteed timeframe</li>
              <li>Significant service degradation affecting account performance</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              Partial refunds are calculated on a prorated basis for the affected service period only.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">5. Cancellation Policy</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You may cancel your subscription at any time:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Cancellations take effect at the end of the current billing period</li>
              <li>No refunds are provided for unused time in the current billing period</li>
              <li>You retain access to services until the end of the paid period</li>
              <li>Canceled accounts cannot be reactivated with previous terms</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">6. Dispute Resolution</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If your refund request is denied and you wish to dispute the decision:
            </p>
            <ol className="list-decimal pl-6 text-gray-700 space-y-3 mb-4">
              <li>Request a review by a senior support manager</li>
              <li>Provide additional documentation supporting your claim</li>
              <li>Allow 3-5 business days for management review</li>
              <li>Final decisions will be communicated in writing</li>
            </ol>
            <p className="text-gray-700 leading-relaxed mb-4">
              Management decisions on refund disputes are final and binding.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">7. Chargebacks</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Please contact us before initiating a chargeback with your bank. Chargebacks may result in:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Immediate termination of all services</li>
              <li>Permanent ban from future Exiscale services</li>
              <li>Additional fees to cover chargeback costs</li>
              <li>Legal action to recover losses</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              We are committed to resolving all disputes fairly and promptly through direct communication.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">8. Service Credits</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              In lieu of refunds, we may offer service credits for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
              <li>Extended service interruptions</li>
              <li>Failure to meet service level agreements</li>
              <li>Customer retention offers</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              Service credits are applied to future billing periods and cannot be redeemed for cash.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">9. Policy Changes</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Exiscale reserves the right to modify this refund policy at any time. Changes become effective immediately upon posting. The refund policy in effect at the time of purchase governs that transaction.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For refund requests or questions about this policy:
            </p>
            <ul className="list-none text-gray-700 space-y-2 mb-4">
              <li><strong>Email:</strong> refunds@exiscale.com</li>
              <li><strong>Live Chat:</strong> Available 24/7 on our website</li>
              <li><strong>Response Time:</strong> Within 24 hours</li>
            </ul>
          </section>

          <div className="bg-teal-50 border-l-4 border-teal-700 p-6 rounded-r-lg mt-8">
            <h3 className="text-xl font-bold text-teal-900 mb-2">Our Commitment</h3>
            <p className="text-teal-800">
              At Exiscale, customer satisfaction is our priority. While we're confident in our services, we understand that every business has unique needs. If we're not the right fit for you, we'll make the refund process as smooth as possible.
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

export default RefundPolicy;
