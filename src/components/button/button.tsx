'use client';
import { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';
import { useFormStatus } from 'react-dom';
import { Spinner } from '@/components/spinner';

export type ButtonProps = ComponentProps<'button'>;

export const Button = (props: ButtonProps) => {
    const { pending } = useFormStatus();
    const { className, children, ...rest } = props;
    return (
        <button
            className={twMerge(
                'bg-red-500 hover:bg-red-700 cursor-pointer p-4 font-bold rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed',
                className,
            )}
            disabled={pending || props.disabled}
            {...rest}
        >
            {pending ? (
                <div className={'flex gap-2'}>
                    {children}
                    <Spinner />
                </div>
            ) : (
                children
            )}
        </button>
    );
};
