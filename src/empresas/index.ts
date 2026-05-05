export { casaVazquez } from "./casa-vazquez/data";
export { pinturasPrisa } from "./pinturas-prisa/data";
export { grupoHeyna } from "./grupo-heyna/data";
export { disensa } from "./disensa/data";
export type {
  Empresa,
  IdentidadVisual,
  MarcaDivision,
  ToneSucursal,
} from "./tipos";

import { pinturasPrisa } from "./pinturas-prisa/data";
import { grupoHeyna } from "./grupo-heyna/data";
import { disensa } from "./disensa/data";

export const divisiones = [pinturasPrisa, grupoHeyna, disensa];
