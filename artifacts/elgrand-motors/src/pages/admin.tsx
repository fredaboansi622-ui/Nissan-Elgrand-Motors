import { useState } from "react";
import { motion } from "framer-motion";
import {
  useGetStatsSummary,
  useListVehicles,
  useListReservations,
  useListInquiries,
  useListReviews,
  useCreateVehicle,
  useUpdateVehicle,
  useDeleteVehicle,
  useUpdateReservation,
  useUpdateInquiry,
  getListVehiclesQueryKey,
  getListReservationsQueryKey,
  getListInquiriesQueryKey,
  getGetStatsSummaryQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Car, CalendarCheck, MessageSquare, Star, Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function StatsCard({ label, value, sub, color }: { label: string; value: number; sub?: string; color?: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <p className="text-muted-foreground text-sm uppercase tracking-wide mb-2">{label}</p>
      <p className={`text-4xl font-bold font-serif ${color ?? "text-foreground"}`}>{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

function VehiclesTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: vehicles = [], isLoading } = useListVehicles();
  const createMutation = useCreateVehicle();
  const updateMutation = useUpdateVehicle();
  const deleteMutation = useDeleteVehicle();
  const [addOpen, setAddOpen] = useState(false);
  const [editVehicle, setEditVehicle] = useState<any>(null);

  const emptyForm = {
    name: "2014 Nissan Elgrand", trim: "", price: 70000, mileage: 0,
    fuelType: "Petrol", engineSize: "3.5L V6", transmission: "7-Speed Automatic",
    seating: 8, condition: "Used - Excellent", importStatus: "In Stock",
    deliveryTimeline: "4-6 weeks after reservation", status: "available",
    color: "", description: "", safetyFeatures: "",
  };
  const [form, setForm] = useState(emptyForm);

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: getListVehiclesQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
  };

  const handleAdd = () => {
    createMutation.mutate(
      { data: form },
      {
        onSuccess: () => { toast({ title: "Vehicle added" }); setAddOpen(false); invalidate(); setForm(emptyForm); },
        onError: () => toast({ title: "Failed to add vehicle", variant: "destructive" }),
      }
    );
  };

  const handleUpdate = () => {
    if (!editVehicle) return;
    updateMutation.mutate(
      { id: editVehicle.id, data: form },
      {
        onSuccess: () => { toast({ title: "Vehicle updated" }); setEditVehicle(null); invalidate(); },
        onError: () => toast({ title: "Failed to update", variant: "destructive" }),
      }
    );
  };

  const handleDelete = (id: number) => {
    if (!confirm("Delete this vehicle?")) return;
    deleteMutation.mutate(
      { id },
      {
        onSuccess: () => { toast({ title: "Vehicle deleted" }); invalidate(); },
        onError: () => toast({ title: "Failed to delete", variant: "destructive" }),
      }
    );
  };

  const VehicleForm = ({ onSave, saving }: { onSave: () => void; saving: boolean }) => (
    <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
      <div className="grid grid-cols-2 gap-3">
        <div><label className="text-xs font-medium mb-1 block">Name</label><Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Trim</label><Input value={form.trim} onChange={e => setForm({ ...form, trim: e.target.value })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Price (GH₵)</label><Input type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Mileage (km)</label><Input type="number" value={form.mileage} onChange={e => setForm({ ...form, mileage: Number(e.target.value) })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Engine</label><Input value={form.engineSize} onChange={e => setForm({ ...form, engineSize: e.target.value })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Fuel</label><Input value={form.fuelType} onChange={e => setForm({ ...form, fuelType: e.target.value })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Transmission</label><Input value={form.transmission} onChange={e => setForm({ ...form, transmission: e.target.value })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Seating</label><Input type="number" value={form.seating} onChange={e => setForm({ ...form, seating: Number(e.target.value) })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Condition</label><Input value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} /></div>
        <div><label className="text-xs font-medium mb-1 block">Color</label><Input value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} /></div>
        <div className="col-span-2"><label className="text-xs font-medium mb-1 block">Import Status</label><Input value={form.importStatus} onChange={e => setForm({ ...form, importStatus: e.target.value })} /></div>
        <div className="col-span-2"><label className="text-xs font-medium mb-1 block">Delivery Timeline</label><Input value={form.deliveryTimeline} onChange={e => setForm({ ...form, deliveryTimeline: e.target.value })} /></div>
        <div className="col-span-2">
          <label className="text-xs font-medium mb-1 block">Status</label>
          <Select value={form.status} onValueChange={v => setForm({ ...form, status: v })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="reserved">Reserved</SelectItem>
              <SelectItem value="sold">Sold</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2"><label className="text-xs font-medium mb-1 block">Safety Features</label><Input value={form.safetyFeatures} onChange={e => setForm({ ...form, safetyFeatures: e.target.value })} placeholder="ABS, Airbags, ..." /></div>
        <div className="col-span-2"><label className="text-xs font-medium mb-1 block">Description</label><Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} /></div>
      </div>
      <Button className="w-full bg-primary text-primary-foreground" onClick={onSave} disabled={saving}>
        {saving ? "Saving..." : "Save Vehicle"}
      </Button>
    </div>
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif font-bold">Vehicle Listings ({vehicles.length})</h2>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground flex items-center gap-2" onClick={() => setForm(emptyForm)}>
              <Plus className="w-4 h-4" /> Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle className="font-serif text-xl">Add New Vehicle</DialogTitle></DialogHeader>
            <VehicleForm onSave={handleAdd} saving={createMutation.isPending} />
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />)}</div>
      ) : (
        <div className="space-y-3">
          {vehicles.map((v) => (
            <div key={v.id} className="bg-card border border-border rounded-xl p-4 flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold">{v.name}</span>
                  <span className="text-muted-foreground text-sm">{v.trim}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    v.status === "available" ? "bg-green-500/10 text-green-600" :
                    v.status === "reserved" ? "bg-yellow-500/10 text-yellow-600" :
                    "bg-red-500/10 text-red-600"
                  }`}>{v.status}</span>
                </div>
                <p className="text-sm text-muted-foreground">GH₵ {Number(v.price).toLocaleString()} &bull; {v.mileage?.toLocaleString()} km &bull; {v.color}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="outline" onClick={() => { setForm({ ...emptyForm, ...v, price: Number(v.price), safetyFeatures: v.safetyFeatures ?? "", description: v.description ?? "", color: v.color ?? "" }); setEditVehicle(v); }}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(v.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editVehicle && (
        <Dialog open={!!editVehicle} onOpenChange={() => setEditVehicle(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle className="font-serif text-xl">Edit Vehicle</DialogTitle></DialogHeader>
            <VehicleForm onSave={handleUpdate} saving={updateMutation.isPending} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function ReservationsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: reservations = [], isLoading } = useListReservations();
  const updateMutation = useUpdateReservation();

  const updateStatus = (id: number, status: string) => {
    updateMutation.mutate(
      { id, data: { status } },
      {
        onSuccess: () => {
          toast({ title: "Status updated" });
          queryClient.invalidateQueries({ queryKey: getListReservationsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
        },
        onError: () => toast({ title: "Failed to update", variant: "destructive" }),
      }
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold mb-6">Reservations ({reservations.length})</h2>
      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />)}</div>
      ) : reservations.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">No reservations yet.</p>
      ) : (
        <div className="space-y-3">
          {reservations.map((r) => (
            <div key={r.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex flex-wrap gap-4 items-start justify-between">
                <div>
                  <p className="font-bold text-lg">{r.customerName}</p>
                  <p className="text-sm text-muted-foreground">{r.customerEmail} &bull; {r.customerPhone}</p>
                  {r.vehicleName && <p className="text-sm text-primary font-medium mt-1">Vehicle: {r.vehicleName}</p>}
                  {r.message && <p className="text-sm text-muted-foreground mt-1 italic">"{r.message}"</p>}
                  <p className="text-xs text-muted-foreground mt-2">{new Date(r.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                    r.status === "confirmed" ? "bg-green-500/10 text-green-600" :
                    r.status === "cancelled" ? "bg-red-500/10 text-red-600" :
                    "bg-yellow-500/10 text-yellow-600"
                  }`}>{r.status}</span>
                  {r.status === "pending" && (
                    <>
                      <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-500/10" onClick={() => updateStatus(r.id, "confirmed")}>Confirm</Button>
                      <Button size="sm" variant="outline" className="text-red-600 border-red-600 hover:bg-red-500/10" onClick={() => updateStatus(r.id, "cancelled")}>Cancel</Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function InquiriesTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: inquiries = [], isLoading } = useListInquiries();
  const updateMutation = useUpdateInquiry();

  const markRead = (id: number) => {
    updateMutation.mutate(
      { id, data: { status: "read" } },
      {
        onSuccess: () => {
          toast({ title: "Marked as read" });
          queryClient.invalidateQueries({ queryKey: getListInquiriesQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetStatsSummaryQueryKey() });
        },
        onError: () => toast({ title: "Failed", variant: "destructive" }),
      }
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-serif font-bold mb-6">Customer Inquiries ({inquiries.length})</h2>
      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />)}</div>
      ) : inquiries.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">No inquiries yet.</p>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <div key={inq.id} className={`bg-card border rounded-xl p-5 ${inq.status === "unread" ? "border-primary/40" : "border-border"}`}>
              <div className="flex flex-wrap gap-4 items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="font-bold">{inq.name}</p>
                    {inq.status === "unread" && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-bold">New</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{inq.email} &bull; {inq.phone}</p>
                  {inq.subject && <p className="text-sm font-medium mt-1">Subject: {inq.subject}</p>}
                  <p className="text-sm text-muted-foreground mt-1">{inq.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(inq.createdAt).toLocaleDateString()}</p>
                </div>
                {inq.status === "unread" && (
                  <Button size="sm" variant="outline" onClick={() => markRead(inq.id)}>Mark Read</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewsTab() {
  const { data: reviews = [], isLoading } = useListReviews();
  return (
    <div>
      <h2 className="text-2xl font-serif font-bold mb-6">Customer Reviews ({reviews.length})</h2>
      {isLoading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />)}</div>
      ) : reviews.length === 0 ? (
        <p className="text-center text-muted-foreground py-12">No approved reviews yet.</p>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold">{r.customerName}</p>
                    <span className="text-muted-foreground text-sm">{r.location}</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < r.rating ? "text-yellow-400 fill-yellow-400" : "text-muted"}`} />
                      ))}
                    </div>
                  </div>
                  {r.vehiclePurchased && <p className="text-sm text-primary font-medium mb-1">{r.vehiclePurchased}</p>}
                  <p className="text-sm text-muted-foreground">{r.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const { data: stats } = useGetStatsSummary();

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary text-secondary-foreground py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage inventory, reservations, and customer communications.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatsCard label="Total Vehicles" value={stats?.totalVehicles ?? 0} sub={`${stats?.availableVehicles ?? 0} available`} color="text-primary" />
          <StatsCard label="Reservations" value={stats?.totalReservations ?? 0} sub={`${stats?.pendingReservations ?? 0} pending`} color="text-yellow-500" />
          <StatsCard label="Inquiries" value={stats?.totalInquiries ?? 0} sub={`${stats?.unreadInquiries ?? 0} unread`} color="text-blue-500" />
          <StatsCard label="Reviews" value={stats?.totalReviews ?? 0} sub="approved reviews" color="text-green-500" />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="vehicles">
          <TabsList className="mb-8">
            <TabsTrigger value="vehicles" className="flex items-center gap-2"><Car className="w-4 h-4" /> Vehicles</TabsTrigger>
            <TabsTrigger value="reservations" className="flex items-center gap-2"><CalendarCheck className="w-4 h-4" /> Reservations</TabsTrigger>
            <TabsTrigger value="inquiries" className="flex items-center gap-2"><MessageSquare className="w-4 h-4" /> Inquiries</TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2"><Star className="w-4 h-4" /> Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="vehicles"><VehiclesTab /></TabsContent>
          <TabsContent value="reservations"><ReservationsTab /></TabsContent>
          <TabsContent value="inquiries"><InquiriesTab /></TabsContent>
          <TabsContent value="reviews"><ReviewsTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
