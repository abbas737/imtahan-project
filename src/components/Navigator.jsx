import { Routes, Route, Navigate } from "react-router-dom"
import Products from "../pages/Products"
import ProductDetails from "../pages/ProductsDetails"
import NotFound from "../pages/NotFound"
import Login from "../pages/Login"
import Register from "../pages/Register"
import { useTokens } from "../stores/tokenStore"
import AuthorPage from "../pages/AuthorPage"
import WriteBlog from "../pages/WriteBlog"
import MyBlogs from "../pages/MyBlogs";

const Navigator = () => {
    const { accessToken } = useTokens()

    return (
        <Routes>
            
            <Route path="/" element={accessToken ? <Products /> : <Navigate to="/login" />} />
            <Route path="/login" element={accessToken ? <Navigate to="/" /> : <Login />} />
            <Route path="/register" element={accessToken ? <Navigate to="/" /> : <Register />} />
            <Route path="/product-details/:id" element={accessToken ? <ProductDetails /> : <Navigate to="/login" />} />
            <Route path="/my-blogs" element={<MyBlogs />} />
            <Route path="/author/:id" element={<AuthorPage />} />
            <Route path="/write-blog" element={<WriteBlog />} />


            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default Navigator
