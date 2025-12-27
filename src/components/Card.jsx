import { Link, useNavigate } from "react-router-dom"

const Card = ({ product }) => {
  const navigate = useNavigate() 

  const goToAuthor = (e) => {
    e.stopPropagation()        // event-in yuxari elementlere oturulmesinin qarsisini alan metoddur.
    e.preventDefault()         // event-in default davranisini dayandirir meselen link acilmasi kimi 
    navigate(`/author/${product.user._id}`)
  }

  return (
    <Link
      to={`/product-details/${product._id}`} className="min-w-[300px] w-full block hover:scale-[1.02] transition">
      <div className="border border-gray-300 p-4 rounded-lg shadow-lg">

        <img
          className="w-full h-[200px] object-contain mb-4"
          src={product.image || product.images?.[0]}
          alt=""
        />

        <span className="bg-gray-200 text-[#4B6BFB] py-1 px-3 rounded-2xl">
          {product.category}
        </span>

        <h2 className="text-2xl font-semibold mt-3">
          {product.title}
        </h2>

        
       
        <div className="flex gap-2">
           <p
          onClick={goToAuthor}
          className="my-2 text-sm text-blue-600 hover:underline cursor-pointer w-fit"
        >
        {product.user?.email}
        </p>
        <p className="text-sm my-2 w-fit">  
          {product.createdAt?.split("T")[0]}                            
         </p>                   
        </div>
        

      </div>
    </Link>
  )
}

export default Card
