import { Model, RelationMapping } from "objection";
import AuditModel from "./auditModel";
import MacroProcesos from "./macroProcesos";

export default class Procesos extends AuditModel {
    static get tableName(): string {
        return 'procesos'
    }
    declare idMacro: number
    static get idColumn(): string {
        return 'idProceso'
    }
    /** Id del macroProceso al que pertenece */
    declare idMacroProceso: number

    /** El nombre del proceso. */
    declare descripcionProceso: string

    /** El codigo del Proceso". */
    declare codigoProceso: string

    static get relationMappings(): {
        macroproceso: RelationMapping<MacroProcesos>

    } {
        return {
            macroproceso: {
                relation: Model.BelongsToOneRelation,
                modelClass: MacroProcesos,
                join: {
                    from: 'procesos.idMacroProceso',
                    to: 'macroProcesos.idMacro',
                },
            },
        }
    }

}