import { Model } from 'objection'
import knexConfig  from '../../knexfile.js'
import knex from 'knex'

const setUpDB = ()=>{
    const knex_conn = knex(knexConfig.development)
    Model.knex(knex_conn)
}

export default setUpDB