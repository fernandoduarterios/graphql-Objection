import { MutationResolvers, MacroProceso } from "src/generated/graphql"
import { AuthPayload } from '../../generated/graphql';

const Mutation: MutationResolvers = {
    
        createMacroProceso: async (_, { descripcionMacro, codigoMacro, CreadoPor}, contextValue):Promise<MacroProceso>=>{
            return await contextValue.dataSources.macroProcesoAPI.createMacroProceso(descripcionMacro??'', codigoMacro??'', CreadoPor??'') 
        },
        // createProcesos : async(_, {}, contexValue) : Promise<Proceso> =>{
        //     return await contexValue.dataSources.procesosAPI.createProceso()
        // },
        signUp: async(_, { credenciales }, { dataSources }):Promise<AuthPayload>=>{
            return await dataSources.userAPI.signUp(credenciales)
        },
        signIn: async(_, { credenciales }, { dataSources }):Promise<AuthPayload>=>{
            return await dataSources.userAPI.signIn(credenciales)
        }
}

export default Mutation