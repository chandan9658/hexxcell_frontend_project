import { Component } from '@angular/core';
import { HighchartsChartComponent } from 'highcharts-angular';
import * as Highcharts from 'highcharts';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [HighchartsChartComponent,NgFor],
  templateUrl: './charts.component.html',
  styleUrl: './charts.component.scss'
})
export class ChartsComponent {

  lineChartOptions: Highcharts.Options = {
    chart: {
      type: 'line',
      height: 300
    },
    title: {
      text: 'Monthly Revenue Trends'
    },
    xAxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    },
    yAxis: {
      title: {
        text: 'Revenue ($)'
      }
    },
    series: [{
      name: 'Product A',
      type: 'line',
      data: [29000, 31000, 28000, 34000, 32000, 38000]
    }, {
      name: 'Product B',
      type: 'line',
      data: [19000, 23000, 25000, 27000, 26000, 29000]
    }],
    credits: {
      enabled: false
    }
  };

  pieChartOptions: Highcharts.Options = {
    chart: {
      type: 'pie',
      height: 300
    },
    title: {
      text: 'Market Share by Region'
    },
    plotOptions: {
      pie: {
        dataLabels: {
          enabled: true,
          format: '{point.name}: {point.percentage:.1f}%'
        }
      }
    },
    series: [{
      name: 'Share',
      type: 'pie',
      data: [
        { name: 'North America', y: 35 },
        { name: 'Europe', y: 28 },
        { name: 'Asia', y: 22 },
        { name: 'South America', y: 10 },
        { name: 'Africa', y: 5 }
      ]
    }],
    credits: {
      enabled: false
    }
  };

  barChartOptions: Highcharts.Options = {
    chart: {
      type: 'bar',
      height: 300
    },
    title: {
      text: 'Team Performance'
    },
    xAxis: {
      categories: ['Team Alpha', 'Team Beta', 'Team Gamma', 'Team Delta']
    },
    yAxis: {
      title: {
        text: 'Tasks Completed'
      }
    },
    series: [{
      name: 'Q1',
      type: 'bar',
      data: [45, 52, 38, 47]
    }, {
      name: 'Q2',
      type: 'bar',
      data: [48, 55, 42, 51]
    }],
    credits: {
      enabled: false
    }
  };

  scatterChartOptions: Highcharts.Options = {
    chart: {
      type: 'scatter',
      height: 300
    },
    title: {
      text: 'Customer Engagement Analysis'
    },
    xAxis: {
      title: {
        text: 'Time Spent (minutes)'
      }
    },
    yAxis: {
      title: {
        text: 'Conversion Rate (%)'
      }
    },
    series: [{
      name: 'Web Users',
      type: 'scatter',
      data: [
        [10, 2.5], [15, 3.2], [20, 4.1], [25, 5.8], [30, 6.5],
        [35, 7.2], [40, 8.9], [45, 9.1], [50, 10.2], [55, 11.5]
      ]
    }, {
      name: 'Mobile Users',
      type: 'scatter',
      data: [
        [8, 1.8], [12, 2.5], [18, 3.5], [22, 4.2], [28, 5.1],
        [32, 6.8], [38, 7.5], [42, 8.2], [48, 9.5], [52, 10.8]
      ]
    }],
    credits: {
      enabled: false
    }
  };

  columnChartOptions: Highcharts.Options = {
    chart: {
      type: 'column',
      height: 300
    },
    title: {
      text: 'Quarterly Sales by Category'
    },
    xAxis: {
      categories: ['Electronics', 'Clothing', 'Food', 'Books', 'Toys']
    },
    yAxis: {
      title: {
        text: 'Sales (units)'
      }
    },
    series: [{
      name: 'Q1 2024',
      type: 'column',
      data: [850, 620, 480, 320, 290]
    }, {
      name: 'Q2 2024',
      type: 'column',
      data: [920, 680, 510, 350, 310]
    }],
    credits: {
      enabled: false
    }
  };

  areaChartOptions: Highcharts.Options = {
    chart: {
      type: 'area',
      height: 300
    },
    title: {
      text: 'Website Traffic Over Time'
    },
    xAxis: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    yAxis: {
      title: {
        text: 'Visitors'
      }
    },
    plotOptions: {
      area: {
        stacking: 'normal'
      }
    },
    series: [{
      name: 'Organic',
      type: 'area',
      data: [1200, 1400, 1300, 1600, 1800, 2200, 1900]
    }, {
      name: 'Referral',
      type: 'area',
      data: [600, 700, 650, 800, 900, 1100, 950]
    }, {
      name: 'Direct',
      type: 'area',
      data: [400, 450, 420, 500, 550, 650, 600]
    }],
    credits: {
      enabled: false
    }
  };
  chartConfigs = [
  { options: this.lineChartOptions },
  { options: this.pieChartOptions },
  { options: this.barChartOptions },
  { options: this.scatterChartOptions },
  { options: this.columnChartOptions },
  { options: this.areaChartOptions }
];

}
