#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/fbeeb9ecfcbf612fab4abca34d88f4607ed68e9716800effd24876be84a856a7/contract';
import endContract from '../../snapshots/fbeeb9ecfcbf612fab4abca34d88f4607ed68e9716800effd24876be84a856a7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Campaign',
        columns: [
          col('CampaignId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('CreatedUtc', 'timestamp', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamp-string@1' },
          }),
          col('Name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('UpdatedUtc', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
        ],
        constraints: [primaryKey(['CampaignId'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'File',
        columns: [
          col('CreatedUtc', 'timestamp', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamp-string@1' },
          }),
          col('FileId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('FileName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('UpdatedUtc', 'timestamptz', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-string@1' },
          }),
        ],
        constraints: [primaryKey(['FileId'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
