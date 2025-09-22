import MacroProcesos from '../../models/macroProcesos.js'
// import { InputMaybe, MacroProceso  } from '../../generated/graphql';


export class MacroProceso {

    async createMacroProceso(descripcionMacro:string | undefined, codigoMacro:string | undefined, CreadoPor:string | undefined) {
        const newMacroProceso = await MacroProcesos.query().insertAndFetch({
            descripcionMacro: descripcionMacro ?? '',
            codigoMacro: codigoMacro ?? '',
            CreadoPor: CreadoPor ?? '',
        })
        return {...newMacroProceso, idMacro: String(newMacroProceso.idMacro)} 
    }

    async getMacroProcesoById(idMacro: number) {
        const fetchMacroProcesoById = await MacroProcesos.query().findById(idMacro) 
       
            return {...fetchMacroProcesoById, idMacro: String(fetchMacroProcesoById?.idMacro)}
    }

    async getAllMacroProcesos() {
        const fetchAllMacroProceso = await MacroProcesos.query() 

        return fetchAllMacroProceso.map((mp)=>{
            return {
                ...mp,
                idMacro: String(mp?.idMacro)
            }
        })
    }
}