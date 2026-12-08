#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3bf980d3c38e0dc5746f4b35655a013bbf4d65da56a56b3d706253b4870e4bf0/contract';
import endContract from '../../snapshots/3bf980d3c38e0dc5746f4b35655a013bbf4d65da56a56b3d706253b4870e4bf0/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/fbeeb9ecfcbf612fab4abca34d88f4607ed68e9716800effd24876be84a856a7/contract';
import startContract from '../../snapshots/fbeeb9ecfcbf612fab4abca34d88f4607ed68e9716800effd24876be84a856a7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropColumn({ schema: 'public', table: 'File', column: 'UpdatedUtc' })];
  }
}

MigrationCLI.run(import.meta.url, M);
