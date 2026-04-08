import Common "common";

module {
  public type Platform = {
    #instagram;
    #snapchat;
  };

  public type DmStatus = {
    #pending;
    #replied;
    #archived;
  };

  public type DmEntry = {
    id : Nat;
    userId : Common.UserId;
    platform : Platform;
    senderName : Text;
    messageText : Text;
    timestamp : Common.Timestamp;
    status : DmStatus;
  };

  public type ReplySuggestions = {
    dmId : Nat;
    suggestions : [Text];
  };
};
