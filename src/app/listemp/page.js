"use client"
import Link from "next/link"
import { useEffect,useState } from "react"
import axios from 'axios'
import { useRouter } from "next/navigation"

const ListEmployee=()=>{
   
    const[employees,setEmployees]=useState([])
    const router=useRouter()
   
    const gotoview=(id)=>{
        router.push('/detailsemp/'+id)
    }
   
    useEffect(()=>{
        axios.get("http://localhost:8080/employees")
        .then((response)=>setEmployees(response.data))
        .catch((errmsg)=>{ console.log(errmsg)})
    },[])

    return(
        <div style={{width:'800px',margin:'auto'}}>
             <br/><br/>
              <div style={{textAlign:'center'}}>
                <Link href='/addemp'>
                <button type="button" class="btn btn-info"  style={{fontSize:'25px'}} >Add New Employee</button>
                </Link>
            </div>
            <br/>
             <div class="card p-4 shadow">
            <h2 style={{textAlign:'center'}}>Registered Employee Data</h2>
            <br/>
            <table class="table table-striped table-hover">
                <thead  style={{fontSize:'25px',textAlign:'center'}}>
                    <tr>
                        <th>NAME</th><th>SALARY</th><th>ACTIONS</th>
                    </tr>
                </thead>
                <tbody  style={{fontSize:'20px',textAlign:'center'}}>
                {
                    employees && employees.map((emp)=>(
                        <tr key={emp.id}>
                            <td>{emp.name}</td>
                            <td>{emp.salary}</td>
                            <td>  
                                 <button type="button" class="btn btn-success" onClick={()=>{gotoview(emp.id)}}>Details</button>
                             </td>
                        </tr>  
                    ))
                }
                </tbody>
            </table>
            </div>
            <br/><br/>
        </div>
    );
}

export default ListEmployee