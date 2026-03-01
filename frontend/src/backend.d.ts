import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
}
export interface AffiliateProduct {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    affiliateLink: string;
    price: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAffiliateProduct(name: string, description: string, price: string, imageUrl: string, affiliateLink: string): Promise<void>;
    deleteAffiliateProduct(id: string): Promise<void>;
    getAffiliateProduct(id: string): Promise<AffiliateProduct | null>;
    getAllAffiliateProducts(): Promise<Array<AffiliateProduct>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAffiliateProduct(id: string, name: string, description: string, price: string, imageUrl: string, affiliateLink: string): Promise<void>;
}
