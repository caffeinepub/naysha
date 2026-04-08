import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import WellnessLib "../lib/wellness";
import WellnessTypes "../types/wellness";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  checkInState : WellnessLib.CheckInState,
  chatState : WellnessLib.ChatState,
  checkInCounter : { var value : Nat },
  chatCounter : { var value : Nat },
) {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func addMoodCheckIn(
    moodLevel : WellnessTypes.MoodLevel,
    moodEmoji : Text,
    note : Text,
  ) : async WellnessTypes.MoodCheckIn {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    WellnessLib.addCheckIn(
      checkInState,
      checkInCounter,
      caller,
      moodLevel,
      moodEmoji,
      note,
      Time.now(),
    );
  };

  public query ({ caller }) func getMoodCheckIns() : async [WellnessTypes.MoodCheckIn] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    WellnessLib.getCheckIns(checkInState, caller);
  };

  public query ({ caller }) func getWeeklySummary(weekStart : Common.Timestamp) : async WellnessTypes.WeeklySummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    WellnessLib.getWeeklySummary(checkInState, caller, weekStart);
  };

  public shared ({ caller }) func sendChatMessage(content : Text) : async WellnessTypes.ChatMessage {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    WellnessLib.addChatMessage(
      chatState,
      chatCounter,
      caller,
      #user,
      content,
      Time.now(),
    );
  };

  public shared ({ caller }) func generateWellnessMessage(moodLevel : WellnessTypes.MoodLevel, moodEmoji : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let prompt = "You are Naysha, a warm and caring AI wellness companion. Generate a short, heartfelt affirmation message (2-3 sentences) for someone feeling at mood level " # moodLevel.toText() # " out of 5, with emoji " # moodEmoji # ". Be gentle, supportive, and uplifting.";
    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"system\",\"content\":\"You are Naysha, a warm and caring AI wellness companion.\"},{\"role\":\"user\",\"content\":\"" # prompt # "\"}],\"max_tokens\":150}";
    let apiKey = ""; // Set via environment or canister config
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer " # apiKey },
    ];
    await OutCall.httpPostRequest(
      "https://api.openai.com/v1/chat/completions",
      headers,
      requestBody,
      transform,
    );
  };

  public query ({ caller }) func getChatHistory(limit : Nat) : async [WellnessTypes.ChatMessage] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    WellnessLib.getChatHistory(chatState, caller, limit);
  };
};
