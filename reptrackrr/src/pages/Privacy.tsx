import AnimatedSection from "../components/AnimatedSection";

export default function Privacy() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <span className="section-label mb-4">Legal</span>
          <h1 className="text-4xl font-black text-white mt-4 mb-2">Privacy Policy</h1>
          <p className="text-slate-500 text-sm">Last updated: January 2025</p>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="prose prose-invert prose-sm max-w-none">
          <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
            {[
              {
                title: "1. Information We Collect",
                body: `We collect information you provide directly to us when you create an account, such as your email address and password. We also collect workout data you enter into the app, including workout names, sets, reps, weights, and dates. When you purchase a Premium subscription, payment information is processed directly by Stripe; we do not store your full payment card details.`,
              },
              {
                title: "2. How We Use Your Information",
                body: `We use the information we collect to: provide, maintain, and improve the RepTrackrr app; process transactions and send related information; send technical notices, updates, and support messages; respond to your comments and questions; and monitor usage to improve our services.`,
              },
              {
                title: "3. Information Sharing",
                body: `We do not sell, trade, or otherwise transfer your personal information to outside parties except as described in this policy. We may share data with third-party service providers (Stripe for payment processing, cloud storage providers for data hosting) who assist us in operating our app, subject to their own privacy policies.`,
              },
              {
                title: "4. Data Storage & Security",
                body: `Your data is stored on secure servers hosted on DigitalOcean. We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is 100% secure.`,
              },
              {
                title: "5. Advertising",
                body: `Free users of RepTrackrr may see advertisements served through third-party ad networks (including Google Mobile Ads). These networks may collect device identifiers and usage data. Premium members receive an ad-free experience. You can opt out of personalized ads through your device settings.`,
              },
              {
                title: "6. Your Rights",
                body: `You may access, correct, or delete your personal information at any time through the app's account settings or by contacting us at support@reptrackrr.com. You may cancel your Premium subscription at any time through the Stripe Customer Portal.`,
              },
              {
                title: "7. Children's Privacy",
                body: `RepTrackrr is not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13.`,
              },
              {
                title: "8. Changes to This Policy",
                body: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the date at the top.`,
              },
              {
                title: "9. Contact Us",
                body: `If you have questions about this Privacy Policy, please contact us at: support@reptrackrr.com`,
              },
            ].map((section) => (
              <div key={section.title} className="card p-6">
                <h2 className="text-white font-bold text-base mb-3">{section.title}</h2>
                <p className="text-slate-400">{section.body}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
