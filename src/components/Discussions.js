import { useState } from 'react';
import Discussion from './Discussion';
import { mockDiscussions } from '../data/discussions';

export default function Discussions() {
    const [discussions] = useState(mockDiscussions);

    return (
        <div className="max-w-2xl mx-auto p-4">
            <h2 className="text-lg font-bold mb-4 text-gray-800">Aktif Tartışmalar</h2>
            <ul className='discussions bg-white shadow-sm rounded-xl px-6 py-2'>
                {discussions.map((item) => (
                    <Discussion key={item.id} discussion={item} />
                ))}
            </ul>
        </div>
    );
}