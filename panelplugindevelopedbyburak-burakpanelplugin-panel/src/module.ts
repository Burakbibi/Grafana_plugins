import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'text',
      name: 'Simple text option',
      description: 'Description of panel option',
      defaultValue: 'Default value of text input option',
    })
    .addBooleanSwitch({
      path: 'showSeriesCount',
      name: 'Show series counter',
      defaultValue: false,
    })
	// ADDED: Temel renk seçimi (override)
    .addColorPicker({
      path: 'baseColor',
      name: 'Base color',
      description: 'Override circle color (otherwise color depends on value)',
      defaultValue: '#4C78FF',
    })
	// ADDED: Query’den gelen değeri göster/gizle
     .addBooleanSwitch({
       path: 'showSeriesValue',
       name: 'Show value from query',
       description: 'Display latest value from the first series',
       defaultValue: true,
     })
	// ADDED: Metin boyutu kontrolü
      .addNumberInput({
        path: 'textSize',
        name: 'Text size (px)',
        description: 'Controls font size of the text under the circle',
        defaultValue: 14,
        settings: {
          min: 8,
          max: 40,
        },
      })
    .addRadio({
      path: 'seriesCountSize',
      defaultValue: 'sm',
      name: 'Series counter size',
      settings: {
        options: [
          {
            value: 'sm',
            label: 'Small',
          },
          {
            value: 'md',
            label: 'Medium',
          },
          {
            value: 'lg',
            label: 'Large',
          },
        ],
      },
      showIf: (config) => config.showSeriesCount,
    });
});
