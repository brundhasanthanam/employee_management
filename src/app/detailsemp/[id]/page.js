'use client'
import axios from "axios";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
const DetailsEmployee = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const [employees,setEmployees]=useState([])
   useEffect(()=>{
           axios.get("http://localhost:8080/employees/"+id)
            .then((response)=> setEmployees(response.data))
            .catch((errmsg)=>{console.log(errmsg)})
    },[id])

    const handledelete = () => {
    var conf = confirm("are you sure");
    if (conf) {
      axios
        .delete("http://localhost:8080/employees/"+ id)
        .then(() => {
          router.push("/listemp");
        })
        .catch((err) => {
          console.log(err);
        })
    }
  };

  const gotoedit = (id) => {
    router.push("/editemp/" + id);
  };
 
    return(
         <div style={{width:'800px',margin:'auto'}}>
               <br/><br/>
     
      <div className="card">
        <h1 style={{textAlign:'center'}}>Detailed View</h1>
        <br/>
        <header className="card-header">
          <h2 style={{fontSize:'25px',padding:'10px',color:'blueviolet'}}>{employees.name}</h2>
          <br/>
        </header>
        <section className="card-body">
            <p style={{fontSize:'25px'}}>Salary : {employees.salary}</p>
        </section>
        <footer className="card-footer">
           <Link href="/" className="btn btn-primary">
            Home
          </Link>&nbsp; &nbsp;
          <button
            type="button"
            onClick={() => {
              gotoedit(employees.id);
            }}
            className="btn btn-warning"
          >
            Edit
          </button> &nbsp; &nbsp;
          <button
            type="button"
            onClick={handledelete}
            className="btn btn-danger"
          >
            Delete
          </button> &nbsp; &nbsp;
        </footer>
      </div>
    </div>
    )

}

export default DetailsEmployee