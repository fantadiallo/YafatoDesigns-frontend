import { Route, Routes } from "react-router-dom";
import Home from "./Pages/HomePage/HomePage";
import Layout from "./Components/LayoutStrukture/Layout/Layout";


function App(){
  return(
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}
export default App;
