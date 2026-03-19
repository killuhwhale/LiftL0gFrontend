export default function Terms() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="section-label mb-4">Legal</span>
          <h1 className="text-4xl font-black text-white mt-6 mb-4">Terms of Service</h1>
          <p className="text-slate-500 text-sm">Last updated: January 2025</p>
        </div>

        <div className="space-y-8">
          {[
            {
              title: "1. Acceptance of Terms",
              content: `By downloading, installing, or using RepTrackrr ("the App"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the App.`,
            },
            {
              title: "2. Description of Service",
              content: `RepTrackrr is a fitness tracking application that allows users to log workouts, track progress, access training plans, and manage gym classes. The App is available in a free tier and a paid Premium tier.`,
            },
            {
              title: "3. Account Registration",
              content: `You must create an account to use RepTrackrr. You are responsible for:

• Providing accurate account information
• Maintaining the security of your password
• All activity that occurs under your account
• Notifying us immediately of any unauthorized use

You may not create accounts for others or use another person's account without permission.`,
            },
            {
              title: "4. Premium Subscription",
              content: `RepTrackrr Premium is a paid subscription service.

**Billing:** Premium subscriptions are billed monthly or as otherwise specified at the time of purchase. By subscribing, you authorize us (via Stripe) to charge your payment method on a recurring basis.

**Cancellation:** You may cancel your subscription at any time via the Stripe Customer Portal accessible from our website or by contacting support. Cancellation takes effect at the end of your current billing period — you retain Premium access until then.

**Refunds:** We do not offer refunds for partial subscription periods. If you believe you were charged in error, contact support@reptrackrr.com within 14 days.

**Price Changes:** We may change subscription prices with 30 days' notice. Continued use after the change constitutes acceptance.`,
            },
            {
              title: "5. Usage Limits",
              content: `To maintain service quality and prevent abuse, the following limits apply:

• Free users: 1 workout log per day
• Premium users: 15 workout logs per day
• Maximum 15 gyms per user
• Maximum 15 classes per gym

These limits may change over time.`,
            },
            {
              title: "6. Prohibited Conduct",
              content: `You agree not to:

• Use the App for any unlawful purpose
• Attempt to gain unauthorized access to any systems or accounts
• Scrape, crawl, or extract data from the App
• Reverse engineer, decompile, or disassemble any part of the App
• Use the App to spam or harass other users
• Circumvent any rate limiting or abuse prevention measures
• Create false or misleading workout data to manipulate leaderboards`,
            },
            {
              title: "7. Intellectual Property",
              content: `RepTrackrr and its content, features, and functionality are owned by us and protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works without our express written permission.

Your workout data belongs to you. We grant you the right to export your data at any time.`,
            },
            {
              title: "8. Disclaimer of Warranties",
              content: `THE APP IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT WARRANT THAT THE APP WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES.

RepTrackrr is a tool, not a medical device. Consult a physician before starting any exercise program. We are not responsible for any injuries that result from use of the App.`,
            },
            {
              title: "9. Limitation of Liability",
              content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, ARISING OUT OF YOUR USE OF THE APP.

Our total liability to you for any claims arising from your use of the App shall not exceed the amount you paid us in the 12 months preceding the claim.`,
            },
            {
              title: "10. Changes to Terms",
              content: `We may update these Terms at any time. We'll notify you of material changes via email or in-app notification with at least 14 days' notice. Continued use after the effective date constitutes acceptance.`,
            },
            {
              title: "11. Contact",
              content: `Questions about these Terms? Contact us at:\n\n📧 support@reptrackrr.com`,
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
