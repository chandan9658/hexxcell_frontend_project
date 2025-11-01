import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HighchartsChartComponent } from 'highcharts-angular';

interface ChartFormValue {
  chartType: string;
  title: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  seriesName: string;
  seriesData: string;
}

@Component({
  selector: 'app-generate',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,HighchartsChartComponent],
  templateUrl: './generate.component.html',
  styleUrl: './generate.component.scss'
})

export class GenerateComponent {
  chartForm: FormGroup;
  chartOptions: Highcharts.Options | null = null;
  showChart = false;
  

  chartTypes = [
    { value: 'line', label: 'Line Chart' },
    { value: 'pie', label: 'Pie Chart' }
  ];

  constructor(private fb: FormBuilder) {
    this.chartForm = this.fb.group({
      chartType: ['line', Validators.required],
      title: ['', Validators.required],
      xAxisLabel: [''],
      yAxisLabel: [''],
      seriesName: ['Series 1', Validators.required],
      seriesData: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.chartForm.invalid) {
      this.chartForm.markAllAsTouched();
      return;
    }

const formValue = this.chartForm.value as ChartFormValue;
    const chartType = formValue.chartType;

    let parsedData: any[] = [];
    try {
      parsedData = this.parseSeriesData(formValue.seriesData, chartType);
    } catch (error) {
      alert('Invalid data format. Please check your input.');
      return;
    }

    if (chartType === 'line') {
      this.chartOptions = this.createLineChart(formValue, parsedData);
    } else if (chartType === 'pie') {
      this.chartOptions = this.createPieChart(formValue, parsedData);
    }

    this.showChart = true;
    this.chartForm.reset({
    chartType: 'line',
    title: '',
    xAxisLabel: '',
    yAxisLabel: '',
    seriesName: 'Series 1',
    seriesData: ''
  });
  }

private parseSeriesData(data: string, type: string): any[] {
    const trimmedData = data.trim();

    if (type === 'pie') {
      return trimmedData.split(',').map(pair => {
        const [name, value] = pair.split(':').map(s => s.trim());
        if (!name || isNaN(Number(value))) throw new Error();
        return { name, y: Number(value) };
      });
    }

    return trimmedData.split(',').map(val => {
      const num = Number(val.trim());
      if (isNaN(num)) throw new Error();
      return num;
    });
  }

  private createLineChart(formValue: ChartFormValue, data: number[]): Highcharts.Options {
    return {
      chart: {
        type: 'line',
        height: 400
      },
      title: {
        text: formValue.title
      },
      xAxis: {
        title: {
          text: formValue.xAxisLabel || undefined
        }
      },
      yAxis: {
        title: {
          text: formValue.yAxisLabel || undefined
        }
      },
      series: [{
        name: formValue.seriesName,
        type: 'line',
        data: data
      }],
      credits: {
        enabled: false
      }
    };
  }

  private createPieChart(formValue: ChartFormValue, data: any[]): Highcharts.Options {
    return {
      chart: {
        type: 'pie',
        height: 400
      },
      title: {
        text: formValue.title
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
        name: formValue.seriesName,
        type: 'pie',
        data: data
      }],
      credits: {
        enabled: false
      }
    };
  }



  get chartType() {
    return this.chartForm.get('chartType');
  }

  get title() {
    return this.chartForm.get('title');
  }

  get seriesName() {
    return this.chartForm.get('seriesName');
  }

  get seriesData() {
    return this.chartForm.get('seriesData');
  }
}