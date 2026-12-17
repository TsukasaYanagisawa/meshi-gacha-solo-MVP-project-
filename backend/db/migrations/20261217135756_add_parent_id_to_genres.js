/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.table("genres", function (table) {
    table
      .integer("parent_id")
      .nullable()
      .references("id")
      .inTable("genres")
      .onDelete("SET NULL");
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.table("genres", function (table) {
    table.dropColumn("parent_id");
  });
};
