import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ProfileLib "lib/profile";
import WellnessLib "lib/wellness";
import DmLib "lib/dm";
import ProfileMixin "mixins/profile-api";
import WellnessMixin "mixins/wellness-api";
import DmMixin "mixins/dm-api";
import ProfileTypes "types/profile";
import WellnessTypes "types/wellness";
import DmTypes "types/dm";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Profile state
  let profileState : ProfileLib.State = Map.empty<Principal, ProfileTypes.UserProfile>();

  // Wellness state
  let checkInState : WellnessLib.CheckInState = List.empty<WellnessTypes.MoodCheckIn>();
  let chatState : WellnessLib.ChatState = List.empty<WellnessTypes.ChatMessage>();
  let checkInCounter = { var value : Nat = 0 };
  let chatCounter = { var value : Nat = 0 };

  // DM state
  let dmState : DmLib.State = List.empty<DmTypes.DmEntry>();
  let dmCounter = { var value : Nat = 0 };

  include ProfileMixin(accessControlState, profileState);
  include WellnessMixin(accessControlState, checkInState, chatState, checkInCounter, chatCounter);
  include DmMixin(accessControlState, dmState, dmCounter);
};
