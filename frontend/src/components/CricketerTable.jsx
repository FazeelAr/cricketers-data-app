import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router";


function CricketerTable() {
  const [cricketers, setCricketers] = useState([]);
  const [filter, setFilter] = useState(null);
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);

  const fetchData = (url) => {
    axios.get(url)
      .then((res) => {
        setCricketers(Array.isArray(res.data.results) ? res.data.results : []);
        setNextUrl(res.data.next);
        setPrevUrl(res.data.previous);
        setCount(res.data.count || 0);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    let url = "/api/cricketer/";
    let params = [];
    if (filter && filter !== "All") {
      params.push(`speciality=${filter}`);
    }
    if (page > 1) {
      params.push(`q=${page}`);
    }
    if (params.length > 0) {
      url += `?${params.join("&")}`;
    }
    fetchData(url);
  }, [filter, page]);

  function handleFilter(e) {
    setFilter(e.target.value);
    setPage(1); // reset to first page on filter change
  }

  function nextPage() {
    if (nextUrl) {
      setPage((prev) => prev + 1);
    }
  }

  function prevPage() {
    if (prevUrl && page > 1) {
      setPage((prev) => prev - 1);
    }
  }

  const handleDelete = (id) => {
    axios.delete(`/api/cricketer/${id}/`)
      .then(() => {
        setCricketers((prev) => prev.filter((c) => c.id !== id));
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="overflow-x-auto mt-8">
      <select name="filter" id="filter" onChange={handleFilter} className="my-2 bg-white min-w-full h-10">
        <option value="All">All</option>
        <option value="batter">Batter</option>
        <option value="bowler">Bowler</option>
        <option value="allrounder">allrounder</option>
        <option value="keeper">keeper</option>
      </select>
      <table className="min-w-full bg-gray-800 border border-gray-200 rounded-lg shadow">
        <thead>
          <tr className="bg-blue-500 text-white">
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Age</th>
            <th className="py-2 px-4 border-b">Role</th>
            <th className="py-2 px-4 border-b">function</th>
          </tr>
        </thead>
        <tbody>
          {cricketers.map((c) => (
            <tr key={c.id} className="text-white ">
              <td className="py-2 px-4 border-b">{c.name}</td>
              <td className="py-2 px-4 border-b">{c.age}</td>
              <td className="py-2 px-4 border-b capitalize">{c.speciality}</td>
              <td>
                <Link to={`/put/${c.id}`} className="py-2 px-4 border-b bg-green-600 rounded-2xl hover:bg-green-500" >Edit</Link>
                <button type="button" onClick={() => handleDelete(c.id)} className="mx-4 my-1 py-2 px-4 border-b bg-red-600 rounded-2xl hover:bg-red-500" >Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-center items-center gap-4 my-6">
        <button
          type="button"
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 transition text-white font-semibold py-2 px-6 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={prevPage}
          disabled={!prevUrl}
        >
          Prev
        </button>
        <span className="bg-white text-black font-bold px-6 py-2 rounded shadow border border-gray-300 select-none">
          Page {page}
        </span>
        <button
          type="button"
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 transition text-white font-semibold py-2 px-6 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={nextPage}
          disabled={!nextUrl}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default CricketerTable;
