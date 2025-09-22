import { Model, RelationMapping } from "objection"
import AuditModel from "./auditModel"
import Procesos from "./proceso"

export default class MacroProcesos extends AuditModel {
    static get tableName(): string {
        return 'macroProcesos'
    }
    declare idMacro: number
    static get idColumn(): string {
        return 'idMacro'
    }

    /** El nombre del proceso. */
    declare descripcionMacro: string
    /** El codigo del macroProceso". */
    declare codigoMacro: string

    static get relationMappings(): {
        proceso: RelationMapping<Procesos>

    } {
        return {
            proceso: {
                relation: Model.HasManyRelation,
                modelClass: Procesos,
                join: {
                  from: 'macroProcesos.idMacro',
                  to: 'procesos.idMacroProceso',
                },
              },
        }
    }
}
