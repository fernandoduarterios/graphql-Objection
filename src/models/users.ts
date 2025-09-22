import Password from 'objection-password'
import AuditModel from "./auditModel.js";

type SecureFields = 'password'

export default class Users extends Password({
    allowEmptyPassword: false,
    passwordField: 'password',
})(AuditModel) {
    static get tableName(): string {
        return 'usuarios'
    }

    declare idUsuario: number
    static get idColumn(): string {
        return 'idUsuario'
    }

    declare correo: string
    declare password?: string
    declare nombre: string
    declare apellido: string


    get secureFields(): [SecureFields] {
        return ['password']
    }

    get omitSecureFields(): Omit<Users, SecureFields> {
        for (const key of this.secureFields) {
            delete this[key]
        }
        return this
    }

}