export default function Discussion({ discussion }) {
    return (
        <li className='flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 sm:flex-nowrap border-b border-gray-100 last:border-0'>
            <div>
                <p className='text-sm font-semibold leading-6 text-gray-900'>
                    <a href='#' className='hover:underline hover:text-indigo-600 transition-colors'>
                        {discussion.title} (No: {discussion.id})
                    </a>
                </p>
                <div className='mt-1 flex items-center gap-x-2 text-xs leading-5 text-gray-500'>
                    <p>
                        <a href='#' className='hover:underline font-medium'>{discussion.author}</a>
                    </p>
                    <svg viewBox='0 0 2 2' className='h-0.5 w-0.5 fill-current'>
                        <circle cx={1} cy={1} r={1} />
                    </svg>
                    <p>
                        <time>{discussion.date}</time>
                    </p>
                </div>
            </div>
        </li>
    );
}