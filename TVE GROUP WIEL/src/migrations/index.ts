import * as migration_20261203_084224_initial_payload from './20261203_084224_initial_payload';

export const migrations = [
  {
    up: migration_20261203_084224_initial_payload.up,
    down: migration_20261203_084224_initial_payload.down,
    name: '20261203_084224_initial_payload'
  },
];
