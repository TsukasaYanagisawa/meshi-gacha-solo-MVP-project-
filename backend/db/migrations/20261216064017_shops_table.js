/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable("shops", (table) => {
    table.increments("id").primary();
    table.string("place_id").notNullable().unique();

    table.integer("genre_id").notNullable().references("id").inTable("genres");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable("shops");
};
