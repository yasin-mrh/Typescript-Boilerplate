import knex from "knex";

import knexfile from "./knexfile.ts";

export const db = knex(knexfile.development);
