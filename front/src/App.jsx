import React, { useState } from "react";

export default function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [allUrls, setAllUrls] = useState({});

  const shortenUrl = async () => {
    if (!longUrl) {
      alert("Please enter a URL");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tam_url: longUrl }),
      });

      if (!res.ok) throw new Error("Failed to shorten URL");

      const data = await res.json();
      setShortUrl(data.short_url);
    } catch (err) {
      console.error(err);
      alert("Error creating short URL");
    }
  };

  const redirectToUrl = () => {
    if (!inputCode) {
      alert("Please enter a short code");
      return;
    }
    window.location.href = `http://localhost:3000/${inputCode}`;
  };

  const fetchAllUrls = async () => {
    try {
      const res = await fetch("http://localhost:3000/all-urls");
      if (!res.ok) throw new Error("Failed to fetch URLs");
      const data = await res.json();
      setAllUrls(data);
    } catch (err) {
      console.error(err);
      alert("Error fetching URLs");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">🔗 URL Shortener</h1>

        <input
          type="text"
          placeholder="Enter long URL..."
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={shortenUrl}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition mb-4"
        >
          Shorten URL
        </button>

        {shortUrl && (
          <div className="mt-4">
            <p className="text-gray-700">Your short URL:</p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold break-all"
            >
              {shortUrl}
            </a>
          </div>
        )}

        <hr className="my-6" />

        <input
          type="text"
          placeholder="Enter short code to redirect..."
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          onClick={redirectToUrl}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition mb-4"
        >
          Go to URL
        </button>

        <hr className="my-6" />

        <button
          onClick={fetchAllUrls}
          className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition mb-4"
        >
          Get All URLs
        </button>

        {Object.keys(allUrls).length > 0 && (
          <div className="mt-4 text-left max-h-64 overflow-auto">
            {Object.entries(allUrls).map(([key, value]) => (
              <div key={key} className="mb-2 border-b pb-1">
                <span className="font-semibold text-gray-700">{key}</span> →{" "}
                <a href={value} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                  {value}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
