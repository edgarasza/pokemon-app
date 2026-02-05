import { getPokemon } from '@/lib/api/pokemon/pokemon-api';
import Image from 'next/image';
import Link from 'next/link';

const PokemonPage = async ({ params }: { params: { pokemonName: string } }) => {
    const { pokemonName } = await params;
    const pokemon = await getPokemon(pokemonName);

    return (
        <div className={'flex flex-col items-center min-h-70'}>
            <h3 className={'text-3xl pb-6 capitalize'}>{pokemon.name}</h3>
            <Image className={'h-50 w-50'} src={pokemon.imageUrl} alt={pokemon.name} width={200} height={200} />
            <Link className={'mt-8 font-bold hover:underline'} href={'/pokemon'}>
                Back to the main page
            </Link>
        </div>
    );
};

export default PokemonPage;
