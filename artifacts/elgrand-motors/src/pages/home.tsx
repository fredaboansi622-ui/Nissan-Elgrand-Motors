import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useListVehicles, useListReviews } from "@workspace/api-client-react";
import { ArrowRight, ShieldCheck, Ship, BadgeCheck, CheckCircle2, Phone, MessageCircle, Star, Fuel, Settings, Users, Gauge } from "lucide-react";

const PLACEHOLDER = "/elgrand-exterior-front.jpeg";

const importSteps = [
  { num: "01", title: "Choose Vehicle", desc: "Browse our verified inventory" },
  { num: "02", title: "Reserve Vehicle", desc: "Secure your Elgrand with us" },
  { num: "03", title: "Exported from Japan", desc: "We handle all export docs" },
  { num: "04", title: "Arrives in Ghana", desc: "Delivered to Tema Port" },
  { num: "05", title: "Pay Import Duty", desc: "Only cost paid at the port" },
  { num: "06", title: "Vehicle Released", desc: "Drive your Elgrand home" },
];

export default function Home() {
  const { data: vehicles = [] } = useListVehicles({ status: "available" });
  const { data: reviews = [] } = useListReviews();

  const featuredVehicles = vehicles.slice(0, 3);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-[#0f0f0f] z-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,_#1a1a1a_0%,_#0a0a0a_70%)] z-0" />
          <img
            src="/elgrand-exterior-rear-dusk.jpeg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-80 z-0"
            style={{ transform: "scale(1.05)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 z-10" />
        </div>
        
        <div className="container mx-auto px-4 z-20 text-center text-white pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block py-1.5 px-4 rounded-full bg-primary/25 border border-primary/60 text-primary uppercase tracking-widest text-xs font-bold mb-8 backdrop-blur-sm"
            >
              Direct from Japan to Ghana
            </motion.span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight max-w-5xl mx-auto">
              Import Your Dream<br />
              <span className="text-primary">Nissan Elgrand</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              Premium 2014 Nissan Elgrand luxury MPVs sourced and imported directly from Japan to Ghana. Zero hassle, full transparency, and exceptional service from port to your driveway.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button size="lg" className="text-base md:text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold" asChild>
                <Link href="/vehicles">View Available Inventory</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base md:text-lg px-8 py-6 bg-white/10 hover:bg-white/20 border-white/30 text-white backdrop-blur-md" asChild>
                <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer" className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" /> Reserve on WhatsApp
                </a>
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+233244131540" className="flex items-center justify-center gap-2 text-white/80 hover:text-primary transition-colors text-sm font-medium">
                <Phone className="w-4 h-4" /> +233 24 413 1540
              </a>
              <span className="hidden sm:block text-white/30">|</span>
              <span className="text-white/60 text-sm">Mon - Sat, 8:00 AM - 6:00 PM</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-10 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Verified Condition", desc: "Japan-side inspection reports" },
              { icon: Ship, title: "Free Shipping", desc: "Ocean freight included to Tema" },
              { icon: BadgeCheck, title: "Free Registration", desc: "DVLA paperwork handled" },
              { icon: CheckCircle2, title: "Full Transparency", desc: "No hidden fees ever" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <item.icon className="w-9 h-9 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-base">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-primary uppercase tracking-widest text-xs font-bold block mb-2">Live Inventory</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-3">Available Now</h2>
              <p className="text-muted-foreground text-lg">Curated, inspected, and ready to import.</p>
            </div>
            <Button variant="ghost" className="hidden md:flex gap-2 text-primary hover:text-primary/80" asChild>
              <Link href="/vehicles">View All <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
          
          {featuredVehicles.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse">
                  <div className="aspect-[16/10] bg-muted" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                    <div className="h-10 bg-muted rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVehicles.map((v, i) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={v.images?.[0] || PLACEHOLDER}
                      alt={v.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
                    />
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-1 bg-green-500/80 text-white text-xs font-bold rounded-full uppercase">Available</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-serif font-bold text-lg leading-tight">{v.trim}</h3>
                      <span className="text-lg font-bold text-primary ml-2 whitespace-nowrap">GH₵ {Number(v.price).toLocaleString()}</span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{v.color} &bull; {v.year}</p>
                    <div className="grid grid-cols-2 gap-1.5 mb-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Gauge className="w-3 h-3 text-primary" />{v.mileage?.toLocaleString()} km</span>
                      <span className="flex items-center gap-1"><Fuel className="w-3 h-3 text-primary" />{v.fuelType}</span>
                      <span className="flex items-center gap-1"><Settings className="w-3 h-3 text-primary" />{v.transmission}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3 text-primary" />{v.seating} seats</span>
                    </div>
                    <div className="flex gap-2">
                      <Button asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-sm">
                        <Link href={`/vehicles/${v.id}`}>Reserve Now</Link>
                      </Button>
                      <Button asChild variant="outline" size="icon" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 shrink-0">
                        <a href={`https://wa.me/233244131540?text=Hi! I'm interested in the ${v.name} ${v.trim}`} target="_blank" rel="noreferrer">
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-8 text-center md:hidden">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link href="/vehicles">View All Inventory</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary uppercase tracking-widest text-xs font-bold block mb-2">Real Photos — Actual Vehicles</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-3">Exterior &amp; Interior</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Every photo is taken at our Japan partner yard — what you see is exactly what you get.
            </p>
          </div>

          {/* Exterior */}
          <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
            <span className="w-6 h-0.5 bg-primary inline-block" /> Exterior
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            {[
              { src: "/elgrand-exterior-front.jpeg", label: "Front View" },
              { src: "/elgrand-exterior-rear.jpeg", label: "Rear View" },
              { src: "/elgrand-exterior-rear-dusk.jpeg", label: "Side & Rear" },
              { src: "/elgrand-exterior-side.jpeg", label: "Side Profile" },
            ].map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-muted shadow-md cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-bold uppercase tracking-wide">{photo.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interior */}
          <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
            <span className="w-6 h-0.5 bg-primary inline-block" /> Interior
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { src: "/elgrand-interior-dashboard.jpeg", label: "Dashboard" },
              { src: "/elgrand-interior-cockpit.jpeg", label: "Full Cockpit" },
              { src: "/elgrand-interior-seats.jpeg", label: "Captain Seats" },
              { src: "/elgrand-interior-rear-seats.jpeg", label: "Rear Seating" },
              { src: "/elgrand-interior-side.jpeg", label: "Side Detail" },
            ].map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-muted shadow-md cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-bold uppercase tracking-wide">{photo.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild className="bg-primary text-primary-foreground">
              <Link href="/vehicles" className="flex items-center gap-2">
                View All Vehicles &amp; Reserve <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Import Process Teaser */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-primary uppercase tracking-widest text-xs font-bold block mb-2">Simple &amp; Transparent</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Six straightforward steps from choosing your vehicle to driving it on Ghana roads.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {importSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-serif font-bold text-lg">{step.num}</span>
                </div>
                <h3 className="font-bold text-sm mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-xs">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <Link href="/import-process" className="flex items-center gap-2">
                Full Process Details <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      {reviews.length > 0 && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-14">
              <span className="text-primary uppercase tracking-widest text-xs font-bold block mb-2">Success Stories</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold">What Our Customers Say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.slice(0, 6).map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card border border-border rounded-2xl p-6"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className={`w-4 h-4 ${j < review.rating ? "text-yellow-400 fill-yellow-400" : "text-muted"}`} />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm italic">"{review.comment}"</p>
                  <div>
                    <p className="font-bold">{review.customerName}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                    {review.vehiclePurchased && (
                      <p className="text-xs text-primary mt-1">{review.vehiclePurchased}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] bg-[length:24px_24px]" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4 leading-tight">
            Ready to Own Your<br />Elgrand?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
            Contact our team today. We are available Monday to Saturday, 8am to 6pm, on phone and WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base px-8 py-6 bg-white text-primary hover:bg-white/90 font-bold flex items-center gap-2" asChild>
              <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5" /> WhatsApp Now
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 border-white text-white hover:bg-white/10 flex items-center gap-2" asChild>
              <a href="tel:+233244131540">
                <Phone className="w-5 h-5" /> Call +233 24 413 1540
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
