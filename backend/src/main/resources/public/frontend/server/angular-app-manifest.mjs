
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/productos",
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-FWYTLVRF.js",
      "chunk-RCGEBQP7.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/productos"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SRA5CK4U.js",
      "chunk-RCGEBQP7.js",
      "chunk-ARAJ5RUW.js",
      "chunk-UX6VSVDX.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/productos/new"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F5ARXEZP.js",
      "chunk-RCGEBQP7.js",
      "chunk-ARAJ5RUW.js",
      "chunk-UX6VSVDX.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/productos/*/edit"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ZGROQHSV.js",
      "chunk-UX6VSVDX.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/categorias"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-QSPL65GV.js",
      "chunk-ARAJ5RUW.js",
      "chunk-UX6VSVDX.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/categorias/new"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ZHDLCL5N.js",
      "chunk-ARAJ5RUW.js",
      "chunk-UX6VSVDX.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/categorias/*/edit"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-PCFIQ35G.js",
      "chunk-BJ24J6YE.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/movimientos/*"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DVVCOEWB.js",
      "chunk-ARAJ5RUW.js",
      "chunk-BJ24J6YE.js",
      "chunk-62RFNIK3.js"
    ],
    "route": "/movimientos/new/*"
  },
  {
    "renderMode": 2,
    "redirectTo": "/productos",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 484, hash: '8d8f481ca12e15b64a74b8297081e983376e6f2434002008bbe2b099fa61df24', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 997, hash: '20f9f1021f267b237da937b098785f12f50bdb8ef25e58dd844ce2ddbb62c282', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'productos/index.html': {size: 4144, hash: '0bafcdfdd7c67a3d35b8c7394345aa8305f3327a8a83437c0c3714392413f7ba', text: () => import('./assets-chunks/productos_index_html.mjs').then(m => m.default)},
    'categorias/index.html': {size: 4044, hash: '9137faf815bb1ade8ef1cfaf15efe4e380ad358162f730ebb6a70c1284c4df9f', text: () => import('./assets-chunks/categorias_index_html.mjs').then(m => m.default)},
    'productos/new/index.html': {size: 4465, hash: 'ded6590d575e6d737a8e4874f80fd7531a675b70218a7a91bef89bcae0f44cfa', text: () => import('./assets-chunks/productos_new_index_html.mjs').then(m => m.default)},
    'categorias/new/index.html': {size: 3944, hash: '11e54ad68a44e41f857278ab0dd3ce4945f4d18e927823520c79887576f98571', text: () => import('./assets-chunks/categorias_new_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
