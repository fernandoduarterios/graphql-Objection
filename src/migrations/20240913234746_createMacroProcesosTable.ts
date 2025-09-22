import type { Knex } from "knex";

const nombreTable = 'MacroProcesos'
export async function up(knex: Knex): Promise<void> {
return knex.schema.createTable(nombreTable, function(table){
    table.increments('macroProcesosKey')
    table.string('descripcion', 255).notNullable()
    table.string('codigo', 5).notNullable()
})

}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable(nombreTable)
}

