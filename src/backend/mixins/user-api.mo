import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Common "../types/common";
import UserTypes "../types/user";
import UserLib "../lib/user";

mixin (profiles : Map.Map<Principal, UserLib.UserProfile>) {
  public shared ({ caller }) func saveProfile(input : UserTypes.ProfileInput) : async Common.Result<Bool, Text> {
    if (caller.isAnonymous()) {
      return #err("Must be authenticated");
    };
    UserLib.save(profiles, caller, input)
  };

  public shared query ({ caller }) func getProfile() : async ?UserTypes.UserProfile {
    UserLib.get(profiles, caller)
  };
};
