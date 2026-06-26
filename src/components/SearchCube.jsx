import { useRef } from "react";

function SearchCube() {
  const inputRef = useRef();

  const handleSearch = () => {
    alert(
      "Searching for: " +
        inputRef.current.value
    );
  };

  return (
    <>
      <input
        ref={inputRef}
        placeholder="Search Cube"
      />

      <button
        onClick={handleSearch}
      >
        Search
      </button>
    </>
  );
}

export default SearchCube;