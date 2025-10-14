export const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export const pokemonApi = async (endpoint: string) => {
    const response = await fetch(`${BASE_URL}/${endpoint}`);

    if (!response.ok) {
        throw new Error('No se pudo obtener la informacion');
    }
    return response.json();
}