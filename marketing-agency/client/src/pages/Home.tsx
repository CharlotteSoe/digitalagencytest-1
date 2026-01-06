import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, BarChart3, Briefcase, Mail, Megaphone, Phone, TrendingUp, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Design Philosophy: Modern Minimalist with Bold Typography
 * - Clean whitespace and asymmetrical layouts
 * - Lime Green accent color (#84CC16) for visual hierarchy and growth energy
 * - Tech Blue primary (#1E3A8A) for trust and intelligence
 * - Bold serif headlines paired with readable sans-serif body text
 * - Smooth scroll animations and refined interactions
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const contactFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToForm = () => {
    contactFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Send form data to Zapier webhook
      const response = await fetch(
        "https://hooks.zapier.com/hooks/catch/25937724/uwkqmye/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            Name: formData.name,
            Email: formData.email,
            "Phone Number": formData.phone,
            Company: formData.company,
            Message: formData.message,
          }),
        }
      );

      if (response.ok) {
        console.log("Form submitted successfully:", formData);
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", company: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        console.error("Failed to submit form");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container py-4 flex justify-between items-center">
          <div className="text-2xl font-display font-bold text-primary">
            SEED Digital
          </div>
          <div className="flex gap-8 items-center">
            <a href="#services" className="text-sm hover:text-primary transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm hover:text-primary transition-colors">
              About
            </a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">
              Contact
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" onClick={scrollToForm}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden"
        style={{
          backgroundImage: "url('/images/hero-bg-1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <div
              className="opacity-0 animate-in fade-in slide-in-from-bottom-8 duration-1000"
              style={{
                animation: "fadeInUp 0.8s ease-out forwards",
              }}
            >
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-foreground">
                Digital Growth for UK SMEs
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                We're a digital consulting and performance marketing agency built on deep expertise, technical mastery, and a passion for helping UK SMEs grow through intelligent digital strategies.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2" onClick={scrollToForm}>
                  Start Your Growth <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/5"
                  onClick={scrollToForm}
                >
                  Explore Services
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </section>

      {/* About SEED Digital Section */}
      <section className="py-20 bg-card/30">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              About SEED Digital
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-8" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're a digital consulting and performance marketing agency built on deep expertise, technical mastery, and a passion for helping UK SMEs grow through intelligent digital strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-background border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-display font-bold mb-4 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground">
                Helping small and medium businesses unlock scalable growth through data-driven strategies and technical excellence.
              </p>
            </div>

            <div className="p-8 bg-background border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-accent"
                >
                  <path d="M2 22h20" />
                  <path d="M12 22v-9" />
                  <path d="M9 10a3 3 0 0 1 6 0" />
                  <path d="M12 10V5a3 3 0 0 1 6 0" />
                  <path d="M12 5a3 3 0 0 1-6 0" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-bold mb-4 text-foreground">Our Philosophy</h3>
              <p className="text-muted-foreground">
                Like planting a seed, we nurture strategic foundations that grow into sustainable, measurable business outcomes.
              </p>
            </div>

            <div className="p-8 bg-background border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-display font-bold mb-4 text-foreground">Our Approach</h3>
              <p className="text-muted-foreground">
                We combine decades of digital expertise with cutting-edge technology to deliver transparent, results-focused partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
              What We Do Best
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
              Comprehensive digital services designed to help UK SMEs compete and thrive in the digital age.
            </p>
            <div className="w-16 h-1 bg-accent rounded-full" />
          </div>

          <div
            className="grid md:grid-cols-2 gap-12 lg:gap-16"
            style={{
              backgroundImage: "url('/images/services-bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundAttachment: "fixed",
            }}
          >
            {/* Service Cards */}
            {[
              {
                icon: TrendingUp,
                title: "Performance Marketing",
                description: "From paid search and social to performance-driven content, we go beyond clicks to deliver measurable commercial outcomes. Our focus is on tangible growth, ensuring every campaign drives results that truly matter for your business.",
              },
              {
                icon: Briefcase,
                title: "Tech Consulting",
                description: "Backed by decades of expertise, we provide tailored consulting and training to empower your teams, simplify complex digital ecosystems, and accelerate innovation. We also help you choose and implement the right SaaS tools.",
              },
              {
                icon: BarChart3,
                title: "Digital Strategy",
                description: "We design data-informed, goal-oriented strategies that strengthen your digital presence, align with your objectives, and unlock sustainable growth.",
              },
              {
                icon: Users,
                title: "Influencer Management",
                description: "We connect your brand with the right creators and communities to build authentic engagement, amplify reach, and inspire meaningful conversations.",
              },
            ].map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="group p-8 border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card/50 backdrop-blur-sm"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.1 * (idx + 1)}s forwards`,
                    opacity: 0,
                  }}
                >
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-card/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                Why Choose SEED Digital?
              </h2>
              <div className="w-16 h-1 bg-accent rounded-full mb-8" />
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We're not just another digital agency. We're strategic partners committed to delivering real, measurable growth through transparency, expertise, and results-driven execution.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  {
                    title: "Trust & Transparency",
                    desc: "We believe in honest communication and clear reporting. You'll always know exactly what we're doing, why we're doing it, and what results we're achieving.",
                  },
                  {
                    title: "Measurable Results",
                    desc: "Every strategy is built around clear KPIs and commercial outcomes. We focus on metrics that actually move your business forward.",
                  },
                  {
                    title: "SME-Focused Expertise",
                    desc: "We specialize in working with UK SMEs. We understand your constraints, opportunities, and what it takes to scale efficiently.",
                  },
                  {
                    title: "Ongoing Optimization",
                    desc: "Digital success isn't set-and-forget. We continuously test, learn, and refine strategies to keep improving performance.",
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2" onClick={scrollToForm}>
                Learn More <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden bg-card border border-border shadow-lg">
                <img
                  src="/images/stats-workplace.png"
                  alt="SEED Digital team collaborating on digital marketing strategy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold text-lg shadow-lg">
                100+ UK SMEs Growing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
              Client Success Stories
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "SEED Digital transformed our digital presence and increased our leads by 300% in just 6 months.",
                author: "Sarah Johnson",
                role: "CEO, TechStart Inc.",
              },
              {
                quote: "Their strategic approach and attention to detail made all the difference in our brand positioning.",
                author: "Michael Chen",
                role: "Marketing Director, Global Solutions",
              },
              {
                quote: "Professional, responsive, and results-driven. Exactly what we needed to scale our business.",
                author: "Emma Williams",
                role: "Founder, Creative Agency",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="p-8 border border-border rounded-lg bg-card hover:border-accent transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative py-20 md:py-32 overflow-hidden"
        style={{
          backgroundImage: "url('/images/cta-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              Ready to Grow Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Let's discuss how SEED Digital can help your UK SME achieve measurable growth through intelligent digital strategy. Fill out the form below to get started.
            </p>
          </div>
        </div>

        {/* Decorative line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </section>

      {/* Contact Form Section */}
      <section id="contact" ref={contactFormRef} className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground">
                Get in Touch
              </h2>
              <div className="w-16 h-1 bg-accent rounded-full mx-auto mb-6" />
              <p className="text-lg text-muted-foreground">
                Tell us about your business and goals. We'll get back to you within 24 hours.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <a href="mailto:hello@seeddigital.com" className="text-muted-foreground hover:text-primary transition-colors">
                      hello@seeddigital.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <a href="tel:+442012345678" className="text-muted-foreground hover:text-primary transition-colors">
                      +44 (0) 20 1234 5678
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Location</h3>
                    <p className="text-muted-foreground">London, UK</p>
                  </div>
                </div>

                {/* What Happens Next Section */}
                <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
                  <h3 className="text-lg font-display font-bold mb-4 text-primary">
                    What Happens Next?
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
                        1
                      </div>
                      <p className="text-sm text-foreground pt-0.5">
                        We'll review your message and respond within 24 hours
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
                        2
                      </div>
                      <p className="text-sm text-foreground pt-0.5">
                        Schedule a free 30-minute discovery call
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs">
                        3
                      </div>
                      <p className="text-sm text-foreground pt-0.5">
                        Get a tailored strategy proposal with clear next steps
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-foreground mb-2">
                    Company Name
                  </label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company"
                    value={formData.company}
                    onChange={handleFormChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+44 (0) 20 1234 5678"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your project and goals..."
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
                >
                  Send Message <ArrowRight className="w-4 h-4" />
                </Button>

                {submitted && (
                  <div className="p-4 bg-accent/10 border border-accent rounded-lg">
                    <p className="text-accent font-semibold">
                      ✓ Thank you! We'll be in touch within 24 hours.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-display font-bold text-lg mb-4 text-foreground">
                SEED Digital
              </h3>
              <p className="text-sm text-muted-foreground">
                Digital consulting and performance marketing for UK SMEs.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#services" className="hover:text-primary transition-colors">
                    Performance Marketing
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors">
                    Tech Consulting
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors">
                    Digital Strategy
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-primary transition-colors">
                    Influencer Management
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>hello@seeddigital.com</li>
                <li>+44 (0) 20 1234 5678</li>
                <li>London, UK</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2024 SEED Digital. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-in {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
