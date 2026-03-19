export default function Privacy() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="section-label mb-4">Legal</span>
          <h1 className="text-4xl font-black text-white mt-6 mb-4">Privacy Policy</h1>
          <p className="text-slate-500 text-sm">Last updated: January 2025</p>
        </div>

        <div className="prose prose-invert prose-orange max-w-none space-y-8">
          {[
            {
              title: "1. Information We Collect",
              content: `We collect information you provide directly to us when you create an account, use RepTrackrr, or contact support. This includes:

• Account information (email address, username)
• Workout data you log (exercises, sets, reps, weights, notes)
• Payment information (processed securely by Stripe — we never store card numbers)
• Device information (device type, operating system, app version)
• Usage data (features used, session length, crash reports)`,
            },
            {
              title: "2. How We Use Your Information",
              content: `We use the information we collect to:

• Provide, maintain, and improve RepTrackrr
• Process transactions and send related information (receipts, billing updates)
• Send technical notices, updates, and support messages
• Respond to your comments and questions
• Monitor and analyze trends and usage to improve the app
• Detect and prevent fraudulent or abusive activity`,
            },
            {
              title: "3. Data Storage & Security",
              content: `Your workout data is stored securely on servers hosted by DigitalOcean. We implement industry-standard security measures including encryption in transit (HTTPS/TLS) and at rest. Payment processing is handled entirely by Stripe, a PCI-DSS Level 1 certified processor — we never store your full card details.

We retain your data for as long as your account is active. You may request deletion of your account and data at any time by contacting support@reptrackrr.com.`,
            },
            {
              title: "4. Third-Party Services",
              content: `RepTrackrr uses the following third-party services:

• **Stripe** — Payment processing. Their privacy policy: stripe.com/privacy
• **RevenueCat** — In-app subscription management (mobile)
• **DigitalOcean** — Cloud hosting infrastructure
• **Google AdMob** — Advertising on the free tier (no ads on Premium)

We do not sell your personal data to third parties.`,
            },
            {
              title: "5. Advertising",
              content: `Free users of RepTrackrr may see ads served by Google AdMob. These ads may use device identifiers and general usage patterns to serve relevant advertisements. Premium subscribers are completely ad-free.

You can opt out of personalized ads through your device settings (iOS: Settings > Privacy > Advertising; Android: Settings > Google > Ads).`,
            },
            {
              title: "6. Your Rights",
              content: `You have the right to:

• Access the personal data we hold about you
• Correct inaccurate data
• Request deletion of your account and data
• Export your workout data
• Opt out of marketing communications

To exercise any of these rights, contact support@reptrackrr.com.`,
            },
            {
              title: "7. Children's Privacy",
              content: `RepTrackrr is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.`,
            },
            {
              title: "8. Changes to This Policy",
              content: `We may update this Privacy Policy from time to time. We'll notify you of significant changes via email or in-app notification. Continued use of RepTrackrr after changes constitutes acceptance of the new policy.`,
            },
            {
              title: "9. Contact Us",
              content: `If you have questions about this Privacy Policy or your data, please contact us at:

📧 support@reptrackrr.com`,
            },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-white mb-3">{section.title}</h2>
              <div className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
