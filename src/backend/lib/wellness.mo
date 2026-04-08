import List "mo:core/List";
import Principal "mo:core/Principal";
import Common "../types/common";
import WellnessTypes "../types/wellness";

module {
  public type CheckInState = List.List<WellnessTypes.MoodCheckIn>;
  public type ChatState = List.List<WellnessTypes.ChatMessage>;

  let weekNanos : Int = 604_800_000_000_000;

  public func addCheckIn(
    state : CheckInState,
    counter : { var value : Nat },
    userId : Common.UserId,
    moodLevel : WellnessTypes.MoodLevel,
    moodEmoji : Text,
    note : Text,
    timestamp : Common.Timestamp,
  ) : WellnessTypes.MoodCheckIn {
    counter.value += 1;
    let entry : WellnessTypes.MoodCheckIn = {
      id = counter.value;
      userId;
      moodLevel;
      moodEmoji;
      note;
      timestamp;
    };
    state.add(entry);
    entry;
  };

  public func getCheckIns(state : CheckInState, userId : Common.UserId) : [WellnessTypes.MoodCheckIn] {
    state.filter(func(c) { Principal.equal(c.userId, userId) }).toArray();
  };

  public func getWeeklySummary(state : CheckInState, userId : Common.UserId, weekStart : Common.Timestamp) : WellnessTypes.WeeklySummary {
    let weekEnd = weekStart + weekNanos;
    let relevant = state.filter(func(c) {
      Principal.equal(c.userId, userId) and c.timestamp >= weekStart and c.timestamp < weekEnd
    });
    let arr = relevant.toArray();
    let count = arr.size();
    let totalMood = arr.foldLeft(0, func(acc : Int, c : WellnessTypes.MoodCheckIn) : Int {
      acc + c.moodLevel.toInt()
    });
    let avgMood : Float = if (count == 0) 0.0 else totalMood.toFloat() / count.toFloat();
    {
      weekStart;
      weekEnd;
      averageMood = avgMood;
      checkInCount = count;
      checkIns = arr;
    };
  };

  public func addChatMessage(
    state : ChatState,
    counter : { var value : Nat },
    userId : Common.UserId,
    role : { #user; #assistant },
    content : Text,
    timestamp : Common.Timestamp,
  ) : WellnessTypes.ChatMessage {
    counter.value += 1;
    let msg : WellnessTypes.ChatMessage = {
      id = counter.value;
      userId;
      role;
      content;
      timestamp;
    };
    state.add(msg);
    msg;
  };

  public func getChatHistory(state : ChatState, userId : Common.UserId, limit : Nat) : [WellnessTypes.ChatMessage] {
    let userMsgs = state.filter(func(m) { Principal.equal(m.userId, userId) });
    let total = userMsgs.size();
    if (limit == 0 or total <= limit) {
      userMsgs.toArray();
    } else {
      userMsgs.sliceToArray(total.toInt() - limit.toInt(), total.toInt());
    };
  };
};
