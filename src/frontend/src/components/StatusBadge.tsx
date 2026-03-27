import { Badge } from "@/components/ui/badge";
import { Status } from "../backend.d";

interface StatusBadgeProps {
  status: Status;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  switch (status) {
    case Status.pending:
      return (
        <Badge className="bg-warning/10 text-warning border-warning/20 font-medium">
          Pending
        </Badge>
      );
    case Status.approved:
      return (
        <Badge className="bg-success/10 text-success border-success/20 font-medium">
          Approved
        </Badge>
      );
    case Status.rejected:
      return (
        <Badge className="bg-destructive/10 text-destructive border-destructive/20 font-medium">
          Rejected
        </Badge>
      );
    case Status.checkedIn:
      return (
        <Badge className="bg-primary/10 text-primary border-primary/20 font-medium">
          Checked In
        </Badge>
      );
    case Status.checkedOut:
      return (
        <Badge className="bg-muted text-muted-foreground border-border font-medium">
          Checked Out
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}
