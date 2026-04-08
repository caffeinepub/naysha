import Common "common";

module {
  public type MoodLevel = Nat; // 1-5

  public type MoodCheckIn = {
    id : Nat;
    userId : Common.UserId;
    moodLevel : MoodLevel;
    moodEmoji : Text;
    note : Text;
    timestamp : Common.Timestamp;
  };

  public type ChatMessage = {
    id : Nat;
    userId : Common.UserId;
    role : { #user; #assistant };
    content : Text;
    timestamp : Common.Timestamp;
  };

  public type WeeklySummary = {
    weekStart : Common.Timestamp;
    weekEnd : Common.Timestamp;
    averageMood : Float;
    checkInCount : Nat;
    checkIns : [MoodCheckIn];
  };
};
