import { Routes, Route } from "react-router-dom";
import Home from "../src/components/Home";
import Details from "../src/components/Details";

export default function RouterComponent() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/details/:albumId" element={<Details />} />
    </Routes>
  );
}
