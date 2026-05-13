import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Reservation from "./pages/Reservation";
import Validation from "./pages/Validation";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/reserva/:bookingId" element={<Reservation />} />
      <Route path="/validar/:bookingId" element={<Validation />} />
    </Routes>
  );
}
