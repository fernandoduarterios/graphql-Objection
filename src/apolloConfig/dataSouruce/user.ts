import { GraphQLError } from "graphql";
import { AuthPayload, CredencialesSignUp, User as U, CredencialesSignIn } from '../../generated/graphql';
import Users from "../../models/users.js";
import { emailValidate, firmarToken, validatePassword } from '../../utils/AuthHelper.js'

export class User {

    async signUp(credenciales: CredencialesSignUp) {
        const { correo, password, nombre, apellido } = credenciales
        const usuarioEsValido = emailValidate(correo)
        if (!usuarioEsValido) {
            throw new GraphQLError('Errores en la validacion del usuario', {
                extensions: {
                    status: 400,
                    code: 'Usuario Invalido',
                    target: correo,
                },
            })
        }

        const siUsuarioExiste = await Users.query().findOne({ correo })
        if (siUsuarioExiste) {
            throw new GraphQLError(`Ya existe un usuario con ese correo ${correo}, favor intente con otro o loguese con ese usuario`, {
                extensions: {
                    status: 400,
                    code: "Usuario_Ya_Existe",
                    target: correo
                }
            })
        }

        const passwordErrors = validatePassword(password)
        if (passwordErrors) {
            throw new GraphQLError('Errores en el formato del password', {
                extensions: {
                    status: 400,
                    code: 'Formato_Password_Invalido.',
                    target:password,
                    details: passwordErrors,
                }
            })
        }

        try {
            const nuevoUsuario = await Users.query().insertAndFetch({
                correo,
                password,
                nombre,
                apellido,
                CreadoPor: correo
            }) as unknown as U
            return {
                token: firmarToken(nuevoUsuario),
                user: nuevoUsuario
            } as unknown as AuthPayload


        } catch (error) {
            throw new GraphQLError('Error en la creacion del nuevo usuario', {
                extensions: {
                    status: 500,
                    code: 'Usuario_Nuevo_Error.',
                    target:correo,
                    details: error,
                }
            })
        }
    }

    async signIn(credenciales: CredencialesSignIn){
        const { correo, password } = credenciales

        const usuarioEsValido = emailValidate(correo)
        if (!usuarioEsValido) {
            throw new GraphQLError('Errores en la validacion del usuario', {
                extensions: {
                    status: 400,
                    code: 'Usuario Invalido',
                    target: correo,
                },
            })
        }

        const usuarioExiste = await Users.query().findOne({ correo }) 
        if (!usuarioExiste) {
            throw new GraphQLError(`Este correo ${correo} no esta registrado, favor intente con otro o abra una cuenta nueva`, {
                extensions: {
                    status: 400,
                    code: "Usuario_No_Existe",
                    target: correo
                }
            })
        }
        const elPasswordEsValido = await usuarioExiste.verifyPassword(password)

        if(!elPasswordEsValido){
            throw new GraphQLError(`No coinciden los valores del password ${password}, favor intente de nuevo`, {
                extensions: {
                    status: 400,
                    code: "Password_No_Match",
                    target: password
                }
            })
        }

        const usuarioLogeado = usuarioExiste as unknown as U

        return {
            token: firmarToken(usuarioLogeado),
            user: usuarioLogeado
        } as unknown as AuthPayload



    }

}