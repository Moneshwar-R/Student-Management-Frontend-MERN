import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getStudents } from "../api"


const StudentList=()=>{
    const [students,setStudents]=useState([])
    const loadStudents=()=>{
        getStudents().then(res=>{
            setStudents(res.data)
        })
    }
    useEffect(()=>{
        loadStudents()
    },[])
    return(
        <>
            <h1>Student List</h1>
            <Link to="/add">Add Student</Link>
            <table border="1" >
                <thead>
                    <tr>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.map((student)=>{
                            return(
                            <tr key={student.rollno}>
                                <td>{student.rollno}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                            </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </>
   )
}
export default StudentList;