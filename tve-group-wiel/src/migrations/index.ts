import * as migration_20261203_084224_initial_payload from './20261203_084224_initial_payload';
import * as migration_20261203_130356_rad from './20261203_130356_rad';
import * as migration_20261203_132605_pagina_koppelingen from './20261203_132605_pagina_koppelingen';
import * as migration_20261203_134024_startpagina_naar_paginas from './20261203_134024_startpagina_naar_paginas';
import * as migration_20261208_143546_rad_uiterlijk from './20261208_143546_rad_uiterlijk';
import * as migration_20261209_075626_accountrollen from './20261209_075626_accountrollen';
import * as migration_20261209_083321_draaisnelheid from './20261209_083321_draaisnelheid';
import * as migration_20261209_084254_paginas_op_het_rad from './20261209_084254_paginas_op_het_rad';
import * as migration_20261209_091750_bestaande_radkoppelingen from './20261209_091750_bestaande_radkoppelingen';
import * as migration_20261209_102233_interactieve_paginablokken from './20261209_102233_interactieve_paginablokken';
import * as migration_20261209_110800_presentatiekop_en_testpagina from './20261209_110800_presentatiekop_en_testpagina';
import * as migration_20261209_155500_galerij_en_testpagina from './20261209_155500_galerij_en_testpagina';

export const migrations = [
  {
    up: migration_20261203_084224_initial_payload.up,
    down: migration_20261203_084224_initial_payload.down,
    name: '20261203_084224_initial_payload',
  },
  {
    up: migration_20261203_130356_rad.up,
    down: migration_20261203_130356_rad.down,
    name: '20261203_130356_rad',
  },
  {
    up: migration_20261203_132605_pagina_koppelingen.up,
    down: migration_20261203_132605_pagina_koppelingen.down,
    name: '20261203_132605_pagina_koppelingen',
  },
  {
    up: migration_20261203_134024_startpagina_naar_paginas.up,
    down: migration_20261203_134024_startpagina_naar_paginas.down,
    name: '20261203_134024_startpagina_naar_paginas',
  },
  {
    up: migration_20261208_143546_rad_uiterlijk.up,
    down: migration_20261208_143546_rad_uiterlijk.down,
    name: '20261208_143546_rad_uiterlijk',
  },
  {
    up: migration_20261209_075626_accountrollen.up,
    down: migration_20261209_075626_accountrollen.down,
    name: '20261209_075626_accountrollen',
  },
  {
    up: migration_20261209_083321_draaisnelheid.up,
    down: migration_20261209_083321_draaisnelheid.down,
    name: '20261209_083321_draaisnelheid',
  },
  {
    up: migration_20261209_084254_paginas_op_het_rad.up,
    down: migration_20261209_084254_paginas_op_het_rad.down,
    name: '20261209_084254_paginas_op_het_rad',
  },
  {
    up: migration_20261209_091750_bestaande_radkoppelingen.up,
    down: migration_20261209_091750_bestaande_radkoppelingen.down,
    name: '20261209_091750_bestaande_radkoppelingen',
  },
  {
    up: migration_20261209_102233_interactieve_paginablokken.up,
    down: migration_20261209_102233_interactieve_paginablokken.down,
    name: '20261209_102233_interactieve_paginablokken'
  },
  {
    up: migration_20261209_110800_presentatiekop_en_testpagina.up,
    down: migration_20261209_110800_presentatiekop_en_testpagina.down,
    name: '20261209_110800_presentatiekop_en_testpagina',
  },
  { up: migration_20261209_155500_galerij_en_testpagina.up, down: migration_20261209_155500_galerij_en_testpagina.down, name: '20261209_155500_galerij_en_testpagina' },
];
