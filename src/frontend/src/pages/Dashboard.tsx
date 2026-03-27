import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  Clock,
  Loader2,
  LogOut,
  Shield,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { Status } from "../backend.d";
import type { GatePass } from "../backend.d";
import StatusBadge from "../components/StatusBadge";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllPasses,
  useApprovePass,
  useDashboardStats,
  useRejectPass,
} from "../hooks/useQueries";

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: { icon: any; label: string; value: string | number; color: string }) {
  return (
    <Card className="shadow-card border-border">
      <CardContent className="p-5 flex items-center gap-4">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { clear, identity } = useInternetIdentity();
  const { data: passes = [], isLoading } = useAllPasses();
  const { data: stats } = useDashboardStats();
  const approvePass = useApprovePass();
  const rejectPass = useRejectPass();

  const formatTime = (ns: bigint) => {
    const ms = Number(ns) / 1_000_000;
    return new Date(ms).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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
            <Badge
              variant="outline"
              className="ml-2 text-xs font-medium text-primary border-primary/30 bg-primary/5"
            >
              Admin
            </Badge>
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

      <main
        className="container mx-auto px-4 py-8"
        data-ocid="dashboard.section"
      >
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage visitor passes and monitor gate activity
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={TrendingUp}
            label="Total Today"
            value={String(stats?.totalToday ?? 0)}
            color="bg-primary/10 text-primary"
          />
          <StatCard
            icon={Clock}
            label="Pending"
            value={String(stats?.pendingCount ?? 0)}
            color="bg-warning/10 text-warning"
          />
          <StatCard
            icon={CheckCircle}
            label="Approved"
            value={String(stats?.approvedCount ?? 0)}
            color="bg-success/10 text-success"
          />
          <StatCard
            icon={Users}
            label="Checked In"
            value={String(stats?.checkedInCount ?? 0)}
            color="bg-info/10 text-info"
          />
        </div>

        {/* Passes Table */}
        <Card className="shadow-card border-border" data-ocid="dashboard.table">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">All Gate Passes</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div
                className="flex items-center justify-center py-16"
                data-ocid="dashboard.loading_state"
              >
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground">
                  Loading passes...
                </span>
              </div>
            ) : passes.length === 0 ? (
              <div
                className="text-center py-16 text-muted-foreground"
                data-ocid="dashboard.empty_state"
              >
                <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="font-medium">No gate passes yet</p>
                <p className="text-sm mt-1">
                  Passes will appear here once visitors submit requests.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-accent/30">
                      <TableHead>Visitor</TableHead>
                      <TableHead>Host</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Purpose
                      </TableHead>
                      <TableHead className="hidden lg:table-cell">
                        Expected Time
                      </TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {passes.map((pass: GatePass, idx: number) => (
                      <TableRow
                        key={String(pass.id)}
                        data-ocid={`dashboard.row.${idx + 1}`}
                      >
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground text-sm">
                              {pass.visitorName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {pass.visitorContact}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          {pass.hostName}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                          {pass.purpose}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                          {formatTime(pass.expectedTime)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={pass.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          {pass.status === Status.pending && (
                            <div className="flex gap-2 justify-end">
                              <Button
                                size="sm"
                                className="bg-success/10 text-success hover:bg-success/20 border border-success/20 font-medium h-7 px-3 text-xs"
                                onClick={() =>
                                  approvePass.mutate({
                                    id: pass.id,
                                    notes: "Approved",
                                  })
                                }
                                disabled={approvePass.isPending}
                                data-ocid={`dashboard.primary_button.${idx + 1}`}
                              >
                                {approvePass.isPending ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                )}
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-destructive border-destructive/30 hover:bg-destructive/10 font-medium h-7 px-3 text-xs"
                                onClick={() =>
                                  rejectPass.mutate({
                                    id: pass.id,
                                    notes: "Rejected",
                                  })
                                }
                                disabled={rejectPass.isPending}
                                data-ocid={`dashboard.delete_button.${idx + 1}`}
                              >
                                {rejectPass.isPending ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <XCircle className="w-3 h-3 mr-1" />
                                )}
                                Reject
                              </Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
