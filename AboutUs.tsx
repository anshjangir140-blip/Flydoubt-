import { Link } from "wouter";
import { ArrowLeft, BrainCircuit, Target, Users, Sparkles } from "lucide-react";

export default function AboutUs() {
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
            <BrainCircuit className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">About Flydoubt</h1>
            <p className="text-muted-foreground mt-1">Your AI-powered NEET & JEE companion</p>
          </div>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Our Mission</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Flydoubt is built to democratize quality NEET and JEE preparation. We believe every
              student — regardless of their school, city, or coaching institute — deserves access to
              expert-level doubt solving at any hour of the day. Our AI tutor is trained to think
              like a top educator: patient, step-by-step, and always focused on building deep
              conceptual understanding.
            </p>
          </section>

          <section className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">What We Offer</h2>
            </div>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span><strong className="text-foreground">NEET Coverage</strong> — Physics, Chemistry, Botany & Zoology aligned with NCERT and NTA syllabus.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span><strong className="text-foreground">JEE Coverage</strong> — Physics, Chemistry, and Mathematics up to JEE Advanced level.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span><strong className="text-foreground">Step-by-step Solutions</strong> — Every answer is broken down so you understand the why, not just the answer.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span><strong className="text-foreground">Exam Tips & Shortcuts</strong> — Time-saving tricks and common mistake warnings included in every response.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold mt-0.5">•</span>
                <span><strong className="text-foreground">Chat History</strong> — All your doubts are saved so you can revisit and revise anytime.</span>
              </li>
            </ul>
          </section>

          <section className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Who We're For</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              We're built for Class 11 & 12 students, droppers, and anyone seriously preparing for
              NEET or JEE. Whether you're stuck on Newton's laws at midnight or need a quick
              recap of Mendel's laws before your exam, Flydoubt is here 24/7.
            </p>
          </section>

          <p className="text-center text-sm text-muted-foreground pt-4">
            Built with ❤️ for India's future doctors and engineers.
          </p>
        </div>
      </div>
    </div>
  );
}
