import React from 'react';


const UpdatedUser = () => {
    return (  
         <div className='w-full d-flex vh-100 bg-primary justify-content-center'>
      <div className='w-150 bg-white rounded p-3'>
        <form>
          <h2>Update User</h2>
          <div className='mb-2'>
            <label htmlFor="name">Name</label>
            <input 
              type="text" 
              id="name"
              placeholder='Enter Name' 
              className='form-control'
            />
          </div>
          <div className='mb-2'>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email"
              placeholder='Enter Email' 
              className='form-control'
            />
          </div>
          <div className='mb-2'>
            <label htmlFor="age">Age</label>
            <input 
              type="text" 
              id="age"
              placeholder='Enter Age' 
              className='form-control'
            />
          </div>
          <button className='inline bg-yellow btn btn-success'>Update</button>
        </form>
      </div>
    </div>
    );
}
 
export default UpdatedUser;