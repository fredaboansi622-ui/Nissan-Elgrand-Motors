import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useListVehicles } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, MessageCircle, Search, Fuel, Settings, Users, Gauge } from "lucide-react";

const PLACEHOLDER = "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80";

function VehicleCard({ vehicle, index }: { vehicle: any; index: number }) {
  const statusColor: Record<string, string> = {
    available: "bg-green-500/10 text-green-600 border-green-500/30",
    reserved: "bg-yellow-500/10 text-yellow-600 border-yellow-500/30",
    sold: "bg-red-500/10 text-red-600 border-red-500/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={vehicle.images?.[0] || PLACEHOLDER}
          alt={vehicle.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
        />
        <div className="absolute top-3 right-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border backdrop-blur-sm bg-background/70 ${statusColor[vehicle.status] || ""}`}>
            {vehicle.status}
          </span>
        </div>
        {vehicle.status === "available" && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-white text-sm font-medium">{vehicle.deliveryTimeline}</p>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif font-bold text-xl leading-tight">{vehicle.name}</h3>
          <span className="text-xl font-bold text-primary whitespace-nowrap ml-2">GH₵ {Number(vehicle.price).toLocaleString()}</span>
        </div>
        <p className="text-muted-foreground text-sm mb-4 font-medium">{vehicle.trim} &bull; {vehicle.color}</p>

        <div className="grid grid-cols-2 gap-2 mb-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Gauge className="w-4 h-4 text-primary shrink-0" />
            <span>{vehicle.mileage?.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Fuel className="w-4 h-4 text-primary shrink-0" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Settings className="w-4 h-4 text-primary shrink-0" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary shrink-0" />
            <span>{vehicle.seating} Seats</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90" disabled={vehicle.status !== "available"}>
            <Link href={`/vehicles/${vehicle.id}`}>
              {vehicle.status === "available" ? "Reserve Now" : "View Details"}
            </Link>
          </Button>
          <Button asChild variant="outline" size="icon" className="shrink-0 border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10">
            <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Vehicles() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [trimFilter, setTrimFilter] = useState("all");

  const { data: vehicles = [], isLoading } = useListVehicles();

  const filtered = vehicles.filter((v) => {
    const matchSearch =
      !search ||
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.trim.toLowerCase().includes(search.toLowerCase()) ||
      (v.color ?? "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || v.status === statusFilter;
    const matchTrim = trimFilter === "all" || v.trim === trimFilter;
    return matchSearch && matchStatus && matchTrim;
  });

  const trims = Array.from(new Set(vehicles.map((v) => v.trim)));

  return (
    <div className="min-h-screen bg-background">
      {/* Header Banner */}
      <div className="bg-secondary text-secondary-foreground py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            Vehicle Inventory
          </motion.h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Premium 2014 Nissan Elgrand MPVs imported directly from Japan. All vehicles inspected and ready for Ghana roads.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <a href="tel:+233244131540" className="flex items-center gap-2">
                <Phone className="w-5 h-5" /> Call Now: +233 24 413 1540
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10" asChild>
              <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer" className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> WhatsApp Now
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-[5.25rem] z-30 bg-background/90 backdrop-blur-md border-b py-4">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Search by name, trim, or color..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="reserved">Reserved</SelectItem>
              <SelectItem value="sold">Sold</SelectItem>
            </SelectContent>
          </Select>
          <Select value={trimFilter} onValueChange={setTrimFilter}>
            <SelectTrigger className="w-full sm:w-52">
              <SelectValue placeholder="Trim Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Trims</SelectItem>
              {trims.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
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
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-2xl font-serif font-bold mb-2">No vehicles found</p>
            <p className="text-muted-foreground mb-8">Try adjusting your filters or contact us directly.</p>
            <Button asChild className="bg-primary text-primary-foreground">
              <a href="https://wa.me/233244131540" target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
            </Button>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground mb-6 font-medium">
              {filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} available
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((v, i) => (
                <VehicleCard key={v.id} vehicle={v} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
