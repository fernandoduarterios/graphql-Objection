// import { InputMaybe,  Proceso as MP } from "src/generated/graphql"

// export class Proceso {

//     async createMacroProceso(descripcionMacro: InputMaybe<string> | undefined, codigoMacro: InputMaybe<string> | undefined, CreadoPor: InputMaybe<string> | undefined) {
//         const newProceso = await Procesos.query().insertAndFetch({
//             descripcionMacro: descripcionMacro ?? '',
//             codigoMacro: codigoMacro ?? '',
//             CreadoPor: CreadoPor ?? '',
//         })/*  */
//         return newMacroProceso as unknown as MP
//     }

//     async getMacroProcesoById(idMacro: number) {
//         const fetchMacroProcesoById = await MacroProcesos.query().findById(idMacro) 
       
//             return fetchMacroProcesoById as unknown as MP
//     }

//     async getAllMacroProcesos() {
//         const fetchAllMacroProceso = await MacroProcesos.query() 
//         return fetchAllMacroProceso as unknown as MP[]
//     }
// }