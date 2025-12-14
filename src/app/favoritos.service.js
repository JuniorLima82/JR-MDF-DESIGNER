"use server";

import database from "@/database/database";

export async function adicionarFavorito(item) {
  const { picture, name, description } = item;

  if (!picture || !name || !description) {
    throw new Error("Não é possível adicionar aos favoritos: Faltam informações do item.");
  }

  try {
    // Check if the item already exists
    const checkSql = "SELECT COUNT(*) FROM favoritos WHERE nome = $1";
    const checkResult = await database.query(checkSql, [name]);
    const count = parseInt(checkResult.rows[0].count, 10);

    if (count > 0) {
      return { success: false, message: "Este item já está nos seus favoritos." };
    }

    // If not, insert it
    const insertSql = `
      INSERT INTO favoritos (
        url_da_imagem,
        nome,
        descricao
      ) VALUES ($1, $2, $3)
    `;

    await database.query(insertSql, [picture, name, description]);

    return { success: true, message: "Adicionado aos favoritos!" };

  } catch (error) {
    console.error("Erro de banco de dados: Falha ao adicionar favorito.", error);
    throw new Error("Não foi possível adicionar aos favoritos.");
  }
}

export async function getFavoritos() {
  try {
    const sql = `SELECT * FROM favoritos`;
    const result = await database.query(sql);
    return result.rows;
  } catch (error) {
    console.error("Erro de banco de dados: Falha ao buscar favoritos.", error);
    throw new Error("Não foi possível buscar os favoritos.");
  }
}
