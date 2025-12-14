'use client';
import React, { useState } from 'react';
import JRCircleLogo from './JRCircleLogo';
import Link from 'next/link';
import './Header.css';
import { getFavoritos } from '@/app/favoritos.service';
import FavoritesModal from '../modal/FavoritesModal';

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favoritos, setFavoritos] = useState([]);

  const handleGetFavoritos = async () => {
    try {
      const fetchedFavoritos = await getFavoritos();
      setFavoritos(fetchedFavoritos);
      setIsModalOpen(true);
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <Link href="/" className="header-link">
              <JRCircleLogo />
              <span className="header-title">MDF Designer</span>
            </Link>
            <p className="impact-phrase">
              Transformando Suas Ideias em Realidade no MDF!
            </p>
          </div>
          <button className="favorites-button" onClick={handleGetFavoritos}>
            Meus Favoritos
          </button>
        </div>
      </header>
      {isModalOpen && <FavoritesModal favorites={favoritos} onClose={handleCloseModal} />}
    </>
  );
};

export default Header;
