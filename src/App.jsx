import { Routes, Route } from "react-router";
import GamePanel from "./game/GamePanel";
import Home from "./Home";
import Login from "./Login";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game">
          <Route path=":gameId" element={<GamePanel />} />
        </Route>
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
