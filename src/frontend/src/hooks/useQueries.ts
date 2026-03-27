import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Status, UserRole } from "../backend.d";
import type { DashboardStats, EntryLog, GatePass } from "../backend.d";
import { useActor } from "./useActor";
import { useInternetIdentity } from "./useInternetIdentity";

export function useUserRole() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<UserRole>({
    queryKey: ["userRole", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<boolean>({
    queryKey: ["isAdmin", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAllPasses() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<GatePass[]>({
    queryKey: ["allPasses", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPasses();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function useMyPasses() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<GatePass[]>({
    queryKey: ["myPasses", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPasses();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function usePassesByStatus(status: Status) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<GatePass[]>({
    queryKey: ["passesByStatus", status, identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPassesByStatus(status);
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function useDashboardStats() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<DashboardStats>({
    queryKey: ["dashboardStats", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor)
        return {
          pendingCount: 0n,
          checkedInCount: 0n,
          totalToday: 0n,
          approvedCount: 0n,
        };
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function useEntryLog() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  return useQuery<EntryLog[]>({
    queryKey: ["entryLog", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEntryLog();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10_000,
  });
}

export function useSubmitPass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { identity } = useInternetIdentity();
  return useMutation({
    mutationFn: async (pass: GatePass) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitPass(pass);
    },
    onSuccess: () => {
      toast.success("Gate pass request submitted successfully!");
      queryClient.invalidateQueries({ queryKey: ["myPasses"] });
      queryClient.invalidateQueries({ queryKey: ["allPasses"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
    onError: () => {
      toast.error("Failed to submit gate pass request.");
    },
    meta: { identity },
  });
}

export function useApprovePass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }: { id: bigint; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.approvePass(id, notes);
    },
    onSuccess: () => {
      toast.success("Pass approved!");
      queryClient.invalidateQueries({ queryKey: ["allPasses"] });
      queryClient.invalidateQueries({ queryKey: ["passesByStatus"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
    onError: () => toast.error("Failed to approve pass."),
  });
}

export function useRejectPass() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, notes }: { id: bigint; notes: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.rejectPass(id, notes);
    },
    onSuccess: () => {
      toast.success("Pass rejected.");
      queryClient.invalidateQueries({ queryKey: ["allPasses"] });
      queryClient.invalidateQueries({ queryKey: ["passesByStatus"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
    onError: () => toast.error("Failed to reject pass."),
  });
}

export function useCheckinVisitor() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (passId: bigint) => {
      if (!actor || !identity) throw new Error("Not connected");
      return actor.checkinVisitor(passId, identity.getPrincipal());
    },
    onSuccess: () => {
      toast.success("Visitor checked in!");
      queryClient.invalidateQueries({ queryKey: ["passesByStatus"] });
      queryClient.invalidateQueries({ queryKey: ["allPasses"] });
      queryClient.invalidateQueries({ queryKey: ["entryLog"] });
    },
    onError: () => toast.error("Failed to check in visitor."),
  });
}

export function useCheckoutVisitor() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (passId: bigint) => {
      if (!actor || !identity) throw new Error("Not connected");
      return actor.checkoutVisitor(passId, identity.getPrincipal());
    },
    onSuccess: () => {
      toast.success("Visitor checked out!");
      queryClient.invalidateQueries({ queryKey: ["passesByStatus"] });
      queryClient.invalidateQueries({ queryKey: ["allPasses"] });
      queryClient.invalidateQueries({ queryKey: ["entryLog"] });
    },
    onError: () => toast.error("Failed to check out visitor."),
  });
}

export { Status, UserRole };
