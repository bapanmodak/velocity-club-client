import React, { useState } from 'react';
import CourtsCard from './CourtsCard';
import Pagination from '../../components/Shared/Pagination';
import { useQuery } from '@tanstack/react-query';
import useAxios from '../../hooks/useAxios';
import { LoadingSpinner } from '../../components/Shared/LoadingSpinner';

const CourtsPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const courtsPerPage = 12;
    const axiosInstance = useAxios()

    const { data: courts = [], isLoading, error } = useQuery({
        queryKey: ["courts"],
        queryFn: async () => {
            const res = await axiosInstance.get("/courts");
            return res.data;
        }
    });

    if (isLoading) return <LoadingSpinner />;
    if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

    // Pagination Logic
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
                        currentCourts.map(court => (
                            <CourtsCard key={court._id} court={court} />
                        ))
                    ) : (
                        <p className="text-center col-span-full">No courts found.</p>
                    )
                }
            </div>

            {courts.length > courtsPerPage && (
                <div className="mt-10">
                    <Pagination
                        itemsPerPage={courtsPerPage}
                        totalItems={courts.length}
                        paginate={paginate}
                        currentPage={currentPage}
                    />
                </div>
            )}
        </div>
    );
};

export default CourtsPage;
