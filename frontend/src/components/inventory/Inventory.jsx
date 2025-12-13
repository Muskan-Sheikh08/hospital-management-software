import React from 'react'
import { RiDeleteBinFill } from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";



const Inventory = () => {
  return (
    <div className='bg-white shadow-lg '>
      <div className='d-flex justify-content-between align-items-center  m-3 p-2 '>
        <h5>MEDICINE INVENTORY</h5>
      <button className='btn btn-primary'>
        + Add Product
      </button>
      </div>
<hr />


<div className="m-2 ">
<div className="row align-items-center g-3 mt-3">

  {/* Search Bar */}
  <div className="col-auto">
    <input 
      type="text"
      className="form-control"
      placeholder="Search ..."
      style={{ width: "250px" }}
    />
  </div>

  {/* Product Type */}
  <div className="col-auto">
    <select className="form-select">
      <option>Product Type</option>
      <option>Tablet</option>
      <option>Syrup</option>
      <option>Cream</option>
      <option>Inhaler</option>
      <option>Capsule</option>
    </select>
  </div>

{/* In stock */}
 <div className="col-auto">
    <select className="form-select">
      <option>In Stock</option>
      <option>In Stock</option>
      <option>Out of Stock</option>
    </select>
  </div>

{/* expiry date */}
  <div className="col-auto">
    <input 
      type="text"
      className="form-control"
    required 
    placeholder='Expiry Date'
    />
  </div>

{/* Manufacturer */}
 <div className="col-auto">
    <select className="form-select">
      <option>Manufracturer</option>
      <option>John's health Care</option>
      <option>Patrikson Pvt Ltd</option>
      <option>David's Ltd</option>
      <option>Johnson & Johnson</option>
      <option>Mickel's Lab</option>
      <option>Joe's industries</option>
    </select>
  </div>

</div>
</div>

<div className='p-4'>
<table class="table table-hover">
  <thead>
    <tr>
      
      <th scope="col"><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Product name </th>
      <th scope="col">Type</th>
      <th scope="col">Price</th>
      <th scope="col">In Stock</th>
      <th scope="col">Expiry Date</th>
      <th scope="col">Manufracturer</th>
      <th scope="col">User Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Albuterol</td>
      <td>Inhaler</td>
      <td>$28.55</td>
      <td>100 pcs</td>
      <td>01 Jun 2024</td>
      <td>John's health Care</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr>

    <tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Amoxicillin 250mg</td>
      <td>Tablet</td>
      <td>$40.55</td>
      <td>28 pcs</td>
      <td>21 Jul 2023</td>
      <td>Patrikson Pvt Ltd </td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr><tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Aspirin 300mg</td>
      <td>Tablet</td>
      <td>$28.55</td>
      <td>190 pcs</td>
      <td>01 Jun 2024</td>
      <td>David's Ltd</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr><tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Benadryl 500ml</td>
      <td>Syrup</td>
      <td>$77.55</td>
      <td>80 btl</td>
      <td>25 Apr 2025</td>
      <td>Johnson & Johnson</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr><tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Bufexamac 100g</td>
      <td>Cream</td>
      <td>$70.55</td>
      <td>100 pcs</td>
      <td>01 Jan 2024</td>
      <td>Mickel's Lab</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr><tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Cefixime 300mg</td>
      <td>Capsule </td>
      <td>$28.55</td>
      <td>100 pcs</td>
      <td>01 Jun 2024</td>
      <td>David's Ltd</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr><tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Albuterol</td>
      <td>Inhaler</td>
      <td>$28.55</td>
      <td>100 pcs</td>
      <td>01 Jun 2024</td>
      <td>John's health Care</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr>
    <tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>KZ Soap 250g</td>
      <td>Soap</td>
      <td>$250.55</td>
      <td>55 pcs</td>
      <td>03 Feb 2024</td>
      <td>John's health Care</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr>
    <tr>
      <td><input class="form-check-input" type="checkbox" />
  <label  class="form-check-label" >
  </label>Paracetamol 250g</td>
      <td>Tablet</td>
      <td>$250.55</td>
      <td>200 pcs</td>
      <td>03 Sep 2024</td>
      <td>Joe's industriesS</td>
       <td ><button className='btn  mx-1'><FaRegEdit size={20}/></button>
            <button className='btn mx-1'><FaPlus/></button>
            <button className='btn  mx-1'><RiDeleteBinFill/></button>
            </td>
    </tr>
    
  </tbody>
</table>
</div>
    </div>
  )
}

export default Inventory
