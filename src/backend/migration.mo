import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";

module {
  type OldCategory = {
    #wedding;
    #products;
    #interiorsAndArchitectures;
    #portraits;
    #personalStories;
  };

  type OldPhoto = {
    id : Text;
    title : Text;
    description : Text;
    category : OldCategory;
    imageRef : Blob;
    likes : Nat;
    uploadDate : Int;
  };

  type OldActor = {
    photos : Map.Map<Text, OldPhoto>;
    // other fields omitted for brevity
  };

  type NewCategory = {
    #wedding;
    #products;
    #interiorsAndArchitectures;
    #portraits;
    #personalStories;
    #aerials;
  };

  type NewPhoto = {
    id : Text;
    title : Text;
    description : Text;
    category : NewCategory;
    imageRef : Blob;
    likes : Nat;
    uploadDate : Int;
  };

  type NewActor = {
    photos : Map.Map<Text, NewPhoto>;
    // other fields omitted for brevity
  };

  func mapCategory(old : OldCategory) : NewCategory {
    switch (old) {
      case (#wedding) { #wedding };
      case (#products) { #products };
      case (#interiorsAndArchitectures) { #interiorsAndArchitectures };
      case (#portraits) { #portraits };
      case (#personalStories) { #personalStories };
    };
  };

  public func run(old : OldActor) : NewActor {
    let newPhotos = old.photos.map<Text, OldPhoto, NewPhoto>(
      func(_id, oldPhoto) {
        { oldPhoto with category = mapCategory(oldPhoto.category : OldCategory) };
      }
    );
    { photos = newPhotos };
  };
};
