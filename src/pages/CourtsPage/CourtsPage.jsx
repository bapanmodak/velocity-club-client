// import React, { useState, useMemo } from 'react';
// import CourtsCard from './CourtsCard';
// import Pagination from '../../components/Shared/Pagination';
// import { useQuery } from '@tanstack/react-query';
// import useAxios from '../../hooks/useAxios';
// import { LoadingSpinner } from '../../components/Shared/LoadingSpinner';

// const CourtsPage = () => {
//     const [currentPage, setCurrentPage] = useState(1);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [sortOrder, setSortOrder] = useState("");
//     const courtsPerPage = 12;
//     const axiosInstance = useAxios();

//     const { data: courts = [], isLoading, error } = useQuery({
//         queryKey: ["courts"],
//         queryFn: async () => {
//             const res = await axiosInstance.get("/courts");
//             return res.data;
//         }
//     });

//     const filteredAndSortedCourts = useMemo(() => {
//         let filtered = courts;

//         if (searchTerm) {
//             filtered = courts.filter(court =>
//                 court.name.toLowerCase().includes(searchTerm.toLowerCase())
//             );
//         }

//         if (sortOrder === 'asc') {
//             return filtered.slice().sort((a, b) => a.pricePerSession - b.pricePerSession);
//         } else if (sortOrder === 'desc') {
//             return filtered.slice().sort((a, b) => b.pricePerSession - a.pricePerSession);
//         }

//         return filtered;
//     }, [courts, searchTerm, sortOrder]);

//     if (isLoading) return <LoadingSpinner />;
//     if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

//     const indexOfLastCourt = currentPage * courtsPerPage;
//     const indexOfFirstCourt = indexOfLastCourt - courtsPerPage;
//     const currentCourts = filteredAndSortedCourts.slice(indexOfFirstCourt, indexOfLastCourt);

//     const paginate = (pageNumber) => setCurrentPage(pageNumber);

//     return (
//         <div className="bg-gray-100 min-h-screen px-4 py-8">
//             <h1 className="text-3xl font-bold text-center mb-8">Available Courts</h1>

//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
//                 {/* Search Input */}
//                 <input
//                     type="text"
//                     placeholder="Search courts by name..."
//                     className="w-full md:w-1/3 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
//                     value={searchTerm}
//                     onChange={(e) => {
//                         setSearchTerm(e.target.value);
//                         setCurrentPage(1);
//                     }}
//                 />

//                 {/* Sort Dropdown */}
//                 <select
//                     className="w-full md:w-1/4 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
//                     value={sortOrder}
//                     onChange={(e) => {
//                         setSortOrder(e.target.value);
//                         setCurrentPage(1);
//                     }}
//                 >
//                     <option value="">Sort by Price</option>
//                     <option value="asc">Price: Low to High</option>
//                     <option value="desc">Price: High to Low</option>
//                 </select>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {
//                     currentCourts.length > 0 ? (
//                         currentCourts.map(court => (
//                             <CourtsCard key={court._id} court={court} />
//                         ))
//                     ) : (
//                         <p className="text-center col-span-full">No courts found.</p>
//                     )
//                 }
//             </div>

//             {filteredAndSortedCourts.length > courtsPerPage && (
//                 <div className="mt-10">
//                     <Pagination
//                         itemsPerPage={courtsPerPage}
//                         totalItems={filteredAndSortedCourts.length}
//                         paginate={paginate}
//                         currentPage={currentPage}
//                     />
//                 </div>
//             )}
//         </div>
//     );
// };

// export default CourtsPage;