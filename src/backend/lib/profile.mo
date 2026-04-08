import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Common "../types/common";
import ProfileTypes "../types/profile";

module {
  public type State = Map.Map<Common.UserId, ProfileTypes.UserProfile>;

  public func getProfile(state : State, userId : Common.UserId) : ?ProfileTypes.UserProfile {
    state.get(userId);
  };

  public func saveProfile(state : State, userId : Common.UserId, profile : ProfileTypes.UserProfile) {
    state.add(userId, profile);
  };

  public func hasProfile(state : State, userId : Common.UserId) : Bool {
    switch (state.get(userId)) {
      case (?_) true;
      case null false;
    };
  };
};
