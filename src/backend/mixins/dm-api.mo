import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import AccessControl "mo:caffeineai-authorization/access-control";
import DmLib "../lib/dm";
import DmTypes "../types/dm";

mixin (
  accessControlState : AccessControl.AccessControlState,
  dmState : DmLib.State,
  dmCounter : { var value : Nat },
) {
  public shared ({ caller }) func addDmEntry(
    platform : DmTypes.Platform,
    senderName : Text,
    messageText : Text,
  ) : async DmTypes.DmEntry {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DmLib.addDm(
      dmState,
      dmCounter,
      caller,
      platform,
      senderName,
      messageText,
      Time.now(),
    );
  };

  public query ({ caller }) func getDmEntries() : async [DmTypes.DmEntry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DmLib.getDms(dmState, caller);
  };

  public shared query func transformResponse(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func generateReplySuggestions(dmId : Nat) : async DmTypes.ReplySuggestions {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let dm = switch (DmLib.getDm(dmState, caller, dmId)) {
      case (?d) d;
      case null Runtime.trap("DM not found");
    };
    let platformText = switch (dm.platform) {
      case (#instagram) "Instagram";
      case (#snapchat) "Snapchat";
    };
    let prompt = "Generate exactly 3 short, friendly reply suggestions for this " # platformText # " DM from " # dm.senderName # ": \"" # dm.messageText # "\". Format your response as a JSON array of 3 strings only, no explanation. Example: [\"Reply 1\",\"Reply 2\",\"Reply 3\"]";
    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"system\",\"content\":\"You generate concise social media DM reply suggestions. Always respond with a valid JSON array of exactly 3 strings.\"},{\"role\":\"user\",\"content\":\"" # prompt # "\"}],\"max_tokens\":200}";
    let apiKey = ""; // Set via environment or canister config
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer " # apiKey },
    ];
    let responseJson = await OutCall.httpPostRequest(
      "https://api.openai.com/v1/chat/completions",
      headers,
      requestBody,
      transformResponse,
    );
    // Return raw JSON for the frontend to parse — JSON parsing not supported in Motoko
    {
      dmId;
      suggestions = [responseJson];
    };
  };

  public shared ({ caller }) func updateDmStatus(dmId : Nat, status : DmTypes.DmStatus) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    DmLib.updateDmStatus(dmState, caller, dmId, status);
  };

};
