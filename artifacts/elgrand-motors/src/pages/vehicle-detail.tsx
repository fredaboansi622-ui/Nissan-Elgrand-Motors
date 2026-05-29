import { useState } from "react";
import { useParams } from "wouter";
import { motion } from "framer-motion";
import { useGetVehicle, useCreateReservation } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Phone, MessageCircle, ChevronLeft, ChevronRight, Fuel, Settings, Users, Gauge, Shield, Package, Calendar, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

const PLACEHOLDER = "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&q=80";

export default function VehicleDetail() {
  const { id } = useParams<{ id: string }>();
  const vehicleId = parseInt(id ?? "0", 10);
  const { toast } = useToast();

  const { data: vehicle, isLoading } = useGetVehicle(vehicleId, {
    query: { enabled: !!vehicleId },
  });

  const [selectedImage, setSelectedImage] = useState(0);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    message: "",
  });

  const mutation = useCreateReservation();

  const images = vehicle?.images && vehicle.images.length > 0 ? vehicle.images : [PLACEHOLDER];

  const handleReserve = () => {
    if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    mutation.mutate(
      { data: { vehicleId, ...formData } },
      {
        onSuccess: () => {
          toast({ title: "Reservation submitted!", description: "We will contact you within 24 hours to confirm." });
          setReservationOpen(false);
          setFormData({ customerName: "", customerPhone: "", customerEmail: "", message: "" });
        },
        onError: () => {
          toast({ title: "Failed to submit reservation", description: "Please try calling us directly.", variant: "destructive" });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 animate-pulse">
        <div className="h-96 bg-muted rounded-2xl mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-10 bg-muted rounded w-2/3" />
            <div className="h-6 bg-muted rounded w-1/3" />
          </div>
          <div className="h-64 bg-muted rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-serif font-bold mb-4">Vehicle Not Found</h1>
        <Button asChild className="bg-primary text-primary-foreground">
          <Link href="/vehicles">Back to Inventory</Link>
        </Button>
      </div>
    );
  }

  const specs = [
    { label: "Year", value: String(vehicle.year ?? 2014), icon: Calendar },
    { label: "Engine", value: vehicle.engineSize, icon: Settings },
    { label: "Mileage", value: `${vehicle.mileage?.toLocaleString()} km`, icon: Gauge },
    { label: "Fuel Type", value: vehicle.fuelType, icon: Fuel },
    { label: "Transmission", value: vehicle.transmission, icon: Settings },
    { label: "Seating", value: `${vehicle.seating} Passengers`, icon: Users },
    { label: "Condition", value: vehicle.condition, icon: Shield },
    { label: "Color", value: vehicle.color ?? "N/A", icon: Package },
    { label: "Import Status", value: vehicle.importStatus, icon: Package },
    { label: "Delivery", value: vehicle.deliveryTimeline, icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <Link href="/vehicles" className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors text-sm">
          <ChevronLeft className="w-4 h-4" /> Back to Inventory
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-24">
        {/* Gallery */}
        <div className="mb-10">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/8] bg-muted mb-3">
            <img
              src={images[selectedImage]}
              alt={vehicle.name}
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImage((prev) => (prev - 1 + images.length) % images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setSelectedImage((prev) => (prev + 1) % images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase backdrop-blur-sm ${
                vehicle.status === "available" ? "bg-green-500/80 text-white" :
                vehicle.status === "reserved" ? "bg-yellow-500/80 text-black" :
                "bg-red-500/80 text-white"
              }`}>
                {vehicle.status}
              </span>
            </div>
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`shrink-0 rounded-lg overflow-hidden w-20 h-14 border-2 transition ${
                    selectedImage === i ? "border-primary" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap gap-3 items-start justify-between">
                <div>
                  <h1 className="text-4xl font-serif font-bold leading-tight">{vehicle.name}</h1>
                  <p className="text-muted-foreground text-lg mt-1">{vehicle.trim}</p>
                </div>
                <span className="text-3xl font-bold text-primary">GH₵ {Number(vehicle.price).toLocaleString()}</span>
              </div>
              {vehicle.description && (
                <p className="mt-4 text-muted-foreground leading-relaxed">{vehicle.description}</p>
              )}
            </div>

            {/* Specs Table */}
            <div>
              <h2 className="text-2xl font-serif font-bold mb-5">Full Specifications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specs.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 bg-card border border-border rounded-xl p-4">
                    <Icon className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
                      <p className="font-semibold text-sm">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {vehicle.safetyFeatures && (
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4">Safety Features</h2>
                <div className="flex flex-wrap gap-2">
                  {vehicle.safetyFeatures.split(",").map((f, i) => (
                    <span key={i} className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                      <CheckCircle className="w-3 h-3" /> {f.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Price Calculator */}
            <div className="bg-secondary text-secondary-foreground rounded-2xl p-8">
              <h2 className="text-2xl font-serif font-bold mb-6">Total Price Calculator</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-muted-foreground">Vehicle Price</span>
                  <span className="font-bold text-lg">GH₵ {Number(vehicle.price).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-muted-foreground">Shipping (Japan to Ghana)</span>
                  <span className="font-bold text-green-400">FREE</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-muted-foreground">DVLA Registration</span>
                  <span className="font-bold text-green-400">FREE</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-muted-foreground">Ghana Import Duty</span>
                  <span className="font-medium text-yellow-400">Paid by Customer at Port</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="font-bold text-lg">You Pay Today</span>
                  <span className="font-bold text-2xl text-primary">GH₵ {Number(vehicle.price).toLocaleString()}</span>
                </div>
              </div>
              <div className="mt-4 bg-primary/10 border border-primary/30 rounded-xl p-4 text-sm text-primary">
                Customer only pays Ghana import duty at the port. All other fees are included.
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="space-y-4">
            <div className="sticky top-28 space-y-4">
              <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
                <p className="text-3xl font-bold text-primary mb-1">GH₵ {Number(vehicle.price).toLocaleString()}</p>
                <p className="text-muted-foreground text-sm mb-6">+ Ghana import duty at port</p>

                {vehicle.status === "available" ? (
                  <Dialog open={reservationOpen} onOpenChange={setReservationOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base py-6 mb-3">
                        Reserve This Vehicle
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">Reserve: {vehicle.trim}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <Input
                          placeholder="Your Full Name *"
                          value={formData.customerName}
                          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        />
                        <Input
                          placeholder="Phone Number *"
                          type="tel"
                          value={formData.customerPhone}
                          onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                        />
                        <Input
                          placeholder="Email Address *"
                          type="email"
                          value={formData.customerEmail}
                          onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                        />
                        <Textarea
                          placeholder="Any questions or special requests?"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          rows={3}
                        />
                        <Button
                          className="w-full bg-primary text-primary-foreground"
                          onClick={handleReserve}
                          disabled={mutation.isPending}
                        >
                          {mutation.isPending ? "Submitting..." : "Submit Reservation"}
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                ) : (
                  <Button className="w-full mb-3" disabled>
                    {vehicle.status === "reserved" ? "Currently Reserved" : "Sold"}
                  </Button>
                )}

                <Button asChild variant="outline" className="w-full border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10 text-base py-6 mb-3">
                  <a href={`https://wa.me/233244131540?text=Hi! I'm interested in the ${vehicle.name} ${vehicle.trim}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2">
                    <MessageCircle className="w-5 h-5" /> WhatsApp Inquiry
                  </a>
                </Button>

                <Button asChild variant="outline" className="w-full text-base py-6">
                  <a href="tel:+233244131540" className="flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" /> Call Now
                  </a>
                </Button>
              </div>

              <div className="bg-muted rounded-2xl p-5 text-sm space-y-2">
                <p className="font-bold text-base mb-3">Import Information</p>
                <div className="flex gap-2 text-muted-foreground">
                  <span className="text-primary font-bold">Status:</span>
                  <span>{vehicle.importStatus}</span>
                </div>
                <div className="flex gap-2 text-muted-foreground">
                  <span className="text-primary font-bold">Delivery:</span>
                  <span>{vehicle.deliveryTimeline}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
