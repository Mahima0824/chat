import React from 'react';
import Chart from 'react-apexcharts';
import Card from '../../../components/ui/Card';
import { useTheme } from '../../../context/ThemeContext';

const ApexCharts = () => {
  const { theme } = useTheme();

  // Common chart options
  const chartOptions = {
    chart: {
      type: 'line',
      height: 350,
      background: 'transparent',
      toolbar: {
        show: false,
      },
      dropShadow: {
        enabled: true,
        top: 1,
        left: 1,
        blur: 3,
        opacity: 0.5,
        color: 'var(--color-primary-500)',
      },
      foreColor: theme === 'dark' ? '#E5E7EB' : '#4B5563',
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    tooltip: {
      theme: theme,
    },
    grid: {
      borderColor: theme === 'dark' ? '#374151' : '#E5E7EB',
    },
  };

  // Sample data for all charts
  // Helper function for generating random data
  const generateRandomData = (count, min, max) => {
    return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
  };

  const chartData = {
    line: {
      series: [
        {
          name: 'Patients',
          data: [30, 40, 35, 50, 49, 60, 70, 91, 125],
        },
        {
          name: 'Appointments',
          data: [20, 29, 37, 36, 44, 45, 50, 58, 72],
        },
      ],
      options: {
        ...chartOptions,
        colors: ['#02A9D2', '#10b981'],
        xaxis: {
          categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        },
      },
    },
    area: {
      series: [
        {
          name: 'Revenue',
          data: [31, 40, 28, 51, 42, 109, 100],
        },
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'area',
        },
        colors: ['var(--color-indigo-500)'],
        xaxis: {
          categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        },
        fill: {
          type: 'gradient',
          gradient: {
            shadeIntensity: 1,
            opacityFrom: 0.7,
            opacityTo: 0.2,
            stops: [0, 90, 100]
          },
        },
      },
    },
    bar: {
      series: [
        {
          name: 'Doctors',
          data: [30, 40, 45, 50, 49, 60, 70, 91],
        },
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'bar',
        },
        colors: ['var(--color-amber-500)'],
        plotOptions: {
          bar: {
            borderRadius: 8,
            horizontal: false,
            columnWidth: '60%',
            distributed: false,
          },
        },
        xaxis: {
          categories: ['Cardio', 'Dental', 'ENT', 'Neurology', 'Ortho', 'Pediatric', 'Surgery', 'Urology'],
        },
      },
    },
    pie: {
      series: [44, 55, 13, 43, 22],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'pie',
        },
        labels: ['Cardio', 'Dental', 'ENT', 'Neurology', 'Others'],
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)', 'var(--color-amber-500)', 'var(--color-indigo-500)', 'var(--color-red-500)'],
        legend: {
          position: 'bottom',
        },
      },
    },
    donut: {
      series: [44, 55, 41, 17, 15],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'donut',
        },
        labels: ['In-Patient', 'Out-Patient', 'Emergency', 'Surgery', 'Therapy'],
        colors: ['var(--color-sky-500)', 'var(--color-pink-500)', 'var(--color-emerald-500)', 'var(--color-amber-500)', 'var(--color-indigo-500)'],
        legend: {
          position: 'bottom',
        },
        plotOptions: {
          pie: {
            donut: {
              size: '70%',
            }
          }
        },
      },
    },
    scatter: {
      series: [
        {
          name: 'Male Patients',
          data: generateRandomData(20, 20, 80).map((y, i) => [20 + i * 3, y]),
        },
        {
          name: 'Female Patients',
          data: generateRandomData(20, 20, 80).map((y, i) => [20 + i * 3, y]),
        },
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'scatter',
          zoom: {
            enabled: true,
            type: 'xy',
          },
        },
        colors: ['var(--color-primary-500)', 'var(--color-pink-500)'],
        xaxis: {
          tickAmount: 10,
          labels: {
            formatter: function (val) {
              return parseFloat(val).toFixed(0);
            },
          },
          title: {
            text: 'Age',
          },
        },
        yaxis: {
          tickAmount: 7,
          title: {
            text: 'Blood Pressure',
          },
        },
      },
    },
    candlestick: {
      series: [
        {
          data: [
            { x: 'Mon', y: [6629.81, 6650.5, 6623.04, 6633.33] },
            { x: 'Tue', y: [6632.01, 6643.59, 6620, 6630.11] },
            { x: 'Wed', y: [6630.71, 6648.95, 6623.34, 6635.65] },
            { x: 'Thu', y: [6635.65, 6651, 6629.67, 6638.24] },
            { x: 'Fri', y: [6638.24, 6640, 6620, 6624.47] },
          ],
        },
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'candlestick',
        },
        plotOptions: {
          candlestick: {
            colors: {
              upward: 'var(--color-emerald-500)',
              downward: 'var(--color-rose-500)',
            },
          },
        },
        title: {
          text: 'Weekly Medical Stock',
          align: 'left',
        },
        xaxis: {
          type: 'category',
        },
        yaxis: {
          tooltip: {
            enabled: true,
          },
        },
      },
    },
    radar: {
      series: [
        {
          name: 'This Month',
          data: [80, 50, 30, 40, 60, 20],
        },
        {
          name: 'Last Month',
          data: [60, 70, 45, 50, 40, 35],
        },
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'radar',
        },
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)'],
        xaxis: {
          categories: ['Cardio', 'Neurology', 'Pediatric', 'Surgery', 'Dental', 'Therapy'],
        },
        fill: {
          opacity: 0.2,
        },
        stroke: {
          width: 2,
        },
        markers: {
          size: 4,
          hover: {
            size: 6,
          },
        },
      },
    },
    // Mixed Chart (Line + Column)
    mixed: {
      series: [{
        name: 'In-Patients',
        type: 'column',
        data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30, 45],
      }, {
        name: 'Out-Patients',
        type: 'line',
        data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39, 51],
      }],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'line',
        },
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)'],
        stroke: {
          width: [0, 4],
          curve: 'smooth',
        },
        plotOptions: {
          bar: {
            borderRadius: 6,
            columnWidth: '50%',
          }
        },
        xaxis: {
          categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        },
        yaxis: [{
          title: {
            text: 'In-Patients',
          },
        }, {
          opposite: true,
          title: {
            text: 'Out-Patients'
          }
        }]
      }
    },

    // Polar Area Chart
    polar: {
      series: [14, 23, 21, 17, 15, 10],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'polarArea',
        },
        labels: ['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology', 'ENT'],
        stroke: {
          colors: [theme === 'dark' ? '#1f2937' : '#fff'],
          width: 2,
        },
        fill: {
          opacity: 0.85
        },
        legend: {
          position: 'bottom'
        },
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)', 'var(--color-amber-500)', 'var(--color-indigo-500)', 'var(--color-red-500)', 'var(--color-sky-500)']
      }
    },

    // Radial Bar Chart
    radial: {
      series: [67, 84, 52],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'radialBar',
        },
        plotOptions: {
          radialBar: {
            offsetY: 0,
            startAngle: 0,
            endAngle: 270,
            hollow: {
              margin: 5,
              size: '30%',
              background: 'transparent',
            },
            dataLabels: {
              name: {
                show: false,
              },
              value: {
                show: false,
              }
            }
          }
        },
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)', 'var(--color-amber-500)'],
        labels: ['ICU Beds', 'General Beds', 'Emergency Beds'],
        legend: {
          show: true,
          floating: true,
          fontSize: '14px',
          position: 'left',
          offsetX: 0,
          offsetY: 15,
          labels: {
            useSeriesColors: true,
          },
          markers: {
            size: 0
          },
          formatter: function(seriesName, opts) {
            return seriesName + ":  " + opts.w.globals.series[opts.seriesIndex] + "%"
          },
          itemMargin: {
            vertical: 3
          }
        },
      }
    },

    // Bubble Chart
    bubble: {
      series: [{
        name: 'Clinic A',
        data: generateRandomData(15, 30, 90).map((y, i) => ({
          x: 20 + i * 4,
          y: y,
          z: Math.floor(Math.random() * 30) + 10
        }))
      }, {
        name: 'Clinic B',
        data: generateRandomData(15, 30, 90).map((y, i) => ({
          x: 20 + i * 4,
          y: y,
          z: Math.floor(Math.random() * 30) + 10
        }))
      }, {
        name: 'Clinic C',
        data: generateRandomData(15, 30, 90).map((y, i) => ({
          x: 20 + i * 4,
          y: y,
          z: Math.floor(Math.random() * 30) + 10
        }))
      }],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'bubble',
        },
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)', 'var(--color-amber-500)'],
        dataLabels: {
          enabled: false
        },
        fill: {
          opacity: 0.7,
          type: 'solid',
        },
        xaxis: {
          tickAmount: 12,
          min: 15,
          max: 85,
          title: {
            text: 'Age Group'
          }
        },
        yaxis: {
          max: 100,
          title: {
            text: 'Health Score %'
          }
        },
        tooltip: {
          y: {
            formatter: function (val) {
              return val + "%";
            }
          }
        }
      }
    },

    // Heatmap Chart
    heatmap: {
      series: [
        {
          name: 'Mon',
          data: generateRandomData(12, 10, 60)
        },
        {
          name: 'Tue',
          data: generateRandomData(12, 10, 60)
        },
        {
          name: 'Wed',
          data: generateRandomData(12, 10, 60)
        },
        {
          name: 'Thu',
          data: generateRandomData(12, 10, 60)
        },
        {
          name: 'Fri',
          data: generateRandomData(12, 10, 60)
        },
        {
          name: 'Sat',
          data: generateRandomData(12, 5, 40)
        },
        {
          name: 'Sun',
          data: generateRandomData(12, 5, 40)
        }
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'heatmap',
        },
        dataLabels: {
          enabled: false
        },
        xaxis: {
          categories: ['8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm']
        },
        plotOptions: {
          heatmap: {
            shadeIntensity: 0.5,
            colorScale: {
              ranges: [{
                from: 0,
                to: 20,
                color: '#10b981',
                name: 'Low',
              },
              {
                from: 21,
                to: 40,
                color: '#f59e0b',
                name: 'Medium',
              },
              {
                from: 41,
                to: 60,
                color: '#ef4444',
                name: 'High',
              }]
            }
          }
        }
      }
    },

    // Treemap Chart
    treemap: {
      series: [
        {
          data: [
            { x: 'Cardiology', y: 218 },
            { x: 'Neurology', y: 149 },
            { x: 'Orthopedics', y: 184 },
            { x: 'Pediatrics', y: 155 },
            { x: 'Dermatology', y: 99 },
            { x: 'ENT', y: 88 },
            { x: 'Dental', y: 120 },
            { x: 'Surgery', y: 178 },
            { x: 'Therapy', y: 95 },
            { x: 'Radiology', y: 142 },
          ]
        }
      ],
      options: {
        ...chartOptions,
        chart: {
          ...chartOptions.chart,
          type: 'treemap',
        },
        colors: ['var(--color-primary-500)', 'var(--color-emerald-500)', 'var(--color-amber-500)', 'var(--color-indigo-500)', 'var(--color-red-500)', 'var(--color-sky-500)', 'var(--color-pink-500)', 'var(--color-teal-500)', 'var(--color-orange-500)', 'var(--color-indigo-500)'],
        plotOptions: {
          treemap: {
            distributed: true,
            enableShades: false
          }
        },
        dataLabels: {
          enabled: true,
          style: {
            fontSize: '12px',
          },
          formatter: function(text, op) {
            return [text, op.value]
          },
          offsetY: -4
        },
      }
    }

  };
  return (
    <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">ApexCharts</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Modern charting library with interactive visualizations</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Mixed Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Monthly Patient Statistics</h3>
          <Chart options={chartData.mixed.options} series={chartData.mixed.series} type="line" height={350} />
        </Card>
        {/* Row 2: Main Charts */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Patients & Appointments</h3>
          <Chart options={chartData.line.options} series={chartData.line.series} type="line" height={350} />
        </Card>

        {/* Bubble Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Patient Health Analysis</h3>
          <Chart options={chartData.bubble.options} series={chartData.bubble.series} type="bubble" height={350} />
        </Card>

        {/* Row 3: Additional Charts */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Weekly Revenue</h3>
          <Chart options={chartData.area.options} series={chartData.area.series} type="area" height={350} />
        </Card>

        {/* Polar Area Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Department Distribution</h3>
          <Chart options={chartData.polar.options} series={chartData.polar.series} type="polarArea" height={350} />
        </Card>

        {/* Bar Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Doctors by Department</h3>
          <Chart options={chartData.bar.options} series={chartData.bar.series} type="bar" height={350} />
        </Card>

        {/* Pie Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Department Distribution</h3>
          <Chart options={chartData.pie.options} series={chartData.pie.series} type="pie" height={350} />
        </Card>

        {/* Donut Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Patient Types</h3>
          <Chart options={chartData.donut.options} series={chartData.donut.series} type="donut" height={350} />
        </Card>

        {/* Scatter Plot */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Age vs Blood Pressure</h3>
          <Chart options={chartData.scatter.options} series={chartData.scatter.series} type="scatter" height={350} />
        </Card>

        {/* Candlestick Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Weekly Medical Stock</h3>
          <Chart options={chartData.candlestick.options} series={chartData.candlestick.series} type="candlestick" height={350} />
        </Card>

        {/* Radar Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Department Performance</h3>
          <Chart options={chartData.radar.options} series={chartData.radar.series} type="radar" height={350} />
        </Card>

        {/* Radial Bar Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Bed Occupancy Rate</h3>
          <Chart options={chartData.radial.options} series={chartData.radial.series} type="radialBar" height={350} />
        </Card>

        {/* Heatmap Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Weekly Appointment Heatmap</h3>
          <Chart options={chartData.heatmap.options} series={chartData.heatmap.series} type="heatmap" height={350} />
        </Card>

        {/* Treemap Chart */}
        <Card className="p-5">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Department Patient Volume</h3>
          <Chart options={chartData.treemap.options} series={chartData.treemap.series} type="treemap" height={350} />
        </Card>
      </div>
    </div>
  )
}

export default ApexCharts;
