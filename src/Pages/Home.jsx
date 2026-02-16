import { useEffect, useState } from "react"
import Card from "../components/Card"
import Navbar from "../components/Navbar"
import axios from "axios"

function Home() {
    const [blogs, setBlogs] = useState([])
    const [loading, setLoading] = useState(true)
    
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await axios.get(`${import.meta.env.VITE_API_URL}/`)
                setBlogs(response.data.data)
            } catch (error) {
                console.error("Error fetching blogs:", error)
                alert("Failed to fetch blogs")
            } finally {
                setLoading(false)
            }
        }
        
        fetchBlogs()
    }, []) // Empty dependency array means this runs once on mount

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
            <div className="flex flex-wrap justify-center gap-4 p-4">
                {blogs.length > 0 ? (
                    blogs.map((blog) => (
                        <Card key={blog._id} blog={blog} />
                    ))
                ) : (
                    <p className="text-center text-gray-500 mt-10">No blogs found</p>
                )}
            </div>
        </>
    )
}

export default Home