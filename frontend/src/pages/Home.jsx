import { useEffect, useState } from "react"
import { Link } from "react-router"
import api from "../api/api";
import moment from 'moment';
import * as bootstrap from 'bootstrap';

const Home = () => {

  const [isLoading,setIsLoading] = useState(false);
  const [allpost,setAllPost] = useState([]);
  const [deleteId,setDeleteId] = useState(0);

  useEffect(()=>{
    getAllpost();
  },[]);

  const getAllpost = async  () => {
    setIsLoading(true);
      try {
        const response = await api.get('/get-all-post');
        setAllPost(response.data.allpost);
        console.log(response);
      } catch (error) {
          console.log(error);
      } finally {
          setIsLoading(false);
      }
  };

 const deletemodal = (id) => {
      setDeleteId(id);
      alert(id);
 };

 const deletepost = async () => {
     const response = await api.post('/delete-post', {deleteId});
     getAllpost();
     const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
     modal.hide();
 };

  return (
    <div className="bg-light min-vh-100">

      <div className="container py-5">
        
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12 text-center">
            <h1 className="fw-bold">Post Management System</h1>
            <p className="text-muted">Manage your posts efficiently</p>
          </div>
        </div>

        {/* Card */}
        <div className="card shadow-sm border-0 rounded-3">
          
          {/* Card Header */}
          <div className="card-header bg-white d-flex justify-content-between align-items-center border-bottom">
            <h5 className="mb-0 fw-semibold">All Posts</h5>
            <Link to="/create-new-post" className="btn btn-primary btn-sm">
              <i className="fas fa-plus me-2"></i> Create New
            </Link>
          </div>

          {/* Table */}
          <div className="card-body">
            {isLoading ? <center>Loading...</center> :
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>

                <tbody >
                  {allpost.map((item,index)=>(
  
                  <tr key={item.id}>
                    <td>{index+1}</td>
                    <td>
                      <Link to="#" className="text-decoration-none fw-medium">
                        {item.title}
                      </Link>
                    </td>
                    <td>{item.author}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {item.category}
                      </span>
                    </td>
                    <td>
                      {item.status==="Published" ?
                      <span className="badge bg-success">
                        {item.status}
                      </span> 
                      : item.status==="Draft" ?
                       <span className="badge bg-danger">
                        {item.status}
                      </span> 
                      : 
                       <span className="badge bg-warning">
                        {item.status}
                      </span> 
                      }
                    </td>
                    <td>{moment(item.created_at).format('MMM D, YYYY h:mm A')}</td>
                    <td className="text-center">
                      <Link to={`/edit-post/${item.id}`} className="btn btn-sm btn-outline-primary me-2">
                        <i className="fas fa-edit"></i>
                      </Link>
                      <button 
                        className="btn btn-sm btn-outline-danger" onClick={()=>deletemodal(item.id)}
                        data-bs-toggle="modal"
                        data-bs-target="#deleteModal"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                   ))}
                </tbody>

              </table>
            </div>
}
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <div 
        className="modal fade" 
        id="deleteModal" 
        tabIndex="-1" 
        aria-labelledby="deleteModalLabel" 
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content rounded-3">

            <div className="modal-header bg-danger text-white">
              <h5 className="modal-title" id="deleteModalLabel">
                Confirm Deletion
              </h5>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              Are you sure you want to delete this post? 
              <br />
              <small className="text-muted">
                This action cannot be undone.
              </small>
            </div>

            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button 
                type="button" 
                className="btn btn-danger"
                onClick={deletepost}
                id="confirm-delete"
              >
                Delete
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

export default Home