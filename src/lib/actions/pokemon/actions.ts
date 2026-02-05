'use server';

import { redirect } from 'next/navigation';
import { PokemonSchema } from '@/lib/schemas/pokemon/schema';
import { getErrorMessages } from '@/lib/utils/issue-utils';

export const navigateToPokemonPage = async (searchData: unknown) => {
    const result = PokemonSchema.safeParse(searchData);

    if (!result.success) {
        return {
            error: getErrorMessages(result.error.issues),
        };
    }

    redirect(`/pokemon/${result.data.pokemonName}`);
};
