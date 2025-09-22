import {  QueryResolvers } from '../../generated/graphql.js';


const Query: QueryResolvers = {
   macroProcesoById: (_, args, contextValue) => {
      const fetchMacroProceso = contextValue.dataSources.macroProcesoAPI.getMacroProcesoById(parseInt(args.idMacro))
      
         return fetchMacroProceso
      
   },

   macroProcesos: (_, args, contexValue,) => {
      console.log('query',contexValue.user)
      return contexValue.dataSources.macroProcesoAPI.getAllMacroProcesos()
   }
}

export default Query