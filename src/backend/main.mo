import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type Category = {
    #wedding;
    #products;
    #interiorsAndArchitectures;
    #portraits;
    #personalStories;
    #aerials;
  };

  public type Photo = {
    id : Text;
    title : Text;
    description : Text;
    category : Category;
    imageRef : Storage.ExternalBlob;
    likes : Nat;
    uploadDate : Int;
  };

  public type GearReview = {
    id : Text;
    name : Text;
    description : Text;
    imageRef : Storage.ExternalBlob;
    affiliateLink : Text;
  };

  public type Product = {
    id : Text;
    title : Text;
    description : Text;
    imageRef : Storage.ExternalBlob;
    price : Nat;
    isDigitalDownload : Bool;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
  };

  let photos = Map.empty<Text, Photo>();
  let photoLikes = Map.empty<Text, Map.Map<Principal, Bool>>();
  let gearReviews = Map.empty<Text, GearReview>();
  let products = Map.empty<Text, Product>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let checkoutSessions = Map.empty<Text, Principal>();
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Photo Management
  public query ({ caller }) func getPhotosByCategory(category : Category) : async [Photo] {
    photos.values().toArray().filter(func(p) { p.category == category });
  };

  public shared ({ caller }) func uploadPhoto(photo : Photo) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload photos");
    };
    photos.add(photo.id, photo);
    photoLikes.add(photo.id, Map.empty<Principal, Bool>());
  };

  public shared ({ caller }) func likePhoto(photoId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can like photos");
    };

    switch (photos.get(photoId)) {
      case (null) { Runtime.trap("Photo not found") };
      case (?photo) {
        let likesMap = switch (photoLikes.get(photoId)) {
          case (null) { Map.empty<Principal, Bool>() };
          case (?m) { m };
        };

        if (likesMap.get(caller) == ?true) {
          Runtime.trap("You have already liked this photo");
        };

        likesMap.add(caller, true);
        photoLikes.add(photoId, likesMap);

        let updatedPhoto = { photo with likes = photo.likes + 1 };
        photos.add(photoId, updatedPhoto);
      };
    };
  };

  // Gear Review Management
  public query ({ caller }) func getAllGearReviews() : async [GearReview] {
    gearReviews.values().toArray();
  };

  public shared ({ caller }) func addGearReview(review : GearReview) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add gear reviews");
    };
    gearReviews.add(review.id, review);
  };

  // Product Management
  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    products.add(product.id, product);
  };

  // Stripe Integration
  public shared ({ caller }) func configureStripe(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfig := ?config;
  };

  public query ({ caller }) func isStripeConfigured() : async Bool {
    switch (stripeConfig) {
      case (null) { false };
      case (?_) { true };
    };
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfig := ?config;
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create checkout sessions");
    };

    let config = switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be configured first") };
      case (?conf) { conf };
    };

    let sessionId = await Stripe.createCheckoutSession(config, caller, items, successUrl, cancelUrl, transform);
    checkoutSessions.add(sessionId, caller);
    sessionId;
  };

  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check session status");
    };

    let sessionOwner = switch (checkoutSessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?owner) { owner };
    };

    if (caller != sessionOwner and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only check your own session status");
    };

    let config = switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be configured first") };
      case (?conf) { conf };
    };

    await Stripe.getSessionStatus(config, sessionId, transform);
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
