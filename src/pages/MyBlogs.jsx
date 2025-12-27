import { useEffect, useState } from "react"
import api from "../utils/axios"
import Card from "../components/Card"
import Headers from "../components/Headers"
import Fotters from "../components/Fotters"
import { useDarkmode } from "../stores/DarkModeStore";

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const {isDarkmodeActive} = useDarkmode()

  useEffect(() => {
    const getMyBlogs = async () => {
      try {
        const { data } = await api.get("/user/me")

        setBlogs(data || [])
      } catch (err) {
        console.error(err)
      }
    }

    getMyBlogs()
  }, [])

  return (
    <div className={isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}>
      <Headers />

      <div className="grid grid-cols-4 gap-5 p-5">
        {blogs.map(blog => (
          <Card key={blog._id} product={blog} />
        ))}
      </div>

      <Fotters />
    </div>
  )
}

export default MyBlogs
