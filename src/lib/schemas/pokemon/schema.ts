import { z } from 'zod';
import { inputValidation } from '@/lib/validators/validators';

export const PokemonSchema = z.object({
    pokemonName: z
        .string()
        .min(1, { message: 'Pokemon name is required' })
        .regex(inputValidation, { error: () => 'Pokemon name should contain only letters' }),
});
