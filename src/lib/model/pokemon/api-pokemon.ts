export interface PokemonApi {
    name: string;
    sprites: Sprite;
}

interface Sprite {
    other: {
        dream_world: {
            front_default: string;
        };
    };
}
