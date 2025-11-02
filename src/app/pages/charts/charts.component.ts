import { Component } from '@angular/core';
import { HighchartsChartComponent } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [HighchartsChartComponent, NgFor],
  templateUrl: './charts.component.html',
  styleUrl: './charts.component.scss'
})
export class ChartsComponent {

  chartData: any[] = [
    {
      title: 'Monthly Revenue Trends',
      type: 'line',
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      yAxis: 'Revenue ($)',
      series: [
        { name: 'Product A', data: [29000, 31000, 28000, 34000, 32000, 38000] },
        { name: 'Product B', data: [19000, 23000, 25000, 27000, 26000, 29000] }
      ]
    },
    {
      title: 'Market Share by Region',
      type: 'pie',
      series: [{
        name: 'Share',
        data: [
          { name: 'North America', y: 35 },
          { name: 'Europe', y: 28 },
          { name: 'Asia', y: 22 },
          { name: 'South America', y: 10 },
          { name: 'Africa', y: 5 }
        ]
      }],
      extra: {
        plotOptions: {
          pie: {
            dataLabels: {
              enabled: true,
              format: '{point.name}: {point.percentage:.1f}%'
            }
          }
        }
      }
    },
    {
      title: 'Team Performance',
      type: 'bar',
      categories: ['Team Alpha', 'Team Beta', 'Team Gamma', 'Team Delta'],
      yAxis: 'Tasks Completed',
      series: [
        { name: 'Q1', data: [45, 52, 38, 47] },
        { name: 'Q2', data: [48, 55, 42, 51] }
      ]
    },
    {
      title: 'Customer Engagement Analysis',
      type: 'scatter',
      yAxis: 'Conversion Rate (%)',
      series: [
        {
          name: 'Web Users',
          data: [
            [10, 2.5], [15, 3.2], [20, 4.1], [25, 5.8], [30, 6.5],
            [35, 7.2], [40, 8.9], [45, 9.1], [50, 10.2], [55, 11.5]
          ]
        },
        {
          name: 'Mobile Users',
          data: [
            [8, 1.8], [12, 2.5], [18, 3.5], [22, 4.2], [28, 5.1],
            [32, 6.8], [38, 7.5], [42, 8.2], [48, 9.5], [52, 10.8]
          ]
        }
      ],
      extra: {
        xAxis: {
          title: { text: 'Time Spent (minutes)' }
        }
      }
    },
    {
      title: 'Quarterly Sales by Category',
      type: 'column',
      categories: ['Electronics', 'Clothing', 'Food', 'Books', 'Toys'],
      yAxis: 'Sales (units)',
      series: [
        { name: 'Q1 2024', data: [850, 620, 480, 320, 290] },
        { name: 'Q2 2024', data: [920, 680, 510, 350, 310] }
      ]
    },
    {
      title: 'Website Traffic Over Time',
      type: 'area',
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      yAxis: 'Visitors',
      series: [
        { name: 'Organic', data: [1200, 1400, 1300, 1600, 1800, 2200, 1900] },
        { name: 'Referral', data: [600, 700, 650, 800, 900, 1100, 950] },
        { name: 'Direct', data: [400, 450, 420, 500, 550, 650, 600] }
      ],
      extra: {
        plotOptions: {
          area: {
            stacking: 'normal'
          }
        }
      }
    }
  ];

  chartConfigs: { options: Highcharts.Options }[] = [];

  constructor() {
    this.generateCharts()
  }

  generateCharts() {
    this.chartConfigs = this.chartData.map(chart => {
      const options: Highcharts.Options = {
        chart: { type: chart.type, height: 300 },
        title: { text: chart.title },
        xAxis: chart.categories ? { categories: chart.categories } : chart.extra?.xAxis,
        yAxis: chart.yAxis ? { title: { text: chart.yAxis } } : undefined,
        series: chart.series.map((s: any) => ({ ...s, type: chart.type })),
        credits: { enabled: false },
        ...chart.extra
      };

      return { options };
    });
  }

}
