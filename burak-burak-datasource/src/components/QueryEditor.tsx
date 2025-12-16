import React, { ChangeEvent } from 'react';
import { InlineField, InlineFieldRow, Input, Select } from '@grafana/ui';
import { QueryEditorProps } from '@grafana/data';

import { DataSource } from '../datasource';
import { MyDataSourceOptions, MyQuery, defaultQuery } from '../types';

type Props = QueryEditorProps<DataSource, MyQuery, MyDataSourceOptions>;

export function QueryEditor({ query, onChange, onRunQuery }: Props) {
  const q = { ...defaultQuery, ...query };

  const onDeviceIdChange = (e: ChangeEvent<HTMLInputElement>) => onChange({ ...q, deviceId: e.target.value });
  const onLimitChange = (e: ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value);
    onChange({ ...q, limit: Number.isFinite(n) ? n : 20 });
  };

  const onFieldChange = (v: any) => { onChange({ ...q, field: v?.value ?? 'distanceCm' }); onRunQuery(); };
  const onOutputChange = (v: any) => { onChange({ ...q, output: v?.value ?? 'timeseries' }); onRunQuery(); };

  return (
    <>
      <div style={{ marginBottom: 8, fontWeight: 600 }}>Developed by Burak İbicioğlu</div>

      <InlineFieldRow>
        <InlineField label="deviceId" labelWidth={12}>
          <Input width={20} value={q.deviceId ?? 'duck-001'} onChange={onDeviceIdChange} onBlur={onRunQuery} />
        </InlineField>

        <InlineField label="limit" labelWidth={10}>
          <Input width={12} type="number" value={q.limit ?? 20} onChange={onLimitChange} onBlur={onRunQuery} />
        </InlineField>

        <InlineField label="field" labelWidth={10}>
          <Select
            width={18}
            value={{ label: q.field === 'batteryV' ? 'batteryV' : 'distanceCm', value: q.field ?? 'distanceCm' }}
            options={[
              { label: 'distanceCm', value: 'distanceCm' },
              { label: 'batteryV', value: 'batteryV' },
            ]}
            onChange={onFieldChange}
          />
        </InlineField>

        <InlineField label="output" labelWidth={10}>
          <Select
            width={18}
            value={{ label: q.output === 'table' ? 'Table' : 'Time series', value: q.output ?? 'timeseries' }}
            options={[
              { label: 'Time series', value: 'timeseries' },
              { label: 'Table', value: 'table' },
            ]}
            onChange={onOutputChange}
          />
        </InlineField>
      </InlineFieldRow>
    </>
  );
}
