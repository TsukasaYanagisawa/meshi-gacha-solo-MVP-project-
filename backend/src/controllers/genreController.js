const genreRepository = require("../repositories/genreRepository");

const getGenres = async (req, res) => {
  try {
    const genres = await genreRepository.findAll();
    res.json(genres);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ジャンルの取得に失敗しました" });
  }
};

module.exports = { getGenres };
