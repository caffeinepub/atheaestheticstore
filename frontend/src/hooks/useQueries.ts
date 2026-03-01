import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { AffiliateProduct, UserProfile } from '../backend';

// ─── Affiliate Products ───────────────────────────────────────────────────────

export function useGetAllAffiliateProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<AffiliateProduct[]>({
    queryKey: ['affiliateProducts'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAffiliateProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateAffiliateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: {
      name: string;
      description: string;
      price: string;
      imageUrl: string;
      affiliateLink: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createAffiliateProduct(
        product.name,
        product.description,
        product.price,
        product.imageUrl,
        product.affiliateLink
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateProducts'] });
    },
  });
}

export function useUpdateAffiliateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: {
      id: string;
      name: string;
      description: string;
      price: string;
      imageUrl: string;
      affiliateLink: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateAffiliateProduct(
        product.id,
        product.name,
        product.description,
        product.price,
        product.imageUrl,
        product.affiliateLink
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateProducts'] });
    },
  });
}

export function useDeleteAffiliateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteAffiliateProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['affiliateProducts'] });
    },
  });
}

// ─── Admin / Role ─────────────────────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── User Profile ─────────────────────────────────────────────────────────────

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}
