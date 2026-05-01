import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import UserTypes "../types/user";

module {
  public type UserProfile = UserTypes.UserProfile;
  public type ProfileInput = UserTypes.ProfileInput;

  public func save(
    profiles : Map.Map<Principal, UserProfile>,
    caller : Principal,
    input : ProfileInput,
  ) : Common.Result<Bool, Text> {
    let existing = profiles.get(caller);
    let createdAt = switch (existing) {
      case (?p) { p.createdAt };
      case null { Time.now() };
    };
    let profile : UserProfile = {
      principal = caller;
      name = input.name;
      email = input.email;
      phone = input.phone;
      bloodGroup = input.bloodGroup;
      medicalConditions = input.medicalConditions;
      experience = input.experience;
      createdAt = createdAt;
    };
    profiles.add(caller, profile);
    #ok(true)
  };

  public func get(profiles : Map.Map<Principal, UserProfile>, caller : Principal) : ?UserProfile {
    profiles.get(caller)
  };
};
