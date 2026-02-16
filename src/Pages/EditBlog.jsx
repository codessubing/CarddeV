import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"

function EditBlog() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [data, setData] = useState({
        title: "", 
        subtitle: "", 
        description: "", 
        image: null
    })
    const [loading, setLoading] = useState(true)

    const handleChange = (e) => {
        const { name, value, files } = e.target 
        
        if (name === "image") {
            setData({
                ...data, 
                image: files[0]
            })
        } else {
            setData({
                ...data, 
                [name]: value
            })
        }
    }

    // Move fetchSingleBlog INSIDE useEffect
    useEffect(() => {
        const fetchSingleBlog = async () => {
            try {
                const response = await axios.get("https://react-backend-bstb.onrender.com/blog/" + id)
                if (response.status === 200) {
                    setData({
                        title: response.data.data.title, 
                        description: response.data.data.description, 
                        subtitle: response.data.data.subtitle, 
                        image: null
                    })
                } else {  
                    alert("Something went wrong")
                }
            } catch (error) {
                console.error("Error fetching blog:", error)
                alert("Failed to fetch blog")
            } finally {
                setLoading(false)
            }
        }
        
        fetchSingleBlog()
    }, [id]) // Add id as dependency

    const editBlog = async (e) => {
        e.preventDefault()
        
        const formData = new FormData()
        formData.append("title", data.title)
        formData.append("subtitle", data.subtitle)
        formData.append("description", data.description)
        if (data.image) {
            formData.append("image", data.image)
        }
        
        try {
            const response = await axios.patch(
                "https://react-backend-bstb.onrender.com/blog/" + id, 
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )
            
            if (response.status === 200) {
                navigate("/blog/" + id)
            } else {
                alert("Something went wrong")
            }
        } catch (error) {
            console.error("Error editing blog:", error)
            alert("Failed to edit blog")
        }
    }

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

    console.log(data)
    
    return (
        <>
            <Navbar />
            <div className="mx-14 mt-10 border-2 border-blue-400 rounded-lg">
                <div className="mt-10 text-center font-bold">Wanna edit blog?</div>
                <div className="mt-3 text-center text-4xl font-bold">Edit Blog</div>
                
                <form onSubmit={editBlog} encType="multipart/form-data">
                    <div className="p-8">
                        <div className="flex gap-4">
                            <input 
                                type="text" 
                                name="title" 
                                className="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm" 
                                placeholder="Title *" 
                                onChange={handleChange} 
                                value={data.title}  
                                required
                            />

                            <input 
                                type="text" 
                                name="subtitle" 
                                className="mt-1 block w-1/2 rounded-md border border-slate-300 bg-white px-3 py-4 shadow-sm placeholder:font-semibold placeholder:text-gray-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm" 
                                placeholder="Subtitle *" 
                                onChange={handleChange} 
                                value={data.subtitle}   
                                required
                            />
                        </div>
                        
                        <div className="my-6">
                            <input 
                                type="file" 
                                name="image" 
                                className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-4 shadow-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm"  
                                onChange={handleChange}
                                accept="image/*"
                            />
                            <p className="text-sm text-gray-500 mt-1">Leave empty to keep current image</p>
                        </div>
                        
                        <div className="mb-6">
                            <textarea 
                                name="description" 
                                rows="6" 
                                className="w-full rounded-md border border-slate-300 bg-white px-3 py-4 shadow-sm placeholder:font-semibold placeholder:text-gray-500 text-gray-700 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 sm:text-sm" 
                                onChange={handleChange} 
                                value={data.description} 
                                placeholder="Description *"
                                required
                            />
                        </div>
                        
                        <div className="text-center">
                            <button 
                                type="submit"
                                className="cursor-pointer rounded-lg bg-blue-700 px-8 py-4 text-sm font-semibold text-white hover:bg-blue-800 transition-colors duration-200"
                            >
                                Update Blog
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default EditBlog