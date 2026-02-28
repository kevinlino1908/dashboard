import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { signal } from '@angular/core';
import { Chart, ChartConfiguration } from 'chart.js';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit {
  totalUsers = signal(1234); // valor de exemplo
  totalSales = signal(56789); // valor de exemplo

  // dados fictícios de crescimento mensal
  growthData = signal<number[]>([5, 10, 8, 12, 6, 15]);
  labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  @ViewChild('growthChart', { static: true }) growthChart!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit() {
    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [
          {
            label: 'Crescimento mensal (%)',
            data: this.growthData(),
            borderColor: 'rgba(75,192,192,1)',
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
      },
    };

    this.chart = new Chart(this.growthChart.nativeElement, config);
  }
}
