import { Spinner } from '@/components/spinner';

const Loading = () => (
    <div className="flex h-full items-center justify-center min-h-70 w-full">
        <Spinner
            className={`
              animate-spin border-[0.3125rem] border-gray-200 border-t-gray-800 h-30 rounded-full
              w-30
            `}
        />
    </div>
);

export default Loading;
