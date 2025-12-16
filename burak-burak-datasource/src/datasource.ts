import {
  DataSourceApi,
  DataQueryRequest,
  DataQueryResponse,
  FieldType,
  MutableDataFrame,
} from '@grafana/data';

import { MyDataSourceOptions, MyQuery } from './types';

// Mock JSON'u direkt dosyadan import ediyoruz (REST API yok).
import readings from './mock/iot.json';

type Reading = {
  deviceId: string;
  ts: string;
  distanceCm?: number;
  batteryV?: number;
};

export class DataSource extends DataSourceApi<MyQuery, MyDataSourceOptions> {
  async query(options: DataQueryRequest<MyQuery>): Promise<DataQueryResponse> {
    const data: MutableDataFrame[] = [];

    for (const target of options.targets) {
      if (target.hide) continue;

      const deviceId = target.deviceId ?? 'duck-001';
      const limit = target.limit ?? 20;
      const field = target.field ?? 'distanceCm';
      const output = target.output ?? 'timeseries';

      try {
        let rows = (readings as Reading[]).filter(r => r.deviceId === deviceId);
        rows = rows.sort((a, b) => new Date(a.ts).getTime() - new Date(b.ts).getTime());
        if (limit > 0) rows = rows.slice(-limit);

        if (output === 'table') {
          const frame = new MutableDataFrame({
            refId: target.refId,
            name: `IoT Table (${deviceId})`,
            fields: [
              { name: 'ts', type: FieldType.time },
              { name: 'deviceId', type: FieldType.string },
              { name: 'distanceCm', type: FieldType.number },
              { name: 'batteryV', type: FieldType.number },
            ],
          });

          for (const r of rows) {
            frame.add({
              ts: new Date(r.ts).getTime(),
              deviceId: r.deviceId,
              distanceCm: r.distanceCm ?? null,
              batteryV: r.batteryV ?? null,
            });
          }
          data.push(frame);
        } else {
          const frame = new MutableDataFrame({
            refId: target.refId,
            name: `IoT ${field} (${deviceId})`,
            fields: [
              { name: 'time', type: FieldType.time },
              { name: field, type: FieldType.number },
            ],
          });

          for (const r of rows) {
            frame.add({
              time: new Date(r.ts).getTime(),
              [field]: (r as any)[field] ?? null,
            } as any);
          }
          data.push(frame);
        }
      } catch (e: any) {
        // Bonus: error handling (dosya/parse/logic vs)
        throw new Error(`Mock data error (${target.refId}): ${e?.message ?? String(e)}`);
      }
    }

    return { data };
  }

  async testDatasource() {
    try {
      if (!Array.isArray(readings)) {
        return { status: 'error', message: 'Mock JSON is not an array.' };
      }
      return { status: 'success', message: 'Success! Mock JSON loaded.' };
    } catch (e: any) {
      return { status: 'error', message: `Mock JSON load failed: ${e?.message ?? String(e)}` };
    }
  }
}
