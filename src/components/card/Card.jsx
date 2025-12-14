"use client";

import Image from "next/image";
import styles from "./Card.module.css";
import { adicionarFavorito } from "@/app/favoritos.service";

export default function Card({ picture, name, description }) {

  async function adicionarAosFavoritos() {
  await adicionarFavorito({ picture, name, description });
}


  return (
    <div className={styles.cardContainer}>
      <Image
        src={picture}
        alt={name}
        width={220}
        height={200}
        className={styles.cardImage}
      />
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{name}</h3>
        <p className={styles.cardDescription}>{description}</p>
        <button onClick={adicionarAosFavoritos}
 className={styles.favoriteButton}>
          Adicionar aos Favoritos
        </button>
      </div>
    </div>
  );
}
