import { useState } from "react";
import { useEffect } from "react";
import { getStudents } from "../services/studentService";
import { useNavigate } from "react-router-dom";

function Students() {

  const [students, setStudents] =
  useState([]);
  const navigate = useNavigate();

const [loading, setLoading] =
  useState(true);
    async function loadStudents() {

  try {

    const response =
      await getStudents();

    setStudents(response.data);

setLoading(false);

  }
  catch(error) {

  console.log(error);

  setLoading(false);

}

}

 useEffect(() => {

  loadStudents();

}, []);
  if (loading) {
    return <h2>Loading...</h2>;
  }
 function deleteStudent(id) {

  const updatedStudents =
    students.filter(
      student => student.id !== id
    );

  setStudents(updatedStudents);

}
  return (
    <div>

      <h1>Students Page</h1>

      <>
  <h2>
    Total Students:
    {students.length}
  </h2>

  {students.map(student => (
    <div
  key={student.id}
  style={{
    border: "1px solid lightgray",
    padding: "15px",
    margin: "10px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px lightgray"
  }}
>
      <h3>{student.name}</h3>

      <p>{student.email}</p>
      <button
  onClick={() =>
    navigate(
      `/edit/${student.id}`
    )
  }
>
  Edit
</button>
{" "}
     <button
  onClick={() =>
    deleteStudent(student.id)
  }
>
  Delete
</button>
    </div>
  ))}
</>

    </div>
  );
}

export default Students;