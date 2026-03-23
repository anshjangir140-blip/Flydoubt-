import { Link } from "wouter";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="text-muted-foreground mt-1">Last updated: March 2026</p>
          </div>
        </div>

        <div className="space-y-6">
          {[
            {
              title: "1. Information We Collect",
              content: `When you use Flydoubt, we collect the messages and questions you submit to our AI, as well as basic usage information such as the time of your session. We do not collect your name, email, or any personally identifiable information unless you voluntarily create an account.`,
            },
            {
              title: "2. How We Use Your Information",
              content: `Your questions and chat history are stored to provide you with conversation continuity — so you can revisit past doubts. We do not sell your data. We may use anonymized, aggregated data to improve the quality of our AI responses.`,
            },
            {
              title: "3. Data Storage & Security",
              content: `Your chat data is stored securely on our servers. We use industry-standard encryption in transit and at rest. We take reasonable technical and organizational measures to protect your data from unauthorized access, loss, or misuse.`,
            },
            {
              title: "4. Third-Party Services",
              content: `Flydoubt uses OpenAI's API to power AI responses. Your questions may be processed by OpenAI's systems in accordance with their privacy policy. We do not share your data with any other third parties for marketing purposes.`,
            },
            {
              title: "5. Cookies",
              content: `We use minimal cookies necessary to maintain your session. We do not use tracking or advertising cookies. You can disable cookies in your browser, though this may affect functionality.`,
            },
            {
              title: "6. Children's Privacy",
              content: `Flydoubt is intended for students aged 14 and above. We do not knowingly collect personal data from children under 13. If you believe a child has submitted personal information, please contact us so we can delete it.`,
            },
            {
              title: "7. Your Rights",
              content: `You have the right to request deletion of your conversation data at any time. You can delete individual chats using the delete button in the sidebar. For full account data deletion, please contact us at privacy@doubtsolver.in.`,
            },
            {
              title: "8. Changes to This Policy",
              content: `We may update this Privacy Policy from time to time. We will notify users of significant changes. Continued use of Flydoubt after changes constitutes acceptance of the new policy.`,
            },
            {
              title: "9. Contact",
              content: `For privacy-related concerns, email us at privacy@doubtsolver.in or use our Contact page.`,
            },
          ].map((section) => (
            <div key={section.title} className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-lg font-semibold mb-3">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
