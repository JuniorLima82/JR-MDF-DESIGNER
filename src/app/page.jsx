import Image from "next/image";
import styles from "./page.module.css";
import Card from "@/components/card/Card";
import Header from "@/components/header/Header";
import database from "@/database/database";

export default async function Home() {
  const sql = "select * from moveis";
  const responseDB = await database.query(sql);

  return (
    <main className={styles.main}>
      <Header />

      <div className={styles.cardGrid}>
        {responseDB.rows.map((item, index) => (
          <Card
            key={index}
            picture={item.imagem_url} // Assumindo que a coluna da imagem é 'imagem_url'
            name={item.nome}
            description={item.descricao}
          />
        ))}
      </div>
    </main>
  );
}
