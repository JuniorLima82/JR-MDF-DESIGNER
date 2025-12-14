import React from 'react';
import './FavoritesModal.css';

const FavoritesModal = ({ favorites, onClose }) => {
  if (!favorites) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>
          &times;
        </button>
        <h2>Meus Favoritos</h2>
        {favorites.length === 0 ? (
          <p>Você ainda não tem favoritos.</p>
        ) : (
          <ul className="favorites-list">
            {favorites.map((fav) => (
              <li key={fav.nome} className="favorite-item">
                <img src={fav.url_da_imagem} alt={fav.nome} />
                <div className="favorite-item-info">
                  <h3>{fav.nome}</h3>
                  <p>{fav.descricao}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default FavoritesModal;
