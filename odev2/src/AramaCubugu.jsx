import React from "react";

function AramaCubugu({ aramaMetni, handleSearch }) {
  const inputStili = {
    width: "300px",
    padding: "8px 15px",
    marginRight: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  return (
    <input
      type="text"
      id="aramaMetni"
      onChange={handleSearch}
      value={aramaMetni}
      placeholder="Başlık veya yazar ara..."
      style={inputStili}
    />
  );
}

export default AramaCubugu;
