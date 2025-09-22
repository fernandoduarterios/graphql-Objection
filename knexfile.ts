// Update with your config settings.
import dotenv from 'dotenv'
import { Knex } from 'knex';

import { ConnectionConfig } from 'pg'
/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */

dotenv.config()

const knexConfig: { [key: string]: Knex.Config } = {
  development: {
    client: 'postgresql',
    connection: {
      host: process.env.RDS_HOSTNAME,
      database: process.env.RDS_DB_NAME,
      port: 5432,
      user: process.env.RDS_USERNAME,
      password: process.env.RDS_PASSWORD,
    },
    pool: {
      min: 2,
      max: 10
    },
    migrations: {
      tableName: 'knex_migrations',
      directory: 'src/migrations'
    },
    seeds: {
      directory: 'src/seeds'
    }
  }
}

export default knexConfig 
