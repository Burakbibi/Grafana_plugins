import { DataQuery, DataSourceJsonData } from '@grafana/data';

export interface MyQuery extends DataQuery {
  deviceId?: string;
  limit?: number;
  field?: 'distanceCm' | 'batteryV';
  output?: 'table' | 'timeseries';
}

export const defaultQuery: Partial<MyQuery> = {
  deviceId: 'duck-001',
  limit: 20,
  field: 'distanceCm',
  output: 'timeseries',
};

export interface MyDataSourceOptions extends DataSourceJsonData {}

export interface MySecureJsonData {}
