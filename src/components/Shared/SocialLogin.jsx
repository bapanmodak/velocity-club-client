import { FcGoogle } from 'react-icons/fc';
import { useLocation, useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth';
import useAxios from '../../hooks/useAxios';


const SocialLogin = () => {

  const { signInGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const axiosInstance = useAxios();

  const handleGoogleSignIn = () => {
    signInGoogle()
      .then(async (result) => {
        const user = result.user;
        // update userinfo in the database
        const userInfo = {
          email: user.email,
          role: "user", // default role 
          created_at: new Date().toISOString(),
          last_log_in: new Date().toISOString()
        }

        const res = await axiosInstance.post("/users", userInfo);
        console.log("user update info", res.data);

        navigate(from)
      })
      .catch(error => console.log(error))
  }


  return (
    <div className="mt-6 w-full text-center">
      <button
        onClick={handleGoogleSignIn}
        className="flex items-center justify-center gap-3 w-full border border-gray-300 px-4 py-2 rounded hover:bg-gray-100 transition"
      >
        <FcGoogle size={24} />
        <span className="text-sm font-medium">Continue with Google</span>
      </button>
    </div>
  );
};

export default SocialLogin;
