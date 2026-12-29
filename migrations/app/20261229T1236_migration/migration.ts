#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/858d0e1cdb2869e8ca26846e4133c4722c14b333bd18d1a1f45e6755dd1684c4/contract';
import endContract from '../../snapshots/858d0e1cdb2869e8ca26846e4133c4722c14b333bd18d1a1f45e6755dd1684c4/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Url',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('originalUrl', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shortCode', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('visits', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Url',
        constraint: 'Url_shortCode_key',
        columns: ['shortCode'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
