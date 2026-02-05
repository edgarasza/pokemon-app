export type ConfigProperty = 'POKEAPI_POKEMON_URL';

export const getConfigProperty = (property: ConfigProperty) => process.env[property];
