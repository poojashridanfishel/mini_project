import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({ name: "", age: "", id: "", dob: "" });
  const [records, setRecords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [currentPage,setCurrentPage]=useState(1)
  const recordsperpage = 5
  const indexoflastrecord=currentPage * recordsperpage
  const indexoffirstrecord= indexoflastrecord -recordsperpage
  const currentrecords=records.slice(indexoffirstrecord,indexoflastrecord)
  const totalpages=Math.ceil(records.length/recordsperpage)
  const handleNext=()=>{
    if( currentPage<totalpages){
    setCurrentPage(currentPage+1)
    }
  }
  const handlePrev=()=>{
    if(currentPage>1){
      setCurrentPage(currentPage-1)
    }
  }


  const fetchRecords = () => {
    axios.get("http://localhost:8000/records").then((res) => setRecords(res.data));
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:8000/submit", {
        name: form.name,
        age: Number(form.age),
        id: Number(form.id),
        dob: form.dob,
      })
      .then(() => {
        setForm({ name: "", age: "", id: "", dob: "" });
        fetchRecords();
      });
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8000/delete/${id}`).then(() => fetchRecords());
  };

  const handleEdit = (record) => {
    setForm({
      name: record.name,
      age: record.age,
      id: record.id,
      dob: record.dob,
    });
    setEditingId(record.id);
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:8000/update/${editingId}`, {
        name: form.name,
        age: Number(form.age),
        id: Number(form.id),
        dob: form.dob,
      })
      .then(() => {
        setForm({ name: "", age: "", id: "", dob: "" });
        setEditingId(null);
        fetchRecords();
      });
  };

  return (
    <div className="wrapper">
      <div className="card">
        <h2 className="title">Person Management</h2>

        <div className="sub-card">
          <h3 style ={{
            textAlign:"center"
          }}>Add New Person</h3>

          <form onSubmit={editingId ? handleUpdate : handleSubmit} className="form-grid">
            <div>
              <label>ID</label>
              <input
                type="number"
                placeholder="Enter unique ID"
                value={form.id}
                disabled={editingId !== null}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
              />
            </div>

            <div>
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label>Age</label>
              <input
                type="number"
                placeholder="Enter age"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />
            </div>

            <div>
              <label>DOB</label>
              <input
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
              />
            </div>

            <button className="submit-btn" type="submit">
              {editingId ? "Update" : "Submit"}
            </button>
          </form>
        </div>

        <div className="sub-card">
          <h3>Records</h3>

          <table className="styled-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>DOB</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentrecords.map((r, i) => (
                <tr key={i}>
                  <td>{r.id}</td>
                  <td>{r.name}</td>
                  <td>{r.age}</td>
                  <td>{r.dob}</td>
                  <td className="action-btns">
                    <span className="edit-btn" onClick={() => handleEdit(r)}>✏️</span>
                    <span className="delete-btn" onClick={() => handleDelete(r.id)}>🗑️</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: "flex", justifyContent: "center", marginTop: "15px" }}>
  <button 
    onClick={handlePrev} 
    disabled={currentPage === 1}
    style={{
      padding: "8px 15px",
      marginRight: "10px",
      cursor: currentPage === 1 ? "not-allowed" : "pointer"
    }}
  >
    ⬅ Prev
  </button>

  <span style={{ fontSize: "16px", marginTop: "8px" }}>
    Page {currentPage} of {totalpages}
  </span>

  <button 
    onClick={handleNext} 
    disabled={currentPage === totalpages}
    style={{
      padding: "8px 15px",
      marginLeft: "10px",
      cursor: currentPage === totalpages ? "not-allowed" : "pointer"
    }}
  >
    Next ➡
  </button>
</div>

        </div>
      </div>

      <style>{`
      

        .wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
          color:#000000;
          min-height: 100vh; 
          
        }

        .card {
          background: white;
          padding: 30px;
          width: 800px;
          border-radius: 15px;
          
          
        }

        .title {
          text-align: center;
         
        }

        .sub-card {
          background: white;
          padding: 20px;
          border: 1px solid #ddd;
          border-radius: 10px;
          margin-bottom: 25px;
        }

        .form-grid {
          display: grid;
          gap: 50px;
          padding-right:20px;
        }

        label {
          font-size: 14px;
          font-weight: bold;
        }

        input {
          width: 100%;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ddd;
          margin-top: 5px;
        }

        .submit-btn {
          grid-column: span 2;
          width: 50%;
         justify-self: center;
          padding: 12px;
          background:linear-gradient(90deg,rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 35%, rgba(0, 212, 255, 1) 100%);
          
          border: none;
          
          cursor: pointer;
          font-size: 16px;
        }

        .styled-table {
          width: 100%;
          
        }

        .styled-table th,
        .styled-table td {
          padding: 12px;
          text-align: center;
          border-bottom: 1px solid #ddd;
        }

        .action-btns span {
          cursor: pointer;
          margin: 0 6px;
          font-size: 18px;
        }

       
      `}</style>
    </div>
  );
}

export default App;
