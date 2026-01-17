
"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

  const EditEmployee = () => {
  const [n,setName]=useState('')
  const [s,setSalary]=useState(0)
 
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const [employees,setEmployees]=useState([])
   useEffect(()=>{
           axios.get("http://localhost:8080/employees/"+id)
            .then((response)=> setEmployees(response.data))
            .catch((errmsg)=>{console.log(errmsg)})
    },[id])

    const handleSubmit=(e)=>{
        e.preventDefault()
        const emp={name:n,salary:s}
        axios.put("http://localhost:8080/employees/"+id,emp)
        .then((response)=>alert('Saved'))
        .catch((errmsg)=>{console.log(errmsg)})
    }
    return(
        <div style={{width:'800px',margin:'auto'}}>
                <br/><br/>
            <div style={{textAlign:'center'}}>
                <Link href='/listemp'>
                    <button style={{fontSize:'25px'}} class='btn btn-primary'>View Employee</button>
                </Link>
            </div>
             <br/><br/>
            <div class="card p-4 shadow">
               <h2 style={{textAlign:'center'}}>Employee Modification</h2>
            <form onSubmit={handleSubmit}>
            <div class="mb-3">
                <label>Enter Name</label>
                <input class="form-control" type="text" name="n" onChange={(e)=>{setName(e.target.value)}} value={n}/>
            </div>
            <div class="mb-3">
                <label>Enter Salary</label>
                <input class="form-control" type="number" name="s" onChange={(e)=>{setSalary(e.target.value)}} value={s}/>
            </div>
            <div class="mb-3" style={{textAlign:'center'}}>
                <input type="submit" value="Update" class="btn btn-success" style={{fontSize:'20px'}}/>&nbsp;&nbsp;
                <input type="reset" class="btn btn-danger" style={{fontSize:'20px'}}/>
            </div>
            </form>
            </div>
            <br/><br/>
        </div>
    );
}
export default EditEmployee