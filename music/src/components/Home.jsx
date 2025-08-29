import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "./Pagination";

const API_URL = "https://musicstoreapi.herokuapp.com/albumsparartiste";

export default function Home() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPages, setCurrentPages] = useState({});

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  const handlePageChange = (artisteId, page) => {
    setCurrentPages((prev) => ({ ...prev, [artisteId]: page }));
  };

  const filtered = data.filter((artiste) =>
    artiste.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      {/* Zone de filtre */}
      <div className="section has-text-centered">
        <div className="field is-grouped is-justify-content-center is-align-items-center">
          <label className="label mr-2 mt-2">Nom</label>
          <div className="control">
            <input
              type="text"
              className="input"
              placeholder="Nom de l'artiste"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {filtered.map((artiste) => {
        const albumsPerPage = 4;
        const page = currentPages[artiste.artisteId] || 1;
        const startIndex = (page - 1) * albumsPerPage;
        const currentAlbums = artiste.albums.slice(
          startIndex,
          startIndex + albumsPerPage
        );
        const totalPages = Math.ceil(artiste.albums.length / albumsPerPage);

        return (
          <div key={artiste.artisteId} className="mb-6">
          <h2 className="title is-4 has-text-centered has-text-weight-bold">
            {artiste.nom}
          </h2>
          <p className="subtitle is-6 has-text-centered has-text-weight-normal">
            {artiste.genres.map((g) => g.nom).join(", ")}
          </p>

            <div className="columns is-multiline">
              {currentAlbums.map((album) => (
                <div
                  key={album.albumId}
                  className="column is-one-quarter-desktop is-half-tablet is-full-mobile"
                >
                  <Link to={`/details/${album.albumId}`}>
                    <div className="card">
                      <div className="card-image">
                        <figure className="image is-square">
                          <img src={album.coverURL} alt={album.titre} />
                        </figure>
                      </div>
                      <div className="card-content">
                        <p className="title is-6 has-text-weight-bold">{album.titre}</p>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Pagination des albums */}
            {totalPages > 1 && (
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={(newPage) =>
                  handlePageChange(artiste.artisteId, newPage)
                }
              />
            )}
          </div>
        );
      })}

      <footer className="footer has-text-centered">
        <p>e2161496</p>
      </footer>
    </div>
  );
}
