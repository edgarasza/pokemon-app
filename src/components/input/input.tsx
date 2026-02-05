import { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props {
    error?: string[];
}

export type ButtonProps = ComponentProps<'input'> & Props;

export const Input = (props: ButtonProps) => {
    const { className, error, ...rest } = props;
    const isError = error && error.length > 0;

    return (
        <div>
            <input
                className={twMerge(
                    `bg-gray-300 p-4 rounded-lg ${isError && 'outline-solid outline-red-700 relative'}`,
                    className,
                )}
                {...rest}
            />
            {isError && <div className={'text-xs absolute mt-1 text-red-700'}>{error[0]}</div>}
        </div>
    );
};
