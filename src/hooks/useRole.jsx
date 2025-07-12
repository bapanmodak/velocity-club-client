import { useQuery } from '@tanstack/react-query';
import UseAxiosSecure from './UseAxiosSecure';
import UseAuth from './UseAuth';


const useRole = () => {
    const { user, loading: authLoading } = UseAuth();
    const axiosSecure = UseAxiosSecure();

    const { data: role, isLoading: isRoleLoading } = useQuery({

        queryKey: ['role', user?.email],

        enabled: !authLoading && !!user?.email,

        queryFn: async () => {
            if (user?.email) {
                const res = await axiosSecure.get(`/users/role/${user.email}`);
                return res.data.role;
            }
            return null;
        }
    });

    return [role, isRoleLoading];
};

export default useRole;