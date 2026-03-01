import Array "mo:core/Array";
import Blob "mo:core/Blob";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";

actor {
  // Mixin external Storage and Authorization components
  include MixinStorage();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // State management
  let affiliateProducts = Map.empty<Text, AffiliateProduct>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile definition
  public type UserProfile = {
    name : Text;
  };

  // Affiliate product types
  public type AffiliateProduct = {
    id : Text;
    name : Text;
    description : Text;
    price : Text;
    imageUrl : Text;
    affiliateLink : Text;
  };

  module AffiliateProduct {
    public func compare(p1 : AffiliateProduct, p2 : AffiliateProduct) : Order.Order {
      switch (Text.compare(p1.name, p2.name)) {
        case (#equal) { Text.compare(p1.id, p2.id) };
        case (order) { order };
      };
    };
  };

  // User profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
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

  // Public API for affiliate products

  public shared ({ caller }) func createAffiliateProduct(
    name : Text,
    description : Text,
    price : Text,
    imageUrl : Text,
    affiliateLink : Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create affiliate products");
    };
    let newProduct : AffiliateProduct = {
      id = name # description;
      name;
      description;
      price;
      imageUrl;
      affiliateLink;
    };
    affiliateProducts.add(newProduct.id, newProduct);
  };

  public shared ({ caller }) func updateAffiliateProduct(
    id : Text,
    name : Text,
    description : Text,
    price : Text,
    imageUrl : Text,
    affiliateLink : Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update affiliate products");
    };
    switch (affiliateProducts.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {
        let updatedProduct : AffiliateProduct = {
          id;
          name;
          description;
          price;
          imageUrl;
          affiliateLink;
        };
        affiliateProducts.add(id, updatedProduct);
      };
    };
  };

  public shared ({ caller }) func deleteAffiliateProduct(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete affiliate products");
    };
    if (not affiliateProducts.containsKey(id)) {
      Runtime.trap("Product not found");
    };
    affiliateProducts.remove(id);
  };

  public query func getAffiliateProduct(id : Text) : async ?AffiliateProduct {
    affiliateProducts.get(id);
  };

  public query func getAllAffiliateProducts() : async [AffiliateProduct] {
    affiliateProducts.values().toArray().sort();
  };
};
