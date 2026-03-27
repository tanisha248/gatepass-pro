import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Order "mo:core/Order";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type GatePassId = Nat;
  type LogId = Nat;
  type VisitorId = Text;
  type GuardId = Principal;
  type HostId = Text;
  type VehicleId = Text;

  type Status = {
    #pending;
    #approved;
    #rejected;
    #checkedIn;
    #checkedOut;
  };

  public type GatePass = {
    id : GatePassId;
    visitorName : Text;
    visitorContact : Text;
    hostName : Text;
    purpose : Text;
    vehicleNumber : ?Text;
    expectedTime : Time.Time;
    status : Status;
    createdAt : Time.Time;
    createdBy : Principal;
    approvedBy : ?Principal;
    checkinTime : ?Time.Time;
    checkoutTime : ?Time.Time;
    notes : Text;
  };

  public type EntryLog = {
    id : LogId;
    passId : GatePassId;
    visitorName : Text;
    action : {
      #checkIn;
      #checkOut;
    };
    timestamp : Time.Time;
    guardId : GuardId;
  };

  public type DashboardStats = {
    totalToday : Nat;
    pendingCount : Nat;
    approvedCount : Nat;
    checkedInCount : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  module GatePass {
    public func compareByCreatedAt(p1 : GatePass, p2 : GatePass) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  // Prefabricated authorization system using role-based access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var nextPassId = 0;
  var nextLogId = 0;
  let passes = Map.empty<GatePassId, GatePass>();
  let logs = Map.empty<LogId, EntryLog>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Gate pass management functions
  public shared ({ caller }) func submitPass(newPass : GatePass) : async GatePassId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit passes");
    };

    let id = nextPassId;
    nextPassId += 1;

    let createdPass : GatePass = {
      newPass with
      id;
      status = #pending;
      createdAt = Time.now();
      createdBy = caller;
    };

    passes.add(id, createdPass);
    id;
  };

  public shared ({ caller }) func approvePass(id : GatePassId, notes : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can approve passes");
    };

    let pass = switch (passes.get(id)) {
      case (null) { Runtime.trap("Pass not found") };
      case (?p) { p };
    };

    let passUpdated : GatePass = {
      pass with
      status = #approved;
      approvedBy = ?caller;
      notes;
    };
    passes.add(id, passUpdated);
  };

  public shared ({ caller }) func rejectPass(id : GatePassId, notes : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reject passes");
    };

    let pass = switch (passes.get(id)) {
      case (null) { Runtime.trap("Pass not found") };
      case (?p) { p };
    };

    let passUpdated : GatePass = {
      pass with
      status = #rejected;
      approvedBy = ?caller;
      notes;
    };
    passes.add(id, passUpdated);
  };

  public shared ({ caller }) func checkinVisitor(passId : GatePassId, guardId : GuardId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check visitors in");
    };

    let pass = switch (passes.get(passId)) {
      case (null) { Runtime.trap("Pass not found") };
      case (?p) { p };
    };

    if (not (pass.status == #approved)) {
      Runtime.trap("Can only check in approved passes");
    };

    let passUpdated : GatePass = {
      pass with
      status = #checkedIn;
      checkinTime = ?Time.now();
    };
    passes.add(passUpdated.id, passUpdated);

    let id = nextLogId;
    nextLogId += 1;

    let log : EntryLog = {
      id;
      passId;
      visitorName = pass.visitorName;
      action = #checkIn;
      timestamp = Time.now();
      guardId;
    };
    logs.add(id, log);
  };

  public shared ({ caller }) func checkoutVisitor(passId : GatePassId, guardId : GuardId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check visitors out");
    };

    let pass = switch (passes.get(passId)) {
      case (null) { Runtime.trap("Pass not found") };
      case (?p) { p };
    };

    if (not (pass.status == #checkedIn)) {
      Runtime.trap("Can only check out checked-in passes");
    };

    let passUpdated : GatePass = {
      pass with
      status = #checkedOut;
      checkoutTime = ?Time.now();
    };
    passes.add(passUpdated.id, passUpdated);

    let id = nextLogId;
    nextLogId += 1;

    let log : EntryLog = {
      id;
      passId;
      visitorName = pass.visitorName;
      action = #checkOut;
      timestamp = Time.now();
      guardId;
    };
    logs.add(id, log);
  };

  public query ({ caller }) func getAllPasses() : async [GatePass] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all passes");
    };

    passes.values().toArray().sort(GatePass.compareByCreatedAt);
  };

  public query ({ caller }) func getPassById(id : GatePassId) : async GatePass {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view passes");
    };

    let pass = switch (passes.get(id)) {
      case (null) { Runtime.trap("Pass not found") };
      case (?p) { p };
    };

    if (caller != pass.createdBy and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own pass");
    };

    pass;
  };

  public query ({ caller }) func getMyPasses() : async [GatePass] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their passes");
    };

    let myPasses = List.empty<GatePass>();

    for (pass in passes.values()) {
      if (pass.createdBy == caller and pass.status != #rejected) {
        myPasses.add(pass);
      };
    };

    myPasses.toArray();
  };

  public query ({ caller }) func getPassesByStatus(status : Status) : async [GatePass] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can filter passes by status");
    };

    let filtered = passes.values().toArray().filter(func(p) { p.status == status });
    filtered;
  };

  public query ({ caller }) func getEntryLog() : async [EntryLog] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view entry logs");
    };

    logs.values().toArray();
  };

  public query ({ caller }) func getDashboardStats() : async DashboardStats {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view dashboard");
    };

    var totalToday = 0;
    var pendingCount = 0;
    var approvedCount = 0;
    var checkedInCount = 0;

    for (p in passes.values()) {
      if (Text.compare(p.visitorName, "") != #equal) {
        totalToday += 1;
      };

      switch (p.status) {
        case (#pending) { pendingCount += 1 };
        case (#approved) { approvedCount += 1 };
        case (#checkedIn) { checkedInCount += 1 };
        case (_) {};
      };
    };

    {
      totalToday;
      pendingCount;
      approvedCount;
      checkedInCount;
    };
  };
};
