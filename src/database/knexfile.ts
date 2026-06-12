// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
export default {
    development: {
        client: "postgresql",
        connection: {
            database: "postgres",
            user: "postgres",
            password: "12345",
        },
        pool: {
            min: 2,
            max: 10,
        },
    },
};
