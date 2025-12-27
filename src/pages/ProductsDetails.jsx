import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import api from "../utils/axios"
import Headers from "../components/Headers"
import Fotters from "../components/Fotters"
import { useDarkmode } from "../stores/DarkModeStore";

const BlogDetails = () => {
    const [blogDetails, setBlogDetails] = useState(null)
    const { id } = useParams()
    const {isDarkmodeActive} = useDarkmode()

    const getBlogDetails = async () => {
        try {
            const { data, statusText } = await api.get(
                `https://ilkinibadov.com/api/b/blogs/blog/${id}`
            )

            if (statusText === "OK") {
                setBlogDetails(data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getBlogDetails()
    }, [id])

    if (!blogDetails) return null

    return (
        <div className={ isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}>
            
            
            <div className="w-full flex justify-center py-5">
                <Headers />
            </div>

            
            <div className="w-full flex justify-center p-10">
                <div className="max-w-3xl flex flex-col gap-4">

                    <span className="bg-gray-200 text-[#4B6BFB] py-1 px-3 rounded-2xl w-fit">
                        {blogDetails.category}
                    </span>

                    <h1 className="text-3xl font-bold">
                        {blogDetails.title}
                    </h1>

                    
                        <div className="flex gap-2 text-sm">
                            <p>{blogDetails.user?.email}</p>
                            <p>{blogDetails.createdAt?.split("T")[0]}</p>                            
                        </div>
                   

                    <img src={blogDetails.image}alt={blogDetails.title}className="w-full rounded-lg"/>
                        
                    <p className="text-lg leading-relaxed">
                        {blogDetails.description}
                    </p>
                </div>
            </div>
            <Fotters />
        </div>
    )
}

export default BlogDetails
