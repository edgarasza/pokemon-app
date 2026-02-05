'use client';

import { Input } from '@/components/input';
import { Button } from '@/components/button';
import { PokemonSchema } from '@/lib/schemas/pokemon/schema';
import { useState } from 'react';
import { navigateToPokemonPage } from '@/lib/actions/pokemon/actions';
import { getErrorMessages } from '@/lib/utils/issue-utils';

export const SearchForm = () => {
    const [error, setError] = useState<string[]>();

    const pokemonAction = async (formData: FormData) => {
        const pokemon = {
            pokemonName: formData.get('pokemonName'),
        };

        const result = PokemonSchema.safeParse(pokemon);

        if (!result.success) {
            const errorMessages = getErrorMessages(result.error.issues);
            return setError(errorMessages);
        }

        const response = await navigateToPokemonPage(result.data);

        if (response?.error) {
            return setError(response.error);
        }
    };

    return (
        <form action={pokemonAction} className={'flex'}>
            <Input type={'text'} name={'pokemonName'} error={error} placeholder={'Input Pokemon Name'} />
            <Button className={'ml-4'}>Submit</Button>
        </form>
    );
};
