import { BrowserRouter, Route, Routes } from "react-router";

//Layouts
import PortalPublico from "./layouts/PortalPublico";

//Páginas
import Home from "./routes/Portal/Home";
import PokeBattle from "./routes/Portal/PokeBattle";
import Login from "./routes/Portal/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {" "}
        {/* Portal Publico*/}
        <Route path="/" element={<PortalPublico />}>
          <Route index element={<Home />} />
          <Route path="PokeBattle" element={<PokeBattle />} />
          <Route path="Login" element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
