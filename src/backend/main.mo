import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : ?Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(sub1 : ContactSubmission, sub2 : ContactSubmission) : Order.Order {
      Int.compare(sub2.timestamp, sub1.timestamp);
    };
  };

  let submissions = Map.empty<Text, ContactSubmission>();

  func assertUniqueContactSubmissionId(submissionId : Text) {
    if (submissions.containsKey(submissionId)) {
      Runtime.trap("Contact submission Id already exists. ");
    };
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : ?Text, message : Text, submissionId : Text) : async () {
    assertUniqueContactSubmissionId(submissionId);
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    submissions.add(submissionId, submission);
  };

  public query ({ caller }) func getContactSubmission(submissionId : Text) : async ContactSubmission {
    switch (submissions.get(submissionId)) {
      case (null) { Runtime.trap("Submission does not exist") };
      case (?submission) { submission };
    };
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    submissions.values().toArray().sort();
  };
};
