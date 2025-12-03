import { useState,useEffect } from "react";
import axios from "axios";

function App(){
    const[form,setForm]=useState({name:" ",age :" ",id:"",dob:""})
    const[editingId,setEditingId]=useState(null)
    const[records,setRecords]=useState([])
    
    const fetchRecords=()=>{
        axios.get("http://localhost:8000/records")
        .then(res=>setRecords(res.data))

    }
    useEffect ( ()=>{
        fetchRecords();
    },[]);




}

