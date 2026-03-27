import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type GuardId = Principal;
export type GatePassId = bigint;
export type Time = bigint;
export interface GatePass {
    id: GatePassId;
    status: Status;
    checkinTime?: Time;
    hostName: string;
    vehicleNumber?: string;
    approvedBy?: Principal;
    createdAt: Time;
    createdBy: Principal;
    visitorName: string;
    notes: string;
    visitorContact: string;
    expectedTime: Time;
    purpose: string;
    checkoutTime?: Time;
}
export interface EntryLog {
    id: LogId;
    action: Variant_checkIn_checkOut;
    visitorName: string;
    timestamp: Time;
    guardId: GuardId;
    passId: GatePassId;
}
export interface DashboardStats {
    pendingCount: bigint;
    checkedInCount: bigint;
    totalToday: bigint;
    approvedCount: bigint;
}
export interface UserProfile {
    name: string;
}
export type LogId = bigint;
export enum Status {
    pending = "pending",
    approved = "approved",
    rejected = "rejected",
    checkedIn = "checkedIn",
    checkedOut = "checkedOut"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_checkIn_checkOut {
    checkIn = "checkIn",
    checkOut = "checkOut"
}
export interface backendInterface {
    approvePass(id: GatePassId, notes: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkinVisitor(passId: GatePassId, guardId: GuardId): Promise<void>;
    checkoutVisitor(passId: GatePassId, guardId: GuardId): Promise<void>;
    getAllPasses(): Promise<Array<GatePass>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDashboardStats(): Promise<DashboardStats>;
    getEntryLog(): Promise<Array<EntryLog>>;
    getMyPasses(): Promise<Array<GatePass>>;
    getPassById(id: GatePassId): Promise<GatePass>;
    getPassesByStatus(status: Status): Promise<Array<GatePass>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    rejectPass(id: GatePassId, notes: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitPass(newPass: GatePass): Promise<GatePassId>;
}
