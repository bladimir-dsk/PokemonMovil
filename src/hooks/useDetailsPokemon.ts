import { useQuery } from "@tanstack/react-query";
import { pokemonApi } from "../api/pokemonApi";

export const useDetailsPokemon = (name: string) => {
    return useQuery({
        queryKey: ["pokemon", name],
        queryFn: () => pokemonApi(`pokemon/${name}`),
    })
}