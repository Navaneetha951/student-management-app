import { useForm } from "react-hook-form";
import { createStudent } from "../services/studentService";

function CreateStudent() {

  const {
    register,
    handleSubmit
  } = useForm();

  async function onSubmit(data) {

  try {

    const response =
      await createStudent(data);

    console.log(response.data);

    alert(
      "Student Created Successfully"
    );

  }
  catch (error) {

    console.log(error);

    alert(
      "Error Creating Student"
    );

  }

}

  return (
    <div>

      <h1>Create Student</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
      >

        <input
          placeholder="Enter Name"
          {...register("name")}
        />

        <br />
        <br />

        <input
          placeholder="Enter Email"
          {...register("email")}
        />

        <br />
        <br />

        <button type="submit">
          Save Student
        </button>

      </form>

    </div>
  );
}

export default CreateStudent;