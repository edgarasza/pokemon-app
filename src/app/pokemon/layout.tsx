import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '@/styling/globals.css';
import { SearchForm } from '@/components/search-form';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Pokemon App',
    description: 'Pokemon search app',
};

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased `}>
                <div className={'flex flex-col min-h-screen items-center gap-8  bg-zinc-50 font-sans '}>
                    <div className={'content-end grow shrink basis-auto'}>
                        <SearchForm />
                    </div>
                    <div className=" min-h-70 grow shrink basis-auto ">{children}</div>
                </div>
            </body>
        </html>
    );
};

export default Layout;
