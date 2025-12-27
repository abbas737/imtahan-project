import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../utils/axios";
import Card from "../components/Card";
import Headers from "../components/Headers";
import Fotters from "../components/Fotters";
import { useDarkmode } from "../stores/DarkModeStore";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const {isDarkmodeActive} = useDarkmode()

  const [searchParams] = useSearchParams(); 
  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";

  const getBlogs = async () => {
    try {
      let url = `?page=${page}`;
      if (category) url += `&category=${category}`;
      if (search.length >= 3) url += `&search=${search}`;

     const { data } = await api.get(`${url}`);

      if (Array.isArray(data.blogs)) {
        setBlogs(prev =>
          page === 1 ? data.blogs : [...prev, ...data.blogs]
        );
        setHasMore(page < data.totalPages); 
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    setBlogs([]);
    setPage(1);
  }, [category, search]);

  useEffect(() => {
    getBlogs();
  }, [page, category, search]);

  return (
    <div className={isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}>
      <Headers />
      <div className="grid grid-cols-4 gap-5 p-5">
        {blogs.map((blog, index) => (
          <div key={blog._id} className={index === 0 ? "col-span-4" : ""}>
            <Card product={blog} />
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="flex justify-center my-10">
          <button
            onClick={() => setPage(prev => prev + 1)}
            className="px-6 py-3 border text-[#696A75] rounded-lg"
          >
            View more
          </button>
        </div>
      )}
      <Fotters />
    </div>
  );
};

export default Blogs;
