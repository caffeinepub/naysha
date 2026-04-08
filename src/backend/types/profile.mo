import Common "common";

module {
  public type CareStyle = {
    #gentle;
    #motivating;
    #balanced;
  };

  public type UserProfile = {
    name : Text;
    careStyle : CareStyle;
    createdAt : Common.Timestamp;
  };
};
