import React from "react";
import "./App.css";
import { useState } from "react";
import Home from "./Pages/Home";
import ShowDetail from "./Pages/ShowDetail";
import "./App.css";

const App: React.FC = () => {
  const [selectedShowId, setSelectedShowId] = useState<number | null>(null);

  return (
    <div className="App">
      {selectedShowId ? (
        <ShowDetail showId={selectedShowId} onBack={() => setSelectedShowId(null)} />
      ) : (
        <Home onSelectShow={setSelectedShowId} />
      )}
    </div>
  );
};

export default App;
