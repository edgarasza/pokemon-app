'use client';

import {useEffect} from 'react';
import Link from 'next/link';

interface Props {
    error: Error & { digest?: string };
}

const ErrorPage = (props: Props) => {
    const { error } = props;

    useEffect(() => {
        console.error(error.message);
    }, [error]);

    return (
        <div className={'flex flex-col min-h-70'}>
            <h2 className={'mb-6 font-bold text-3xl text-red-500'}>{error.message}</h2>
            <Link className={'font-bold hover:underline text-center'} href={'/pokemon'}>
                Back to the main page
            </Link>
        </div>
    );
};

export default ErrorPage;
