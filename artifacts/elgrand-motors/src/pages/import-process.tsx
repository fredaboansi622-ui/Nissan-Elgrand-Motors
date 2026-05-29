import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Check } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Choose Your Vehicle",
    description: "Browse our carefully curated inventory of 2014 Nissan Elgrand MPVs. Each vehicle is inspected and verified at our Japan partner showrooms. Select your preferred trim, color, and specifications.",
    details: ["Browse online or contact us directly", "View full specifications and photos", "Check availability status", "Ask any questions via WhatsApp"],
  },
  {
    number: "02",
    title: "Reserve Your Vehicle",
    description: "Secure your chosen Elgrand with a reservation. Our team will contact you within 24 hours to confirm details and provide the complete payment breakdown including the Ghana import duty estimate.",
    details: ["Fill out the online reservation form", "Our team contacts you in 24 hours", "Receive import duty estimate", "Confirm payment schedule"],
  },
  {
    number: "03",
    title: "Vehicle Exported From Japan",
    description: "Once payment is confirmed, your Elgrand is prepared for export. Our Japan-based team handles all export documentation, final vehicle inspection, and ocean freight booking to Tema Port.",
    details: ["Final vehicle inspection in Japan", "Export documentation processed", "Vehicle loaded onto cargo vessel", "Tracking number provided to you"],
  },
  {
    number: "04",
    title: "Vehicle Arrives In Ghana",
    description: "Your Elgrand arrives at Tema Port in Ghana. Ocean freight takes approximately 3-4 weeks from Japan. We notify you immediately upon arrival and guide you through the next steps.",
    details: ["Arrival notification sent to you", "Vehicle cleared by customs agents", "Port documentation prepared", "Import duty assessment issued"],
  },
  {
    number: "05",
    title: "Customer Pays Import Duty",
    description: "The Ghana Revenue Authority assesses and issues the import duty based on the vehicle's value. This is the only additional cost you pay — directly to GRA at the port. We assist with all paperwork.",
    details: ["GRA duty assessment received", "Customer pays duty directly to GRA", "Our agents assist with all forms", "Payment receipt obtained"],
  },
  {
    number: "06",
    title: "Vehicle Released to You",
    description: "Once import duty is paid, your vehicle is released from the port. We handle DVLA registration on your behalf at no extra cost. Your brand new Elgrand is delivered or ready for collection.",
    details: ["Vehicle released from Tema Port", "DVLA registration completed (FREE)", "Number plates arranged", "Vehicle delivered to you"],
  },
];

const faqs = [
  { q: "How long does the full import process take?", a: "From reservation to delivery, the process typically takes 6-10 weeks. This includes 3-4 weeks ocean transit from Japan to Ghana, plus port clearance and registration time." },
  { q: "How much is the Ghana import duty?", a: "Import duty varies based on the vehicle's CIF (Cost + Insurance + Freight) value as assessed by GRA. Typically it ranges from 35-50% of the vehicle value. We provide an estimate before you commit." },
  { q: "What is included in the GH₵70,000 price?", a: "The price covers the vehicle itself, ocean freight from Japan to Tema Port, marine insurance, and DVLA registration. The only additional cost is the Ghana import duty paid at the port." },
  { q: "Can I inspect the vehicle before purchase?", a: "Yes. We provide comprehensive inspection reports and multiple photos of every vehicle from our Japan partners. We can also arrange a video call inspection of your chosen vehicle." },
  { q: "What warranty comes with the vehicle?", a: "All vehicles come with a 3-month mechanical warranty covering the engine and transmission. We also connect you with trusted mechanics familiar with Nissan Elgrand vehicles in Ghana." },
  { q: "How do I pay for the vehicle?", a: "We accept Mobile Money (MTN, Vodafone, AirtelTigo), bank transfers, and cash at our Ghana office. Payment plans are available for qualified buyers. Contact us for details." },
];

export default function ImportProcess() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-secondary text-secondary-foreground py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block mb-4 text-primary uppercase tracking-widest text-sm font-bold"
          >
            Transparent &amp; Simple
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            The Import Process
          </motion.h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We handle everything from Japan to your driveway. Six simple steps, complete transparency, no hidden fees.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="container mx-auto px-4 py-24">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border hidden sm:block" />

          <div className="space-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${i % 2 === 1 ? "md:[direction:rtl]" : ""}`}
              >
                {/* Step number bubble */}
                <div className="absolute left-8 md:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex w-16 h-16 rounded-full bg-primary text-primary-foreground font-serif font-bold text-xl items-center justify-center shadow-lg z-10">
                  {step.number}
                </div>

                <div className={`bg-card border border-border rounded-2xl p-8 ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl font-serif font-bold text-primary md:hidden">{step.number}</span>
                    <h2 className="text-2xl font-serif font-bold">{step.title}</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-5">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((d, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`${i % 2 === 1 ? "md:[direction:ltr]" : ""}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="bg-secondary text-secondary-foreground py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">What You Pay</h2>
          <div className="max-w-2xl mx-auto bg-card text-card-foreground rounded-2xl overflow-hidden shadow-xl border border-border">
            {[
              { item: "Vehicle Price", amount: "GH₵ 70,000", note: "" },
              { item: "Ocean Freight (Japan → Ghana)", amount: "FREE", note: "Included" },
              { item: "Marine Insurance", amount: "FREE", note: "Included" },
              { item: "DVLA Registration", amount: "FREE", note: "Included" },
              { item: "Ghana Import Duty", amount: "Variable", note: "Paid by you at port to GRA" },
            ].map((row, i) => (
              <div key={i} className={`flex items-center justify-between px-8 py-5 ${i < 4 ? "border-b border-border" : ""}`}>
                <div>
                  <p className="font-semibold">{row.item}</p>
                  {row.note && <p className="text-xs text-muted-foreground">{row.note}</p>}
                </div>
                <span className={`font-bold text-lg ${row.amount === "FREE" ? "text-green-500" : row.amount === "Variable" ? "text-yellow-500" : "text-primary"}`}>
                  {row.amount}
                </span>
              </div>
            ))}
            <div className="bg-primary/10 px-8 py-5 text-center text-sm text-primary font-medium border-t border-primary/30">
              Customer only pays Ghana import duty. All other costs are fully covered.
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="container mx-auto px-4 py-24">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-xl p-6"
            >
              <h3 className="font-serif font-bold text-lg mb-2">{faq.q}</h3>
              <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary text-primary-foreground py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Start?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-xl mx-auto">
            Contact us today to begin your Elgrand import journey. Our team is ready to assist you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-base px-8 py-6 font-bold flex items-center gap-2" asChild>
              <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us Now
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 border-white text-white hover:bg-white/10 flex items-center gap-2" asChild>
              <a href="tel:+233244131540">
                <Phone className="w-5 h-5" /> Call +233 24 413 1540
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
