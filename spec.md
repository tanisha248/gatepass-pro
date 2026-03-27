# GatePass Pro

## Current State
New project with no existing application files.

## Requested Changes (Diff)

### Add
- Landing page (marketing) with hero, features, testimonials, footer
- Visitor registration form (name, host, purpose, date/time, vehicle info)
- Gate pass management: issue, view, approve/reject passes
- Entry/exit logging system
- Admin dashboard: stats, recent passes, activity log
- Role-based access: Admin and Guard roles
- Pass status: Pending, Approved, Rejected, Expired, Checked-In, Checked-Out

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend (Motoko): GatePass record type, visitor registration, pass CRUD, entry/exit log, role management via authorization component
2. Frontend: Landing page, Auth login/signup, Admin dashboard, Guard view, Visitor request form
