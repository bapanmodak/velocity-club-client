import React, { useEffect, useState } from 'react';
import CourtsCard from './CourtsCard';
import Pagination from '../../components/Shared/Pagination';


const CourtsPage = () => {
    const [courts, setCourts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [courtsPerPage] = useState(12);

    useEffect(() => {
        fetch("/data/courtsData.json")
            .then(res => res.json())
            .then(data => setCourts(data));
    }, []);

    const indexOfLastCourt = currentPage * courtsPerPage;
    const indexOfFirstCourt = indexOfLastCourt - courtsPerPage;
    const currentCourts = courts.slice(indexOfFirstCourt, indexOfLastCourt);


    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="bg-gray-100 min-h-screen px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Available Courts</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {

                    currentCourts.length > 0 ? (
                        currentCourts.map(court => <CourtsCard key={court.id} court={court} />)
                    ) : (
                        <p className="text-center col-span-full">Loading courts...</p>
                    )
                }
            </div>


            {courts.length > courtsPerPage && (
                <Pagination
                    itemsPerPage={courtsPerPage}
                    totalItems={courts.length}
                    paginate={paginate}
                    currentPage={currentPage}
                />
            )}
        </div>
    );
};

export default CourtsPage;