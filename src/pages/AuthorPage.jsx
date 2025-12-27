import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";  
import Headers from "../components/Headers";
import Fotters from "../components/Fotters";
import api from "../utils/axios";
import { useDarkmode } from "../stores/DarkModeStore";

const AuthorPage = () => {
  const { id } = useParams(); 
  const [authorEmail, setAuthorEmail] = useState("");
  const [blogs, setBlogs] = useState([]);
  const {isDarkmodeActive} = useDarkmode()

  useEffect(() => {
    const fetchAuthorBlogs = async () => {
      try {
        const { data } = await api.get(`/user/${id}`); 
        if (Array.isArray(data) && data.length > 0) {
          setBlogs(data);
          setAuthorEmail(data[0].user?.email || "Unknown");
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchAuthorBlogs();
  }, [id]);

  return (
    <div className={isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}>
      <Headers />

     
      <div className="w-full bg-[#F6F6F7] py-5 flex justify-center items-center">
        <p className="text-lg font-semibold text-black">{authorEmail}</p>
        
      </div>

      
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold mb-5">Latest Posts</h2>
        {blogs.length === 0 ? (
          <p className="text-gray-500">No posts found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogs.map((blog) => (
              <Link
                key={blog._id}
                to={`/product-details/${blog._id}`} 
                className="border border-gray-300 rounded-lg p-4 shadow-lg hover:scale-[1.02] transition"
              >
                
                <img                
                  src={blog.image ? blog.image : blog.images?.[0]}
                  alt={blog.title}
                  className="w-full h-48 object-cover mb-3 rounded"
                />
                <span className="bg-gray-200 text-[#4B6BFB] py-1 px-3 rounded-2xl">{blog.category}</span>
                <h4 className="text-lg font-semibold">{blog.title}</h4>
                 <div className="flex gap-2 text-sm mt-2">
                  <p>{blog.user?.email}</p>
                  <p>{blog.createdAt?.split("T")[0]}</p>                            
                 </div>
                
              </Link>
            ))}
          </div>
        )}
      </div>

      <Fotters />
    </div>
  );
};

export default AuthorPage;
