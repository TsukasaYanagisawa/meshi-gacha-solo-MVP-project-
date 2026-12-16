/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  await knex("genres").del();
  await knex("genres").insert([
    // 麺類
    { name: "ラーメン" },
    { name: "つけ麺" },
    { name: "うどん" },
    { name: "そば" },
    { name: "パスタ" },

    // 和食
    { name: "寿司" },
    { name: "天ぷら" },
    { name: "とんかつ" },
    { name: "定食" },
    { name: "海鮮丼" },

    // 肉料理
    { name: "焼肉" },
    { name: "焼き鳥" },
    { name: "ステーキ" },
    { name: "ハンバーグ" },
    { name: "しゃぶしゃぶ" },

    // ご飯もの
    { name: "カレー" },
    { name: "オムライス" },
    { name: "丼もの" },

    // 中華
    { name: "中華料理" },
    { name: "餃子" },

    // 洋食
    { name: "イタリアン" },
    { name: "ピザ" },
    { name: "ハンバーガー" },

    // 多国籍
    { name: "韓国料理" },
    { name: "タイ料理" },
    { name: "インド料理" },
    { name: "ベトナム料理" },

    // その他
    { name: "お好み焼き" },
    { name: "カフェ" },
    { name: "その他" },
  ]);
};
