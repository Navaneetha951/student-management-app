import axios from "axios";

const BASE_URL =
  "https://jsonplaceholder.typicode.com/users";

  export const getStudents = () => {
  return axios.get(BASE_URL);
};
export const createStudent = (student) => {
  return axios.post(BASE_URL, student);
};