import { Error } from "src/types/Error";
import JWT, { JwtPayload } from 'jsonwebtoken'
import * as EmailValidator from 'email-validator';
import { User } from "src/generated/graphql";
import dotenv from 'dotenv';


dotenv.config()
export const emailValidate = (username: string): boolean => {
    if (username.length > 0) {
        return EmailValidator.validate(username)
    }
    return false
}


export const messageFromUnknown = (error: unknown): string | undefined => {
    if (typeof error === 'string') {
        return error
    }

    const message =
        error &&
        typeof error === 'object' &&
        'message' in error &&
        (error as { message: string | unknown })['message']
    return typeof message === 'string' ? message : undefined
}

export const firmarToken = (user: User): string => {
    const newToken = JWT.sign({ sub: user.idUsuario, email: user.correo }, process.env.SESSION_SECRET ?? '')
    return newToken
}

export const validarToken = (token: string): string | JwtPayload => {
    const tokenValidado = JWT.verify(token, process.env.SESSION_SECRET ?? '')
    return tokenValidado
}
export const validatePassword = (password: string): Error[] | undefined => {
    const errores = []

    if (!/[A-Z]/.test(password)) {
        errores.push({
            code: 'Error de Formato',
            target: 'password',
            message: 'El password debe de tener al menos 1 caracter en mayusculas',
        })
    }
    if (!/[a-z]/.test(password)) {
        errores.push({
            code: 'Error de Formato',
            target: 'password',
            message: 'El password debe de tener al menos 1 caracter en minusculas',
        })
    }
    if (password.length < 8) {
        errores.push({
            code: 'Error de Formato',
            target: 'password',
            message: 'El password debe de tener como minimo 8 caracteres',
        })
    }

    if (errores.length > 0) {
        return errores
    }
    return
}