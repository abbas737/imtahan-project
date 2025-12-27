import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../utils/axios"
import { Logo } from "../images/imageExport"
import { useDarkmode } from "../stores/DarkModeStore";

const Fotters = () => {
    const [categories, setCategories] = useState([])
     const {isDarkmodeActive} = useDarkmode()

    const getCategories = async () => {
        try {
            const { data, statusText } = await api.get("/categories") 
            if (statusText === "OK") setCategories(data || [])
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => { getCategories() }, [])

    return (
        <footer className={`w-full bg-[#F6F6F7] mt-10 ${isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}`}>
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                
                <div className="">
                    <h1 className="font-bold mb-3 ">About</h1>
                    <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <p className="mt-10">Email : info@jstemplate.net</p>
                    <p>Phone : 880 123 456 789</p>
                </div>

                
                <div className="md:ml-auto ">
                    <h1 className="font-bold mb-3">Quick Link</h1>
                    <ul className="flex flex-col gap-2 text-sm">
                        <li><Link to="/" className="hover:text-black">Home</Link></li>
                        <li><Link to="/write-blog" className="hover:text-black">Write a Blog</Link></li>
                        <li><Link to="/my-blogs" className="hover:text-black">My Blogs</Link></li>
                        <li><Link to="/contact" className="hover:text-black">Contact</Link></li>
                    </ul>
                </div>

                
                <div className="md:ml-12 text-black">
                    <h1 className="font-bold mb-3">Category</h1>
                    <ul className="flex flex-col gap-2 text-sm">
                        {Array.isArray(categories) && categories.map(cat => (
                            <li key={cat}>
                                <Link to={`?category=${cat}`} className="hover:text-black">{cat}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            <div className="border-t py-6 text-sm text-gray-600 p-5 flex ">
                <div className="flex-col">
                <img src={Logo} alt="" className="mb-2" />
                <p>© JS Template 2023. All Rights Reserved.</p>                                   
                </div>
                 
                <div className=" flex justify-center items-center gap-5 p-5 ml-172">
                    <p>Terms of Use</p>
                    <p>Privacy Policy</p>
                    <p>Cookie Policy</p>
                </div>
            </div>
        </footer>
    )
}

export default Fotters
