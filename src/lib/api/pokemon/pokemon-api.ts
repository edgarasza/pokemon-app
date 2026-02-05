import { getConfigProperty } from '@/config/config';
import { toPokemon } from '@/lib/mapper/pokemon/pokemon';
import { PokemonApi } from '@/lib/model/pokemon/api-pokemon';
import { inputValidation } from '@/lib/validators/validators';

//TODO add utility function with different error cases by status code

export const getPokemon = async (pokemonName: string) => {
    if (!inputValidation.test(pokemonName)) {
        throw new Error(`Invalid pokemon name: ${pokemonName}`);
    }

    const response = await fetch(`${getConfigProperty('POKEAPI_POKEMON_URL')}/${pokemonName}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch pokemon with name: ${pokemonName}`);
    }

    const pokemon: PokemonApi = await response.json();

    return toPokemon(pokemon);
};
