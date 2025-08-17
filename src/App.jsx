import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [movies, setMovies] = useState([]);
  const [newMovie, setNewMovie] = useState("");

  const handleAddMovie = () => {
    if (newMovie.trim() !== "") {
      setMovies([...movies, newMovie.trim()]);
      setNewMovie("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`ขอบคุณ ${name}! คุณชอบหนัง: ${movies.join(", ")}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4">
      <h1 className="text-4xl font-bold mb-6">แบบสำรวจความชอบหนัง</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="ชื่อของคุณ"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 rounded text-black"
        />

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="เพิ่มหนังที่ชอบ"
            value={newMovie}
            onChange={(e) => setNewMovie(e.target.value)}
            className="flex-1 p-2 rounded text-black"
          />
          <button type="button" onClick={handleAddMovie} className="px-4 bg-blue-600 rounded hover:bg-blue-700">
            เพิ่ม
          </button>
        </div>

        <ul className="list-disc pl-5">
          {movies.map((movie, index) => (
            <li key={index}>{movie}</li>
          ))}
        </ul>

        <button type="submit" className="px-4 py-2 bg-green-600 rounded hover:bg-green-700">
          ส่งแบบสำรวจ
        </button>
      </form>
    </div>
  );
}

export default App;