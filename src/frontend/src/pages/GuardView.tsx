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
  Activity,
  Clock,
  Loader2,
  LogOut,
  Shield,
  UserCheck,
  UserX,
} from "lucide-react";
import { Status, Variant_checkIn_checkOut } from "../backend.d";
import StatusBadge from "../components/StatusBadge";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCheckinVisitor,
  useCheckoutVisitor,
  useEntryLog,
  usePassesByStatus,
} from "../hooks/useQueries";

export default function GuardView() {
  const { clear, identity } = useInternetIdentity();
  const { data: approvedPasses = [], isLoading: passesLoading } =
    usePassesByStatus(Status.approved);
  const { data: checkedInPasses = [] } = usePassesByStatus(Status.checkedIn);
  const { data: entryLog = [], isLoading: logLoading } = useEntryLog();
  const checkin = useCheckinVisitor();
  const checkout = useCheckoutVisitor();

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
              className="ml-2 text-xs font-medium text-foreground border-border"
            >
              Guard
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

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Guard Station</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage visitor check-ins and check-outs for today
          </p>
        </div>

        {/* Summary chips */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-2 bg-success/10 text-success border border-success/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <UserCheck className="w-4 h-4" />
            {approvedPasses.length} Awaiting Entry
          </div>
          <div className="flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 rounded-full px-4 py-1.5 text-sm font-medium">
            <Activity className="w-4 h-4" />
            {checkedInPasses.length} Inside Premises
          </div>
        </div>

        {/* Approved Passes (ready to check in) */}
        <Card
          className="shadow-card border-border mb-6"
          data-ocid="guard.table"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-success" />
              Approved Visitors — Ready for Entry
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {passesLoading ? (
              <div
                className="flex items-center justify-center py-12"
                data-ocid="guard.loading_state"
              >
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span className="ml-2 text-muted-foreground text-sm">
                  Loading...
                </span>
              </div>
            ) : approvedPasses.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="guard.empty_state"
              >
                <UserCheck className="w-9 h-9 mx-auto mb-3 opacity-30" />
                <p className="font-medium text-sm">
                  No approved visitors awaiting entry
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
                      <TableHead className="hidden md:table-cell">
                        Expected At
                      </TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Vehicle
                      </TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {approvedPasses.map((pass, idx) => (
                      <TableRow
                        key={String(pass.id)}
                        data-ocid={`guard.row.${idx + 1}`}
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
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                          {formatTime(pass.expectedTime)}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                          {pass.vehicleNumber ?? "—"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            className="bg-success/10 text-success hover:bg-success/20 border border-success/20 font-medium h-7 px-3 text-xs"
                            onClick={() => checkin.mutate(pass.id)}
                            disabled={checkin.isPending}
                            data-ocid={`guard.primary_button.${idx + 1}`}
                          >
                            {checkin.isPending ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <UserCheck className="w-3 h-3 mr-1" />
                            )}
                            Check In
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Checked In Passes */}
        {checkedInPasses.length > 0 && (
          <Card className="shadow-card border-border mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Currently Inside Premises
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-accent/30">
                      <TableHead>Visitor</TableHead>
                      <TableHead>Host</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Check-in Time
                      </TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {checkedInPasses.map((pass, idx) => (
                      <TableRow
                        key={String(pass.id)}
                        data-ocid={`guard.row.${idx + 1}`}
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
                          {pass.checkinTime
                            ? formatTime(pass.checkinTime)
                            : "—"}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            className="font-medium h-7 px-3 text-xs"
                            onClick={() => checkout.mutate(pass.id)}
                            disabled={checkout.isPending}
                            data-ocid={`guard.secondary_button.${idx + 1}`}
                          >
                            {checkout.isPending ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <UserX className="w-3 h-3 mr-1" />
                            )}
                            Check Out
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Entry Log */}
        <Card className="shadow-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
              Recent Entry Log
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {logLoading ? (
              <div
                className="flex items-center justify-center py-12"
                data-ocid="guard.loading_state"
              >
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
              </div>
            ) : entryLog.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="guard.empty_state"
              >
                <Clock className="w-9 h-9 mx-auto mb-3 opacity-30" />
                <p className="font-medium text-sm">No activity logged yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-accent/30">
                      <TableHead>Visitor</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entryLog.slice(0, 20).map((log, idx) => (
                      <TableRow
                        key={String(log.id)}
                        data-ocid={`guard.row.${idx + 1}`}
                      >
                        <TableCell className="font-medium text-foreground text-sm">
                          {log.visitorName}
                        </TableCell>
                        <TableCell>
                          {log.action === Variant_checkIn_checkOut.checkIn ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                              <UserCheck className="w-3 h-3" /> Check In
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                              <UserX className="w-3 h-3" /> Check Out
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatTime(log.timestamp)}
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
