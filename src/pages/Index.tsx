import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Briefcase, FileText, Brain, ArrowRight, CheckCircle2, Zap, Target, Users } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
              <Brain className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">MatchIQ</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button size="sm" className="gradient-accent text-accent-foreground border-0 hover:opacity-90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
        <div className="container mx-auto max-w-5xl relative">
          <motion.div
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">AI-Powered Resume Matching</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} custom={1} className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6">
              Find Your Perfect
              <span className="text-gradient block">Job Match</span>
            </motion.h1>
            
            <motion.p variants={fadeUp} custom={2} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Upload your resume, explore jobs, and let our ML engine score compatibility using 
              TF-IDF & cosine similarity. Get instant skill gap analysis.
            </motion.p>
            
            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register">
                <Button size="lg" className="gradient-accent text-accent-foreground border-0 hover:opacity-90 px-8 h-12 text-base shadow-hero">
                  Start Matching <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg" className="px-8 h-12 text-base">
                  Demo Login
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              How Our ML Engine Works
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground max-w-xl mx-auto">
              Industry-grade NLP pipeline for accurate resume-to-job matching
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-6">
            {[
              { icon: FileText, title: 'Text Extraction', desc: 'Resume & JD text parsed and cleaned' },
              { icon: Zap, title: 'Preprocessing', desc: 'Stopword removal & lemmatization' },
              { icon: Brain, title: 'TF-IDF Vectors', desc: 'Convert text to numerical vectors' },
              { icon: Target, title: 'Cosine Similarity', desc: 'Score compatibility 0-100%' },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                variants={fadeUp}
                custom={i}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow text-center"
              >
                <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <div className="text-sm font-medium text-accent mb-1">Step {i + 1}</div>
                <h3 className="font-display font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'For Students', points: ['Upload resume (PDF)', 'View match score for jobs', 'Get skill gap analysis', 'Improvement suggestions'] },
              { icon: Briefcase, title: 'For Companies', points: ['Post job descriptions', 'View ranked candidates', 'Filter by match score', 'Find top talent fast'] },
              { icon: Brain, title: 'ML Powered', points: ['TF-IDF vectorization', 'Cosine similarity scoring', 'Skill extraction (NLP)', 'Real-time matching'] },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                variants={fadeUp}
                custom={i}
                className="bg-card rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:gradient-accent group-hover:text-accent-foreground transition-all">
                  <card.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">{card.title}</h3>
                <ul className="space-y-3">
                  {card.points.map(point => (
                    <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="gradient-hero rounded-2xl p-12 text-center shadow-hero"
          >
            <motion.h2 variants={fadeUp} custom={0} className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Find Your Match?
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Join as a student or company. Upload your resume or post jobs. Let AI do the matching.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/register">
                <Button size="lg" className="gradient-accent text-accent-foreground border-0 hover:opacity-90 px-8 h-12 shadow-hero">
                  Create Free Account <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="container mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-accent" />
            <span className="font-display font-semibold text-foreground">MatchIQ</span>
          </div>
          <p>AI-Powered Job & Resume Matching Platform</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
