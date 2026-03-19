import AnimatedSection from "../components/AnimatedSection";

export default function Terms() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="mb-12">
          <span className="section-label mb-4">Legal</span>
          <h1 className="text-4xl font-black text-white mt-4 mb-2">Terms of Service</h1>
          <p className="text-slate-500 text-sm">Last updated: January 2025</p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="space-y-6 text-slate-300 text-sm leading-relaxed">
            {[
              {
                title: "1. Acceptance of Terms",
                body: `By downloading, installing, or using RepTrackrr (the "App"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not use the App.`,
              },
              {
                title: "2. User Accounts",
                body: `You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information when creating an account. You must be at least 13 years of age to use RepTrackrr.`,
              },
              {
                title: "3. Premium Membership",
                body: `RepTrackrr offers a Premium membership subscription ("Premium") for a monthly fee. By subscribing to Premium, you authorize us to charge your payment method on a recurring monthly basis. Premium memberships automatically renew unless cancelled. You may cancel your subscription at any time through the Stripe Customer Portal, and you will retain access to Premium features until the end of your current billing period.`,
              },
              {
                title: "4. Free Tier Limitations",
                body: `Free accounts are subject to usage limits, including a maximum of one (1) workout per day and display of advertisements. These limits may change at our discretion with notice to users.`,
              },
              {
                title: "5. Refund Policy",
                body: `All purchases are final. We do not offer refunds for partial periods, unused features, or cancelled subscriptions. If you experience a billing error, please contact support@reptrackrr.com within 30 days of the charge.`,
              },
              {
                title: "6. Acceptable Use",
                body: `You agree not to: use the App for any unlawful purpose; attempt to gain unauthorized access to any portion of the App; interfere with or disrupt the App's servers or networks; create multiple accounts to circumvent usage limits; or reverse engineer, decompile, or attempt to extract source code from the App.`,
              },
              {
                title: "7. User Content",
                body: `You retain ownership of workout data and other content you create in the App. By using the App, you grant us a limited license to store, process, and display your content solely to provide the service to you.`,
              },
              {
                title: "8. Disclaimer of Warranties",
                body: `RepTrackrr is provided "as is" and "as available" without warranties of any kind. We do not warrant that the App will be uninterrupted, error-free, or free of viruses. Workout plans and AI-generated content are for informational purposes only and not medical advice. Always consult a healthcare provider before starting a new exercise program.`,
              },
              {
                title: "9. Limitation of Liability",
                body: `To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the App.`,
              },
              {
                title: "10. Changes to Terms",
                body: `We reserve the right to modify these Terms at any time. Continued use of the App after changes constitutes acceptance of the new Terms. We will provide notice of material changes via email or in-app notification.`,
              },
              {
                title: "11. Contact",
                body: `For questions about these Terms, contact us at support@reptrackrr.com`,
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
