import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import axios from "axios"
import { Link, useNavigate, useParams } from "react-router-dom"

function SingleBlog() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [blog, setBlog] = useState({})
    const [loading, setLoading] = useState(true)
    
    useEffect(() => {
        const fetchSingleBlog = async () => {
            try {
                setLoading(true)
                const response = await axios.get("https://react-backend-xyu2.onrender.com/blog/" + id)
                setBlog(response.data.data)
            } catch (error) {
                console.error("Error fetching blog:", error)
                alert("Failed to fetch blog post")
            } finally {
                setLoading(false)
            }
        }
        
        fetchSingleBlog()
    }, [id])

    const deleteGarneFunction = async () => {
        if (window.confirm("Are you sure you want to delete this blog?")) {
            try {
                const response = await axios.delete("https://mern3-node.onrender.com/blog/" + id)
                if (response.status === 200) {
                    alert("Deleted successfully")
                    navigate("/")
                } else {
                    alert("Something went wrong")
                }
            } catch (error) {
                console.error("Error deleting blog:", error)
                alert("Failed to delete blog")
            }
        }
    }
    
    // Show loading state
    if (loading) {
        return (
            <>
                <Navbar />
                <div className="flex justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
                </div>
            </>
        )
    }
    
    return (
        <>
            <Navbar />
            <div className="bg-gray-100 dark:bg-gray-800 py-8">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row -mx-4">
                        <div className="md:flex-1 px-4">
                            <div className="h-[460px] rounded-lg bg-gray-300 dark:bg-gray-700 mb-4">
                                <img 
                                    className="w-full h-full object-cover" 
                                    src={blog.image || "https://via.placeholder.com/600x400"} 
                                    alt={blog.title || "Blog image"} 
                                />
                            </div>
                            <div className="flex -mx-2 mb-4">
                                <div className="w-1/2 px-2">
                                    <Link to={`/edit/${blog._id}`}>
                                        <button className="w-full bg-gray-900 dark:bg-gray-600 text-white py-2 px-4 rounded-full font-bold hover:bg-gray-800 dark:hover:bg-gray-700">
                                            Edit me
                                        </button>
                                    </Link>
                                </div>
                                <div className="w-1/2 px-2">
                                    <button 
                                        className="w-full bg-gray-200 dark:bg-red-700 text-gray-800 dark:text-white py-2 px-4 rounded-full font-bold hover:bg-gray-300 dark:hover:bg-red-800" 
                                        onClick={deleteGarneFunction}
                                    >
                                        Delete me
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="md:flex-1 px-4">
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                                {blog.title || "Untitled"}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                                {blog.subtitle || ""}
                            </p>
                            <div>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
                                    {blog.description || ""}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SingleBlog