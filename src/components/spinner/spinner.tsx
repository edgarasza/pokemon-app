import { twMerge } from 'tailwind-merge';

interface Props {
    className?: string;
}

export const Spinner = (props: Props) => {
    const { className } = props;

    return (
        <div
            className={twMerge(
                ` animate-spin border-[0.2rem] border-gray-200 border-t-gray-800 h-6 rounded-full w-6`,
                className,
            )}
        />
    );
};
