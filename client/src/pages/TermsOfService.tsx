import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 sticky top-0 bg-slate-950/95 backdrop-blur-sm z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-8" />
          </div>
        </div>
      </header>

      <main className="py-20">
        <div className="container max-w-4xl">
          <div className="mb-12">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Legal
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-slate-400">
              Last Updated: November 6, 2024
            </p>
          </div>

          <div className="prose prose-invert prose-slate max-w-none">
            <div className="space-y-8 text-slate-300">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using the AbleOps website and services ("Services"), you accept and agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">2. Description of Services</h2>
                <p>
                  AbleOps provides AI leadership consulting services, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Fractional AI Officer services</li>
                  <li>AI strategy and implementation consulting</li>
                  <li>Leadership development and training</li>
                  <li>Business transformation guidance using the ABLE Leadership framework</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">3. User Responsibilities</h2>
                <p className="mb-4">When using our Services, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of any account credentials</li>
                  <li>Use the Services only for lawful purposes</li>
                  <li>Not interfere with or disrupt the Services</li>
                  <li>Not attempt to gain unauthorized access to any part of the Services</li>
                  <li>Respect intellectual property rights</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">4. Intellectual Property</h2>
                <p>
                  All content, features, and functionality of our Services, including but not limited to text, graphics, logos, images, and software, are owned by AbleOps, The AI CEO, or our licensors and are protected by copyright, trademark, and other intellectual property laws.
                </p>
                <p className="mt-4">
                  The ABLE Leadership framework and AI ABLE™ are proprietary methodologies. You may not reproduce, distribute, modify, or create derivative works without our express written permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">5. Service Agreements</h2>
                <p>
                  Specific services provided by AbleOps are subject to separate service agreements. These Terms supplement but do not replace any executed service agreements between you and AbleOps.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">6. Payment Terms</h2>
                <p className="mb-4">For paid services:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Fees are as specified in your service agreement</li>
                  <li>Payment is due according to the agreed schedule</li>
                  <li>Late payments may result in service suspension</li>
                  <li>Refund policies are outlined in individual service agreements</li>
                  <li>All fees are in USD unless otherwise specified</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">7. Cancellation and Termination</h2>
                <p>
                  Either party may terminate services according to the terms specified in the service agreement. We reserve the right to suspend or terminate your access to our Services if you violate these Terms or engage in conduct that we deem inappropriate or harmful.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">8. Confidentiality</h2>
                <p>
                  Both parties agree to maintain the confidentiality of any proprietary or confidential information shared during the course of our engagement. This obligation survives the termination of services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">9. Disclaimers</h2>
                <p className="mb-4">
                  Our Services are provided "as is" and "as available" without warranties of any kind, either express or implied, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Warranties of merchantability or fitness for a particular purpose</li>
                  <li>Warranties that the Services will be uninterrupted or error-free</li>
                  <li>Warranties regarding the accuracy or reliability of any information</li>
                </ul>
                <p className="mt-4">
                  While we strive to provide valuable guidance, we do not guarantee specific business results or outcomes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">10. Limitation of Liability</h2>
                <p>
                  To the fullest extent permitted by law, AbleOps and The AI CEO shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Your use or inability to use the Services</li>
                  <li>Any unauthorized access to or use of our servers</li>
                  <li>Any bugs, viruses, or similar harmful components</li>
                  <li>Any content obtained from the Services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">11. Indemnification</h2>
                <p>
                  You agree to indemnify, defend, and hold harmless AbleOps, The AI CEO, and our affiliates from any claims, liabilities, damages, losses, and expenses arising from your use of the Services or violation of these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">12. Third-Party Services</h2>
                <p>
                  Our Services may integrate with or link to third-party services (such as Calendly). We are not responsible for the content, privacy policies, or practices of any third-party services. Your use of third-party services is at your own risk.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">13. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions. Any disputes arising from these Terms or the Services shall be resolved through binding arbitration or in the courts located in the applicable jurisdiction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">14. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page and updating the "Last Updated" date. Your continued use of the Services after such modifications constitutes your acceptance of the updated Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">15. Severability</h2>
                <p>
                  If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary, and the remaining provisions shall remain in full force and effect.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">16. Contact Information</h2>
                <p className="mb-4">
                  If you have questions about these Terms, please contact us:
                </p>
                <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
                  <p className="mb-2"><strong className="text-white">AbleOps</strong></p>
                  <p className="mb-2">Powered by The AI CEO</p>
                  <p className="mb-2">Website: <a href="https://www.theaiceo.ai" className="text-cyan-400 hover:text-cyan-300">www.theaiceo.ai</a></p>
                  <p>Email: Contact through our website</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 mt-20">
        <div className="container">
          <div className="text-center text-slate-400">
            <p>© 2024 AbleOps. Powered by <a href="https://www.theaiceo.ai" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">The AI CEO</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
