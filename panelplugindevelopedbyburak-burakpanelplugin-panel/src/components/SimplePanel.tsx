import React, { useState } from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2, useTheme2 } from '@grafana/ui';
import { PanelDataErrorView } from '@grafana/runtime';

interface Props extends PanelProps<SimpleOptions> {}

const getStyles = () => {
  return {
    wrapper: css`
      font-family: Open Sans;
      position: relative;
    `,
    svg: css`
      position: absolute;
      top: 0;
      left: 0;
    `,
    textBox: css`
      position: absolute;
      bottom: 0;
      left: 0;
      padding: 10px;
    `,
  };
};

export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const theme = useTheme2();
  const styles = useStyles2(getStyles);

  // --- GERÇEK VERİ: serinin SON değerini çek ---
  let latestValue: number | undefined = undefined;

  if (data.series.length > 0) {
    const firstSeries = data.series[0];

    // genelde 0 = time, 1 = value, ama yine de type=number olan field'ı arıyoruz
    const valueField =
      firstSeries.fields.find((f) => f.type === 'number') ?? firstSeries.fields[1];

    const values = valueField?.values;

    if (values && values.length > 0) {
      const lastIndex = values.length - 1;
      // values Grafana'da "vector" oluyor, .get ile erişmek daha güvenli
      const v = (values as any).get ? (values as any).get(lastIndex) : (values as any)[lastIndex];
      latestValue = Number(v);
    }
  }

  // --- Responsive radius hesabı ---
  const baseRadius = Math.min(width, height) / 4 || 40;

  // --- Hover interactivity için state ---
  const [hovered, setHovered] = useState(false);
  const radius = hovered ? baseRadius * 1.1 : baseRadius;



  // CHANGED: Değere göre dinamik renk.
  // Veri varsa her zaman threshold'a göre renk seçiyoruz,
  // veri yoksa panel ayarındaki baseColor / default renk kullanılıyor.
  let circleColor: string;

  if (typeof latestValue === 'number') {
    // Veri var → her zaman dinamik renk
    if (latestValue < 30) {
      circleColor = theme.colors.success.main;  // düşük değer → yeşil
    } else if (latestValue < 60) {
      circleColor = theme.colors.warning.main;  // orta değer → sarı
    } else {
      circleColor = theme.colors.error.main;    // yüksek değer → kırmızı
    }
  } else {
    // Veri yok → kullanıcı seçtiyse baseColor, yoksa default mavi
    circleColor = options.baseColor || theme.colors.primary.main;
  }








  // --- Metin boyutu (option’dan, yoksa 14) ---
  const textSize = options.textSize ?? 14;

  // --- Hiç seri yoksa standart hata paneli ---
  if (data.series.length === 0) {
    return <PanelDataErrorView fieldConfig={fieldConfig} panelId={id} data={data} needsStringField />;
  }

  return (
    <div
      className={cx(
        styles.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
        `
      )}
    >
      <svg
        className={styles.svg}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        viewBox={`-${width / 2} -${height / 2} ${width} ${height}`}
      >
        <g>
          {/* Dinamik renk + radius + hover interactivity */}
          <circle
            data-testid="simple-panel-circle"
            r={radius}
            style={{
              fill: circleColor,
              transition: 'all 0.2s ease-out',
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          />
        </g>
      </svg>

      {/* Text container */}
      <div className={styles.textBox} style={{ fontSize: textSize }}>
        {/* Ödev gereği: isim yazısı */}
        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
          Developed by Burak İbicioğlu 2200003238
        </div>

        {/* Query’den gelen SON değeri isteğe bağlı göster */}
        {options.showSeriesValue && typeof latestValue === 'number' && (
          <div>Current value: {latestValue.toFixed(2)}</div>
        )}

        {/* Var olan opsiyonlar: series count + text option */}
        {options.showSeriesCount && (
          <div data-testid="simple-panel-series-counter">
            Number of series: {data.series.length}
          </div>
        )}

        <div>Text option value: {options.text}</div>
      </div>
    </div>
  );
};
