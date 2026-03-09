import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const projectData = {
  categories: ['Web应用', '工具脚本', '数据可视化', '移动端', '其他'],
  planning: [2, 3, 1, 2, 1],
  inProgress: [3, 2, 2, 1, 1],
  completed: [4, 5, 3, 2, 2],
};

export default function ProjectStackChart() {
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
      grid: {
        left: '3%',
        right: '4%',
        bottom: '12%',
        top: '8%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: projectData.categories,
        axisLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.2)',
            width: 1,
          },
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: 'rgba(248, 250, 252, 0.8)',
          fontSize: 12,
          fontWeight: 500,
          fontFamily: 'IBM Plex Sans',
          interval: 0,
        },
      },
      yAxis: {
        type: 'value',
        name: '项目数',
        nameTextStyle: {
          color: 'rgba(248, 250, 252, 0.8)',
          fontSize: 12,
          fontWeight: 500,
          fontFamily: 'IBM Plex Sans',
          padding: [0, 0, 0, -20],
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: 'rgba(248, 250, 252, 0.7)',
          fontSize: 12,
          fontWeight: 500,
          fontFamily: 'IBM Plex Sans',
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)',
            type: 'dashed',
            width: 1,
          },
        },
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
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
          let html = `<div style="font-weight:600;margin-bottom:8px">${params[0].name}</div>`;
          params.forEach((p: any) => {
            const color = p.color;
            html += `<div style="margin:4px 0;display:flex;align-items:center;gap:8px">
              <span style="display:inline-block;width:12px;height:12px;background:${color};border-radius:2px"></span>
              ${p.seriesName}: <span style="font-weight:700">${p.value}</span>
            </div>`;
          });
          const total = params.reduce((sum: number, p: any) => sum + p.value, 0);
          html += `<div style="margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.2);font-weight:600">总计: ${total}</div>`;
          return html;
        },
        extraCssText: 'backdrop-filter: blur(10px); border-radius: 8px; box-shadow: 0 8px 32px rgba(0,0,0,0.4);',
      },
      legend: {
        data: ['规划中', '进行中', '已完成'],
        bottom: 0,
        itemGap: 24,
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
          name: '规划中',
          type: 'bar',
          stack: 'total',
          data: projectData.planning,
          barWidth: '55%',
          itemStyle: {
            color: 'rgba(148, 163, 184, 0.6)',
            borderRadius: [0, 0, 4, 4],
          },
          emphasis: {
            itemStyle: {
              color: 'rgba(148, 163, 184, 0.8)',
            },
          },
          animationDelay: 0,
        },
        {
          name: '进行中',
          type: 'bar',
          stack: 'total',
          data: projectData.inProgress,
          itemStyle: {
            color: '#EAB308',
          },
          emphasis: {
            itemStyle: {
              color: '#FDE047',
            },
          },
          animationDelay: 200,
        },
        {
          name: '已完成',
          type: 'bar',
          stack: 'total',
          data: projectData.completed,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: '#10B981' },
                { offset: 1, color: '#059669' },
              ],
            },
            borderRadius: [4, 4, 0, 0],
          },
          emphasis: {
            itemStyle: {
              color: {
                type: 'linear',
                x: 0, y: 0, x2: 0, y2: 1,
                colorStops: [
                  { offset: 0, color: '#34D399' },
                  { offset: 1, color: '#10B981' },
                ],
              },
            },
          },
          animationDelay: 400,
        },
      ],
      animationDuration: 600,
      animationEasing: 'cubicOut',
    };

    chartInstance.current.setOption(option);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, []);

  return (
    <div className="glass-chart-container animate-pop delay-400" style={{ height: '100%' }}>
      <div className="glass-chart-header">
        <h3 className="glass-chart-title">作品迭代进度</h3>
      </div>
      <div ref={chartRef} style={{ height: '340px' }} />
    </div>
  );
}
