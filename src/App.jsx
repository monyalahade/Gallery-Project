import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserdata] = useState([]);
  const [index, setIndex] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      (async function fetchData() {
        setIsLoading(true);
        try {
          const response = await axios.get(
            `https://picsum.photos/v2/list?page=${index}&limit=12`
          );
          setUserdata(response.data || []);
        } catch (err) {
          console.error("Failed to fetch images:", err);
          setUserdata([]);
        } finally {
          setIsLoading(false);
        }
      })();
    },
    [index]
  );

  let printUserData = (
    <div className="w-full text-center text-gray-400 py-10">
      {isLoading ? "Loading..." : "No Images Found."}
    </div>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem) {
      return (
        <div key={elem.id} className="w-52">
          <div className="h-40 w-full overflow-hidden rounded-xl">
            <a
              href={elem.url}
              target="_blank"
              rel="noreferrer"
              className="block h-full w-full"
            >
              <img
                className="h-full w-full object-cover block"
                src={elem.download_url}
                alt={`Photo by ${elem.author}`}
                loading="lazy"
              />
            </a>
          </div>
          <h2 className="font-bold mt-1 text-sm truncate">{elem.author}</h2>
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen overflow-auto text-white p-5">
      <div className="flex flex-wrap gap-3 ">{printUserData}</div>

      <div className="flex justify-center gap-6 items-center p-2 m-5">
        <div
          onClick={() => {
            if (index > 1) {
              setUserdata([]);
              setIndex((prev) => Math.max(1, prev - 1));
            }
          }}
          className={
            index === 1
              ? "bg-amber-200 text-sm opacity-60 cursor-not-allowed font-semibold py-2 px-6 rounded"
              : "bg-amber-400 text-sm cursor-pointer active:scale-95 font-semibold py-2 px-6 rounded"
          }
        >
          Prev
        </div>
        <h4>Page {index}</h4>
        <div
          onClick={() => {
            setUserdata([]);
            setIndex((prev) => prev + 1);
          }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 font-semibold py-2 px-6 rounded"
        >
          Next
        </div>
      </div>
    </div>
  );
};

export default App;
