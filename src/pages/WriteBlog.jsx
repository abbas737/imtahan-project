import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Headers from "../components/Headers"
import Fotters from "../components/Fotters"
import api from "../utils/axios"
import { useDarkmode } from "../stores/DarkModeStore";


const WriteBlog = () => {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
    const {isDarkmodeActive} = useDarkmode()


  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    image: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
  await api.post("", formData)
  navigate("/my-blogs") 
} catch (err) {
  console.error(err)
  alert("Blog yaradila bilmedi")
}

  }

  useEffect(() => {
  const getCategories = async () => {
    try {
      const { data } = await api.get("/categories")
      setCategories(data)
    } catch (err) {
      console.error(err)
    }
  }

  getCategories()
}, [])


  return (
    <div className={isDarkmodeActive ? "bg-white text-black" : "bg-slate-900 text-white"}>
      <Headers />

      <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Write a new blog</h1>

        {/* bu kodu chatgpt ile yazdim  */}
        <form onSubmit={handleSubmit} className="space-y-4"> {/* onSubmit={handleSubmit} nedir React-da form elementində istifadə olunur və form göndərildikdə (submit event) handleSubmit funksiyasını işə salır. */}
          {/* form nedir elementi istifadəçidən məlumat almaq və onu göndərmək üçün istifadə olunan strukturdur */}
          <input
            type="text"
            name="title"
            placeholder="Add title for blog"
            className="w-full border p-3 rounded"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full border p-3 rounded h-40"
            value={formData.description}
            onChange={handleChange}
            required
          />

        <select name="category" value={formData.category} onChange={handleChange} className="border p-3 rounded w-full">
        <option value="">Select category</option>
        {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>



         <input type="text" name="image" placeholder="Add thumbnail image" className="w-full border p-3 rounded" value={formData.image} onChange={handleChange} required/>
          
          {formData.image && (
            <img src={formData.image} alt="preview" className="w-full h-60 object-cover rounded"/>
          )}
          <button type="submit" className="bg-black text-white px-6 py-3 p-3 w-full rounded">Submit</button> 

        </form>
      </div>

      <Fotters />
    </div>
  )
}

export default WriteBlog
