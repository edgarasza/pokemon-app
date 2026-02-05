'use client';

import Error from 'next/error';

const NotFoundPage = () => (
    <html lang={'en'}>
        <body>
            <Error statusCode={404} />
        </body>
    </html>
);

export default NotFoundPage;
