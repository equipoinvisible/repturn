# repturn

[English](README.md)

Cuenta repeticiones completas en una serie de ángulos. Ignora pequeños rebotes y separa los cortes de vídeo.

## Pruébalo

Desde la carpeta del proyecto con Node.js 24. Sin dependencias.

```sh
node example.mjs
npm test
```

## Ejemplo

```js
import { repTurns } from './index.mjs';

const input = {
  "angles": [
    170,
    120,
    80,
    78,
    84,
    160,
    80,
    170
  ],
  "low": 90,
  "high": 160
};
console.log(repTurns(input));
```

Resultado esperado

```json
[
  {
    "start": 0,
    "bottom": 3,
    "end": 5
  },
  {
    "start": 5,
    "bottom": 6,
    "end": 7
  }
]
```

## Contrato y límites

Muestras de 0 a 180 grados. null indica corte. Una repetición va de arriba a abajo y vuelve arriba. Índices desde cero. No estima posturas.

La función es síncrona. Los casos inválidos de [test.mjs](test.mjs) lanzan RangeError.

## Verificación

8 pruebas. Se exige 100 % de cobertura de líneas, ramas y funciones de index.mjs. La cobertura no garantiza que todos los datos posibles funcionen.

[MIT](LICENSE)
