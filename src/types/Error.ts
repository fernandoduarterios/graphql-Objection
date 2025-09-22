export interface Error {
/**
   * Un conjunto de errores definido por el servidor.
   */
code: string;
/**
 * Una representación del error legible para humanos.
 */
message: string;
/**
 * El objetivo del error, por ejemplo, el nombre de la propiedad en error.
 */
target?: string;
/**
 * Estos errores generalmente representan errores distintos y relacionados que ocurrieron durante la solicitud.
 */
details?: {
  code?: string;
  message?: string;
}[];
}