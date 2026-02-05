import { PokemonApi } from '@/lib/model/pokemon/api-pokemon';
import { Pokemon } from '@/lib/model/pokemon/pokemon';

export const toPokemon = (pokemon: PokemonApi): Pokemon => ({
    name: pokemon.name,
    imageUrl: pokemon.sprites.other.dream_world.front_default,
});
