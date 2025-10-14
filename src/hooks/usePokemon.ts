import { useInfiniteQuery } from "@tanstack/react-query";
import { pokemonApi } from "../api/pokemonApi";

export const usePokemon = () => {
  return useInfiniteQuery({
    queryKey: ["pokemons"],
    queryFn: ({ pageParam }: { pageParam: number }) =>
      pokemonApi(`pokemon?offset=${pageParam}&limit=20`),
    initialPageParam: 0,
    getNextPageParam: (lastPage: any) => {
      if (!lastPage.next) return undefined;
      const url = new URL(lastPage.next);
      return Number(url.searchParams.get("offset"));
    },
    staleTime: 1000 * 60 * 5,
  });
};
