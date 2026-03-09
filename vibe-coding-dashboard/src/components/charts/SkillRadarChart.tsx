import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const skillData = {
  dimensions: ['编码', '调试', '设计', '协作', '学习', '创意'],
  current: [85, 72, 68, 75, 90, 78],
  previous: [70, 65, 55, 60, 80, 65],
};

export default function SkillRadarChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    chartInstance.current = echarts.init(chartRef.current);

    const handleResize = () => {
      chartInstance.current?.resize();
    };
    window.addEventListener('resize', handleResize);

    const option: any = {
      radar: {
        indicator: skillData.dimensions.map((dim) => ({
          name: dim,
          max: 100,
        })),
        center: ['50%', '50%'],
        radius: '65%',
        axisName: {
          color: 'rgba(248, 250, 252, 0.8)',
          fontSize: 13,
          fontWeight: 500,
          fontFamily: 'IBM Plex Sans',
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.15)',
            width: 1,
          },
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)',
            width: 1,
          },
        },
        splitArea: {
          show: true,
          areaStyle: {
            color: ['rgba(255, 255, 255, 0.03)', 'rgba(255, 255, 255, 0.06)'],
          },
        },
      },
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        borderColor: 'rgba(202, 138, 4, 0.5)',
        borderWidth: 1,
        padding: [12, 16],
        textStyle: {
          color: '#F8FAFC',
          fontSize: 14,
          fontFamily: 'IBM Plex Sans',
        },
        formatter: (params: any) => {
          const data = params.value;
          const dim = skillData.dimensions;
          let html = `<div style="font-weight:600;margin-bottom:8px">${params.name}</div>`;
          data.forEach((val: number, idx: number) => {
            const color = params.name === '当前水平' ? '#EAB308' : 'rgba(248, 250, 252, 0.5)';
            html += `<div style="margin:4px 0">${dim[idx]}: <span style="color:${color};font-weight:700">${val}</span></div>`;
          });
          return html;
        },
        extraCssText: 'backdrop-filter: blur(10px); border-radius: 8px; box-shadow: 0 8px 32px rgba(0,0,0,0.4);',
      },
      legend: {
        data: ['当前水平', '上月对比'],
        bottom: 0,
        itemGap: 20,
        textStyle: {
          color: 'rgba(248, 250, 252, 0.8)',
          fontSize: 12,
          fontWeight: 500,
          fontFamily: 'IBM Plex Sans',
        },
        icon: 'roundRect',
        itemWidth: 16,
        itemHeight: 16,
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: skillData.current,
              name: '当前水平',
              symbol: 'circle',
              symbolSize: 6,
              lineStyle: {
                color: '#EAB308',
                width: 2,
              },
              itemStyle: {
                color: '#EAB308',
                borderColor: '#0F172A',
                borderWidth: 2,
              },
              areaStyle: {
                color: 'rgba(234, 179, 8, 0.25)',
              },
            },
            {
              value: skillData.previous,
              name: '上月对比',
              symbol: 'circle',
              symbolSize: 4,
              lineStyle: {
                color: 'rgba(248, 250, 252, 0.4)',
                width: 2,
                type: 'dashed',
              },
              itemStyle: {
                color: 'rgba(248, 250, 252, 0.5)',
              },
              areaStyle: {
                color: 'rgba(248, 250, 252, 0.05)',
              },
            },
          ],
          animationDuration: 800,
          animationEasing: 'cubicOut',
        },
      ],
    };

    chartInstance.current.setOption(option);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, []);

  return (
    <div className="glass-chart-container animate-pop delay-300" style={{ height: '100%' }}>
      <div className="glass-chart-header">
        <h3 className="glass-chart-title">技能成长</h3>
      </div>
      <div ref={chartRef} style={{ height: '340px' }} />
    </div>
  );
}
