import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function Details() {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);

  useEffect(() => {
    fetch(`https://musicstoreapi.herokuapp.com/album?albumId=${albumId}`)
      .then((res) => res.json())
      .then((data) => setAlbum(data));
  }, [albumId]);

  if (!album) return <p className="has-text-centered">Chargement...</p>;

  return (
    <div className="container mt-5">
      {/* Partie haute : image + info */}
      <div className="columns mb-6 is-vcentered">
        <div className="column is-narrow has-text-centered">
          <figure className="image is-128x128 is-inline-block">
            <img
              src={album.coverURL}
              alt={album.titre}
              style={{ objectFit: "cover", borderRadius: "8px" }}
            />
          </figure>
        </div>
        <div className="column">
          <h1 className="title is-3 has-text-weight-bold">{album.titre}</h1>
          <p className="is-size-6" style={{ lineHeight: "1.6" }}>
            {album.description}
          </p>
        </div>
      </div>

      {/* Titre pistes */}
      <h2 className="title is-4 has-text-centered has-text-weight-bold">Pistes</h2>

      {/* Liste des pistes */}
      <div className="section">
        {album.pistes.map((piste) => (
          <div
            key={piste.pisteId}
            className="box mb-4 is-flex is-align-items-center"
          >
            <figure className="image is-96x96 mr-4">
              <img
                src={piste.imgPiste}
                alt={piste.titre}
                style={{ objectFit: "cover", borderRadius: "8px" }}
              />
            </figure>
            <div className="is-flex-grow-1">
              <p className="has-text-weight-bold mb-2">{piste.titre}</p>
              <audio controls src={piste.mp3URL} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
