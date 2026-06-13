import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Home from "./pages/Home";
import CreateStudent from "./pages/CreateStudent";
import Students from "./pages/Students";
import EditStudent from "./pages/EditStudent";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />
<Route
  path="/edit/:id"
  element={<EditStudent />}
/>
        <Route
          path="/create"
          element={<CreateStudent />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;