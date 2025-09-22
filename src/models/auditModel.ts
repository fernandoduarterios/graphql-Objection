import { Model } from 'objection'
import type { StaticHookArguments } from 'objection'

/** Clase base para todos los modelos".
 *
 * ATENCION DEVS: Es responsabilidad de asegurarse que las columnas existan y que esten configuradas apropiadamente.
 * @see Migration#setupAuditColumns
 */
class AuditModel extends Model {
  /** El correo del usuario que ha sido el ultimo en actualizar .
   *
   * Creacion es considerado la primera modificación. */

  ModificadoPor?: string
  /** La fecha de la ultima actualizacion de este model.
   *
   * Creacion es considerado la primera modificación. */

  FechaModificacion?: Date
  /** El correo del usuario que inserto el modelo. */

  CreadoPor?: string
  /** La fecha en que el modelo fue insertado. */
  
  FechaCreacion?: Date

  /** Enforces that CreatedBy must be set.
   *
   * Defaults ModifiedBy to CreatedBy if not supplied.
   *
   * Lanza un mensaje de error que comienza con `SGDUNI/falta un valor para el campo CreadoPor` si CreadoPor no esta especificado para todos los registros. */
  static async beforeInsert(
    args: StaticHookArguments<AuditModel>
  ): Promise<void> {
    await super.beforeInsert(args)

    // Sanity check: CreatedBy MUST be set with each insert.
    const everyInsertedItemSpecifiesItsCreator = args.inputItems.every(
      (it) => !!it.CreadoPor
    )
    if (!everyInsertedItemSpecifiesItsCreator) {
      throw new Error(
        `cc/missing-created-by: Any insertion of an instance of class ${this.name} MUST specify the field [CreatedBy].`
      )
    }

    // Default ModifiedBy to CreatedBy, unless specified as something else.
    for (const item of args.inputItems) {
      if (!item.ModificadoPor) {
        item.ModificadoPor = item.CreadoPor
      }
    }
  }

  /** Enforces that ModifiedBy must be set.
   *
   * Throws an error whose message begins `cc/missing-modified-by` if ModifiedBy is not specified for all input items.
   */
  static async beforeUpdate(
    args: StaticHookArguments<AuditModel>
  ): Promise<void> {
    await super.beforeUpdate(args)

    // Sanity check: ModifiedBy MUST be set with each update.
    const everyUpdateSpecifiesItsModifier = args.inputItems.every(
      (it) => !!it.ModificadoPor
    )
    if (!everyUpdateSpecifiesItsModifier) {
      // XXX: The stack trace here ends at "processTicksAndRejections" and does not continue through to the calling code.
      // The inputItems are only the patch/update args, though, so we don't even know which items are being targeted; context.items can be empty. I'd rather not log the full inputItems contents as they very likely contain PII.
      // The monkey patch at https://github.com/Vincit/objection.js/pull/1621#issuecomment-567220373 unfortunately does not work as-is for Objection 2.
      throw new Error(
        `cc/missing-modified-by: Any update to an instance of class ${this.name} MUST also update the field [ModifiedBy].`
      )
    }
  }

  /** The `Model` version defaults to `false` for legacy reasons; this is our chance to opt out of that. */
  static get useLimitInFirst(): boolean {
    return true
  }
}

export default AuditModel
