import { useState } from "react";
import { motion } from "framer-motion";
import { useCreateInquiry } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const mutation = useCreateInquiry();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    mutation.mutate(
      { data: formData },
      {
        onSuccess: () => {
          toast({ title: "Message sent!", description: "We will respond to your inquiry within 24 hours." });
          setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
        },
        onError: () => {
          toast({ title: "Failed to send message", description: "Please try calling us directly.", variant: "destructive" });
        },
      }
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary text-secondary-foreground py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            Get In Touch
          </motion.h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We are ready to assist you with any questions about importing your Nissan Elgrand from Japan to Ghana.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center gap-2" asChild>
              <a href="tel:+233244131540">
                <Phone className="w-5 h-5" /> Call Now: +233 24 413 1540
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 flex items-center gap-2" asChild>
              <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5" /> WhatsApp Now
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-2xl font-serif font-bold mb-6">Contact Information</h2>
              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">Phone / WhatsApp</p>
                    <a href="tel:+233244131540" className="font-bold text-lg hover:text-primary transition-colors">+233 24 413 1540</a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-[#25D366]/10 rounded-xl flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">WhatsApp</p>
                    <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer" className="font-bold text-lg hover:text-[#25D366] transition-colors">+233 24 413 1540</a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">Email</p>
                    <a href="mailto:info@excellentelgrandmotors.com" className="font-bold text-lg hover:text-primary transition-colors break-all">
                      info@excellentelgrandmotors.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">Business Hours</p>
                    <p className="font-bold">Monday - Saturday</p>
                    <p className="text-muted-foreground">8:00 AM - 6:00 PM (GMT)</p>
                    <p className="text-sm text-muted-foreground mt-1">Closed Sundays &amp; Public Holidays</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">Location</p>
                    <p className="font-bold">Accra, Ghana</p>
                    <p className="text-muted-foreground text-sm">Near Tema Port, Greater Accra</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick buttons */}
            <div className="space-y-3 pt-4">
              <Button asChild size="lg" className="w-full bg-primary text-primary-foreground flex items-center gap-2">
                <a href="tel:+233244131540">
                  <Phone className="w-5 h-5" /> Call Now
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 flex items-center gap-2">
                <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer">
                  <MessageCircle className="w-5 h-5" /> WhatsApp Us
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Form + Map */}
          <div className="lg:col-span-3 space-y-8">
            {/* Contact Form */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl font-serif font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Full Name *</label>
                    <Input
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                    <Input
                      placeholder="+233 ..."
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email Address *</label>
                  <Input
                    placeholder="your@email.com"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Subject</label>
                  <Input
                    placeholder="e.g. Enquiry about Highway STAR Premium"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Message *</label>
                  <Textarea
                    placeholder="Tell us about the vehicle you're interested in, or ask any questions..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Google Map */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="p-5 flex items-center gap-3 border-b border-border">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-bold">Our Location</p>
                  <p className="text-sm text-muted-foreground">Accra, Ghana — Near Tema Port</p>
                </div>
              </div>
              <iframe
                title="Elgrand Motors Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254372.4437843975!2d-0.3025!3d5.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2ad7a75%3A0xbed14ed8650e2dd3!2sAccra%2C%20Ghana!5e0!3m2!1sen!2s!4v1700000000000"
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
