
'use client'
import Link from "next/link"
import { useState } from "react"
import axios from 'axios'
const AddEmployee=()=>{
    const [name,setName]=useState('')
    const [salary,setSalary]=useState(0)

    const handleSubmit=(e)=>{
        e.preventDefault()
        const empobj={name:name,salary:parseInt(salary)}
        axios.post("http://localhost:8080/employees",empobj)
        .then((response)=>alert('Data Saved'))
        .catch((errmsg)=>{ console.log(errmsg)})
    }
    return(
        <div style={{width:'800px',margin:'auto'}}>
               <br/><br/>
           <div style={{textAlign:'center'}}>
                <Link href='/listemp'>
                <button type="button" class="btn btn-info" style={{fontSize:'25px'}} >View Employee</button>
                </Link>
            </div>  
               <br/><br/>
            <div class="card p-4 shadow">
          <h2 style={{textAlign:'center'}}>Employee Data Register</h2>
          <form onSubmit={handleSubmit} >
            <div class="mb-3">
                <label>Enter Name</label>
                <input type='text' class="form-control" value={name} onChange={(e)=>{setName(e.target.value)}}/>
            </div>
            <div class="mb-3">
                <label>Enter Salary</label>
                <input type='number' class="form-control" value={salary} onChange={(e)=>{setSalary(e.target.value)}}/>
            </div>
            <div class="mb-3" style={{textAlign:'center'}}>
               <input type='submit' value="Save" class="btn btn-success" style={{fontSize:'20px'}}/>&nbsp;&nbsp;
                <input type='reset' class="btn btn-danger" style={{fontSize:'20px'}}/>
            </div>
          </form>
          </div>
           <br/><br/>
        </div>
    )
}

export default AddEmployee
