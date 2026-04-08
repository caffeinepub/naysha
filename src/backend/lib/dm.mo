import List "mo:core/List";
import Principal "mo:core/Principal";
import Common "../types/common";
import DmTypes "../types/dm";

module {
  public type State = List.List<DmTypes.DmEntry>;

  public func addDm(
    state : State,
    counter : { var value : Nat },
    userId : Common.UserId,
    platform : DmTypes.Platform,
    senderName : Text,
    messageText : Text,
    timestamp : Common.Timestamp,
  ) : DmTypes.DmEntry {
    counter.value += 1;
    let entry : DmTypes.DmEntry = {
      id = counter.value;
      userId;
      platform;
      senderName;
      messageText;
      timestamp;
      status = #pending;
    };
    state.add(entry);
    entry;
  };

  public func getDms(state : State, userId : Common.UserId) : [DmTypes.DmEntry] {
    state.filter(func(d) { Principal.equal(d.userId, userId) }).toArray();
  };

  public func getDm(state : State, userId : Common.UserId, dmId : Nat) : ?DmTypes.DmEntry {
    state.find(func(d) { Principal.equal(d.userId, userId) and d.id == dmId });
  };

  public func updateDmStatus(state : State, userId : Common.UserId, dmId : Nat, status : DmTypes.DmStatus) {
    state.mapInPlace(func(d) {
      if (Principal.equal(d.userId, userId) and d.id == dmId) {
        { d with status }
      } else {
        d
      }
    });
  };
};
