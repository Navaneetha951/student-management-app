import { useParams } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { getStudents } from "../services/studentService";
import { useFormik } from "formik";

function EditStudent() {

  const { id } = useParams();

  const [student, setStudent] = useState(null);

  useEffect(() => {

    loadStudent();

  }, []);

  async function loadStudent() {

    try {

      const response = await getStudents();

      const selectedStudent =
        response.data.find(
          student =>
            student.id === Number(id)
        );

      setStudent(selectedStudent);

    }
    catch (error) {

      console.log(error);

    }

  }

  const formik = useFormik({

    enableReinitialize: true,

    initialValues: {
      name: student?.name || "",
      email: student?.email || ""
    },

    onSubmit: (values) => {

      console.log(values);

      alert("Student Updated");

    }

  });

  if (!student) {
    return <h2>Loading Student...</h2>;
  }

  return (
    <div>

      <h1>Edit Student</h1>

      <form onSubmit={formik.handleSubmit}>

        <input
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
        />

        <br />
        <br />

        <input
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <br />
        <br />

        <button type="submit">
          Update Student
        </button>

      </form>

    </div>
  );
}

export default EditStudent;