import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Shield, Star, Award, Users } from "lucide-react";
import { Link } from "wouter";

const stats = [
  { value: "50+", label: "Vehicles Imported" },
  { value: "100%", label: "Customer Satisfaction" },
  { value: "3+", label: "Years Experience" },
  { value: "6-10", label: "Weeks Delivery" },
];

const reasons = [
  {
    icon: Shield,
    title: "Fully Transparent Process",
    desc: "We provide complete documentation at every stage. No hidden fees, no surprises. You know exactly what you're paying and why.",
  },
  {
    icon: Star,
    title: "Premium Japan-Grade Vehicles",
    desc: "Every Elgrand we import is sourced from Japan's strictest auction houses, inspected for condition, mileage accuracy, and accident history.",
  },
  {
    icon: Award,
    title: "Free Shipping & Registration",
    desc: "Ocean freight, marine insurance, and DVLA registration are all included in your vehicle price. You only pay Ghana import duty.",
  },
  {
    icon: Users,
    title: "End-to-End Customer Support",
    desc: "From the moment you inquire to the day you collect your vehicle, our team in Ghana and Japan are with you every step of the way.",
  },
];

const teamMembers = [
  { name: "Emmanuel Asare", role: "Managing Director & Founder", location: "Accra, Ghana" },
  { name: "Hiroshi Tanaka", role: "Japan Procurement Partner", location: "Osaka, Japan" },
  { name: "Abena Darko", role: "Customer Relations Manager", location: "Accra, Ghana" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-secondary text-secondary-foreground py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block mb-4 text-primary uppercase tracking-widest text-sm font-bold">
                Our Story
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                The Excellent Nissan Elgrand Motors
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We are Ghana's dedicated specialists in importing the legendary 2014 Nissan Elgrand luxury MPV directly from Japan. Founded on the belief that every Ghanaian family deserves access to world-class Japanese automotive engineering at a fair and transparent price.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                With strong partnerships at Japan's premier vehicle auction houses and export agents, we bring you meticulously inspected, low-mileage Elgrands that arrive in pristine condition — ready for Ghana's roads.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, i) => (
                <div key={i} className="bg-primary/10 border border-primary/30 rounded-2xl p-8 text-center">
                  <p className="text-5xl font-serif font-bold text-primary mb-2">{stat.value}</p>
                  <p className="text-muted-foreground text-sm uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mission */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">Our Mission</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-6">
            To make the legendary Nissan Elgrand accessible to every Ghanaian who desires premium Japanese luxury — with complete transparency, zero compromise on quality, and unmatched customer service from inquiry to delivery.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We believe the best way to buy a luxury imported vehicle should be simple, honest, and stress-free. That is why we handle everything — so you can focus on the excitement of your new Elgrand.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-muted/50 py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reasons.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-8 flex gap-5"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-2">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-4">Our Team</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          A dedicated team across Ghana and Japan working to make your Elgrand import journey flawless.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 text-center"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif font-bold text-lg mb-1">{member.name}</h3>
              <p className="text-primary text-sm font-medium mb-1">{member.role}</p>
              <p className="text-muted-foreground text-sm">{member.location}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Own Your Elgrand?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-xl mx-auto">
            Browse our inventory or contact us directly. We are available Mon-Sat, 8am-6pm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-base px-8 py-6 font-bold" asChild>
              <Link href="/vehicles">View Inventory</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 border-white text-white hover:bg-white/10 flex items-center gap-2" asChild>
              <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5" /> WhatsApp Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
