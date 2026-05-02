import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router"
import api from "../api/api";

const EditPost = () => {

    const {id} = useParams();
    const navigate = useNavigate();
    const [isSubmitting,setIsSubmitting] = useState(false);
    const [errors,setErrors] = useState();

    useEffect(()=>{
        getPostById();
    },[]);

    const getPostById = async () => {
       const response = await api.get(`/post-by-id/${id}`);  
       setFormData({
          title: response.data.title || "",
          author: response.data.author || "",
          category: response.data.category || "",
          status: response.data.status || "",
          content: response.data.content || "",
          id: id
       });
    };

    const [formData, setFormData] = useState({
          'title' : "",
          'author' : "",
          'category' : "",
          'status' : "",
          'content' : "",
    });

   const handleChange = (e) => {
       const {name, value} = e.target;
       setFormData((prev)=>({...prev, [name]: value}));
   };

   const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await api.post(`/edit-post`, formData);
            navigate('/');
        } catch (error) {
             if(error.response.status===422){
                setErrors(error.response.data.message);
             }else{
                  setErrors("Something went wrong");
             }
        } finally {
            setIsSubmitting(false);
        }
   };

  return (
    <div>

        <div className="container py-5">
            <div className="row mb--4">
                <div className="col-12">
                    <h1 className="display-4">Update Post</h1>
                    <nav aria-label="breadcrumb">
                       <ol className="breadcrumb">
                          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                          <li className="breadcrumb-item active">Create Post</li>
                       </ol>
                    </nav>
                </div>
            </div>
      {errors && 
      <div className="alert alert-danger">{errors}</div>
      }
        <div className="card">
            <div className="card-header">
               <h5 className="mb-0">Post Details</h5>
            </div>
            <div className="card-body">
              <form id="post-form" onSubmit={handleSubmit}>
                  <div className="row mb-3">
                      <div className="col-md-6">
                          <label htmlFor="title" className="form-label">Title</label>
                          <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" id="title"/>
                      </div>
                      <div className="col-md-6">
                          <label htmlFor="author" className="form-label">Author</label>
                          <input type="text" 
                          name="author" onChange={handleChange} value={formData.author} className="form-control" id="author"/>
                      </div>
                  </div>
                  <div className="row mb-3">
                     <div className="col-md-6">
                         <label htmlFor="category" className="form-label">Category</label>
                         <select className="form-select" id="category" name="category" value={formData.category}  onChange={handleChange} >
                              <option value="">Select Category</option>
                              <option value="Web Development">Web Development</option>
                              <option value="Programming">Programming</option>
                              <option value="Design">Design</option>
                              <option value="Marketing">Marketing</option>
                              <option value="Business">Business</option>
                         </select>
                     </div>
                     <div className="col-md-6">
                        <label htmlFor="status" className="form-label">Status</label>
                        <select className="form-select" id="status" name="status" value={formData.status} onChange={handleChange} >
                            <option value="">Select Status</option>
                            <option value="Published">Published</option>
                            <option value="Draft">Draft</option>
                            <option value="Archived">Archived</option>
                        </select>
                     </div>
                  </div>
                  <div className="mb-3">
                      <label htmlFor="content" className="form-label">Content</label>
                      <textarea className="form-control" id="content" rows="8" name="content" value={formData.content} onChange={handleChange}></textarea>
                  </div>
                  <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                      <Link to="/" className="btn btn-secondary me-md-2">Cancel</Link>
                      {isSubmitting ? 
                        <button type="button" className="btn btn-primary">Saving...</button>
                        :
                        <button type="submit" className="btn btn-primary">Update Post</button>
                      }
                  </div>

              </form>
            </div>
        </div>

        </div>
    </div>
  )
}

export default EditPost
