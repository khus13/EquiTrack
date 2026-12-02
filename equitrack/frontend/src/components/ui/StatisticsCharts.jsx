import { useEffect, useRef } from 'react';
import { BarController, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js';
import { useNavigate } from 'react-router-dom';

ChartJS.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function themeColors() {
  const styles = getComputedStyle(document.documentElement);
  const text = styles.getPropertyValue('--text').trim();
  const line = styles.getPropertyValue('--line').trim();
  const primary = styles.getPropertyValue('--primary').trim();
  const blue = styles.getPropertyValue('--status-progress').trim();
  const page = styles.getPropertyValue('--page').trim();
  return {
    text: `rgb(${text})`,
    page: `rgb(${page})`,
    line: `rgb(${line})`,
    grid: `rgb(${line} / .45)`,
    green: `rgb(${primary})`,
    blue: `rgb(${blue})`,
    primaryChannels: primary,
    blueChannels: blue,
  };
}

function gradient(context, channels) {
  const fill = context.createLinearGradient(0, 0, 0, context.canvas.height);
  fill.addColorStop(0, `rgb(${channels} / .78)`);
  fill.addColorStop(1, `rgb(${channels} / .12)`);
  return fill;
}

export function ReportsByMonthChart({ items }) {
  const canvas = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const colors = themeColors();
    const chart = new ChartJS(canvas.current, {
      type: 'bar',
      data: {
        labels: items.map((item) => item.label),
        datasets: [
          { label: 'Created', data: items.map((item) => item.created), backgroundColor: (context) => gradient(context.chart.ctx, colors.primaryChannels), borderColor: colors.green, borderWidth: 1, borderRadius: 7, borderSkipped: false, maxBarThickness: 34 },
          { label: 'Solved', data: items.map((item) => item.solved), backgroundColor: (context) => gradient(context.chart.ctx, colors.blueChannels), borderColor: colors.blue, borderWidth: 1, borderRadius: 7, borderSkipped: false, maxBarThickness: 34 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 500, easing: 'easeOutQuart' },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { color: colors.text, usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, padding: 18 } },
          tooltip: {
            backgroundColor: colors.page,
            titleColor: colors.text,
            bodyColor: colors.text,
            borderColor: colors.line,
            borderWidth: 1,
            padding: 12,
            cornerRadius: 10,
            displayColors: true,
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: colors.text } },
          y: { beginAtZero: true, ticks: { precision: 0, color: colors.text }, grid: { color: colors.grid }, border: { display: false } },
        },
        onClick: (_event, points) => {
          if (!points.length) return;
          const item = items[points[0].index];
          const match = item.label.match(/^([A-Za-z]{3}) (\d{4})$/);
          const monthIndex = match && ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(match[1]);
          if (!match || monthIndex < 0) return;
          const year = Number(match[2]);
          const from = new Date(Date.UTC(year, monthIndex, 1));
          const to = new Date(Date.UTC(year, monthIndex + 1, 0));
          const params = new URLSearchParams({ from: from.toISOString().slice(0, 10), to: to.toISOString().slice(0, 10) });
          if (points[0].datasetIndex === 1) params.set('status', 'Solved');
          navigate(`/admin/reports?${params.toString()}`);
        },
      },
    });
    return () => chart.destroy();
  }, [items]);

  return <div className="relative h-72 w-full sm:h-80"><canvas ref={canvas} aria-label="Monthly created and solved reports. Select a bar to view related reports." role="img" /></div>;
}

export function DistributionChart({ title, items, color = 'green' }) {
  const canvas = useRef(null);

  useEffect(() => {
    const colors = themeColors();
    const channels = color === 'blue' ? colors.blueChannels : colors.primaryChannels;
    const chart = new ChartJS(canvas.current, {
      type: 'bar',
      data: {
        labels: items.map((item) => item.label),
        datasets: [{
          label: title,
          data: items.map((item) => item.count),
          backgroundColor: (context) => gradient(context.chart.ctx, channels),
          borderColor: color === 'blue' ? colors.blue : colors.green,
          borderWidth: 1,
          borderRadius: 7,
          borderSkipped: false,
          maxBarThickness: 28,
        }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 450, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colors.page,
            titleColor: colors.text,
            bodyColor: colors.text,
            borderColor: colors.line,
            borderWidth: 1,
            padding: 11,
            cornerRadius: 9,
          },
        },
        scales: {
          x: { beginAtZero: true, ticks: { precision: 0, color: colors.text }, grid: { color: colors.grid }, border: { display: false } },
          y: { grid: { display: false }, ticks: { color: colors.text, autoSkip: false }, border: { display: false } },
        },
      },
    });
    return () => chart.destroy();
  }, [color, items, title]);

  const height = Math.min(360, Math.max(180, items.length * 38));
  return <div className="w-full" style={{ height }}><canvas ref={canvas} aria-label={`${title} report distribution chart.`} role="img" /></div>;
}
