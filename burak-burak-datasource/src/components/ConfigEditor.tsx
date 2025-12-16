import React from 'react';
import { DataSourcePluginOptionsEditorProps } from '@grafana/data';
import { MyDataSourceOptions, MySecureJsonData } from '../types';

export function ConfigEditor(props: DataSourcePluginOptionsEditorProps<MyDataSourceOptions, MySecureJsonData>) {
  return (
    <div style={{ fontWeight: 600 }}>
      Developed by Burak İbicioğlu
    </div>
  );
}
