const knex = require("knex");
const config = require("../../knexfile");

const db = knex(config.development);

const findAll = async () => {
  //大ジャンル
  const parentGenres = await db("genres")
    .whereNull("parent_id")
    .select("*")
    .orderBy("id", "asc");

  //小ジャンル
  const childGenres = await db("genres")
    .whereNotNull("parent_id")
    .select("*")
    .orderBy("id", "asc");

  //大・小の紐付け
  return parentGenres.map((parent) => ({
    ...parent,
    children: childGenres.filter(
      (child) => Number(child.parent_id) === Number(parent.id),
    ),
  }));
};

module.exports = { findAll };
