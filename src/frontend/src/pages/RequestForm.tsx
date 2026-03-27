import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "@tanstack/react-router";
import { Clock, LogOut, Send, Shield } from "lucide-react";
import { useState } from "react";
import { Status } from "../backend.d";
import type { GatePass } from "../backend.d";
import StatusBadge from "../components/StatusBadge";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useMyPasses, useSubmitPass } from "../hooks/useQueries";

export default function RequestForm() {
  const { identity, clear } = useInternetIdentity();
  const submitPass = useSubmitPass();
  const { data: myPasses = [] } = useMyPasses();

  const [form, setForm] = useState({
    visitorName: "",
    visitorContact: "",
    hostName: "",
    purpose: "",
    vehicleNumber: "",
    expectedDate: "",
    expectedTime: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) return;
    const expectedMs = new Date(
      `${form.expectedDate}T${form.expectedTime || "09:00"}`,
    ).getTime();
    const pass: GatePass = {
      id: 0n,
      status: Status.pending,
      visitorName: form.visitorName,
      visitorContact: form.visitorContact,
      hostName: form.hostName,
      purpose: form.purpose,
      vehicleNumber: form.vehicleNumber || undefined,
      expectedTime: BigInt(expectedMs * 1_000_000),
      notes: "",
      createdAt: BigInt(Date.now() * 1_000_000),
      createdBy: identity.getPrincipal(),
    };
    submitPass.mutate(pass, {
      onSuccess: () => {
        setForm({
          visitorName: "",
          visitorContact: "",
          hostName: "",
          purpose: "",
          vehicleNumber: "",
          expectedDate: "",
          expectedTime: "",
        });
      },
    });
  };

  const formatTime = (ns: bigint) => {
    const ms = Number(ns) / 1_000_000;
    return new Date(ms).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-xs">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-foreground"
          >
            <Shield className="w-6 h-6 text-primary" />
            GatePass Pro
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {identity?.getPrincipal().toString().slice(0, 16)}...
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={clear}
              data-ocid="header.secondary_button"
            >
              <LogOut className="w-4 h-4 mr-1" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-10 max-w-2xl">
        {/* Request Form */}
        <Card
          className="shadow-card border-border mb-8"
          data-ocid="request.card"
        >
          <CardHeader>
            <CardTitle className="text-xl">Request a Gate Pass</CardTitle>
            <CardDescription>
              Fill in the visitor details below. Your request will be reviewed
              by an admin.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="visitorName">Visitor Name *</Label>
                  <Input
                    id="visitorName"
                    name="visitorName"
                    value={form.visitorName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    data-ocid="request.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="visitorContact">Contact Number *</Label>
                  <Input
                    id="visitorContact"
                    name="visitorContact"
                    value={form.visitorContact}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required
                    data-ocid="request.input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="hostName">Host Name *</Label>
                  <Input
                    id="hostName"
                    name="hostName"
                    value={form.hostName}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    required
                    data-ocid="request.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="purpose">Purpose of Visit *</Label>
                  <Input
                    id="purpose"
                    name="purpose"
                    value={form.purpose}
                    onChange={handleChange}
                    placeholder="Business meeting"
                    required
                    data-ocid="request.input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="vehicleNumber">
                  Vehicle Number{" "}
                  <span className="text-muted-foreground">(optional)</span>
                </Label>
                <Input
                  id="vehicleNumber"
                  name="vehicleNumber"
                  value={form.vehicleNumber}
                  onChange={handleChange}
                  placeholder="MH 01 AB 1234"
                  data-ocid="request.input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="expectedDate">Expected Date *</Label>
                  <Input
                    type="date"
                    id="expectedDate"
                    name="expectedDate"
                    value={form.expectedDate}
                    onChange={handleChange}
                    required
                    data-ocid="request.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="expectedTime">Expected Time *</Label>
                  <Input
                    type="time"
                    id="expectedTime"
                    name="expectedTime"
                    value={form.expectedTime}
                    onChange={handleChange}
                    required
                    data-ocid="request.input"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitPass.isPending}
                className="w-full bg-primary text-primary-foreground hover:opacity-90 font-semibold h-11"
                data-ocid="request.submit_button"
              >
                {submitPass.isPending ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />{" "}
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" /> Submit Gate Pass Request
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* My Past Requests */}
        {myPasses.length > 0 && (
          <Card className="shadow-card border-border">
            <CardHeader>
              <CardTitle className="text-lg">My Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myPasses.map((pass, idx) => (
                  <div
                    key={String(pass.id)}
                    className="flex items-center justify-between p-3 rounded-lg border border-border bg-accent/30"
                    data-ocid={`request.item.${idx + 1}`}
                  >
                    <div>
                      <p className="font-medium text-foreground text-sm">
                        {pass.visitorName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Host: {pass.hostName} · {formatTime(pass.expectedTime)}
                      </p>
                    </div>
                    <StatusBadge status={pass.status} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
