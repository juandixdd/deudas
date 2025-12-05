import { CommonModule } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-ingresos-gastos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ingresos-gastos.component.html',
  styleUrls: ['./ingresos-gastos.component.scss'],
})
export class IngresosGastosComponent implements AfterViewInit {

  // DATOS DE EJEMPLO
  incomes = [
    { description: 'Salario mensual', amount: 3500000, date: '2025-02-01' },
    { description: 'Venta de papelería', amount: 450000, date: '2025-02-05' },
    { description: 'Ingresos extra – freelance', amount: 820000, date: '2025-02-10' }
  ];

  expenses = [
    { description: 'Arriendo', amount: 1200000, date: '2025-02-01' },
    { description: 'Servicios públicos', amount: 340000, date: '2025-02-04' },
    { description: 'Mercado', amount: 520000, date: '2025-02-09' },
    { description: 'Gasolina moto', amount: 120000, date: '2025-02-11' },
    { description: 'Cuota moto', amount: 430000, date: '2025-02-12' }
  ];

  lastMonthIncome = 4100000;
  lastMonthExpenses = 2950000;

  // GETTERS
  get totalIncome() { return this.incomes.reduce((s, i) => s + i.amount, 0); }
  get totalExpenses() { return this.expenses.reduce((s, e) => s + e.amount, 0); }
  get balance() { return this.totalIncome - this.totalExpenses; }

  get expensesPercent() {
    return ((this.totalExpenses / this.totalIncome) * 100).toFixed(1);
  }

  get highestExpense() {
    return this.expenses.reduce((a, b) => a.amount > b.amount ? a : b);
  }

  get highestIncome() {
    return this.incomes.reduce((a, b) => a.amount > b.amount ? a : b);
  }

  get totalTransactions() {
    return this.incomes.length + this.expenses.length;
  }

  get incomeVariation() {
    return this.calculateVariation(this.lastMonthIncome, this.totalIncome);
  }

  get expenseVariation() {
    return this.calculateVariation(this.lastMonthExpenses, this.totalExpenses);
  }

  calculateVariation(prev: number, curr: number) {
    if (prev === 0) return 100;
    return Number((((curr - prev) / prev) * 100).toFixed(1));
  }

  // GRÁFICOS
  ngAfterViewInit() {
    this.loadBarChartSmall();
    this.loadDonutChartSmall();
    this.loadSideBarChart();
    this.loadFundFlowChart();
  }

  loadBarChartSmall() {
    new Chart('barChartSmall', {
      type: 'bar',
      data: {
        labels: ['Ingresos', 'Gastos'],
        datasets: [{
          data: [this.totalIncome, this.totalExpenses],
          backgroundColor: ['#4CAF50', '#F44336'],
          borderRadius: 10
        }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }

  loadDonutChartSmall() {
    new Chart('donutChartSmall', {
      type: 'doughnut',
      data: {
        labels: this.expenses.map(e => e.description),
        datasets: [{ data: this.expenses.map(e => e.amount) }]
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
    });
  }

  loadSideBarChart() {
    new Chart('sideBarChart', {
      type: 'bar',
      data: {
        labels: ['Ingresos', 'Gastos'],
        datasets: [{
          data: [this.totalIncome, this.totalExpenses],
          backgroundColor: ['#10b981', '#ef4444'],
          borderRadius: 12
        }]
      },
      options: {
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true } }
      }
    });
  }

  loadFundFlowChart() {
    new Chart('fundFlowChart', {
      type: 'bar',
      data: {
        labels: ['Ingresos', 'Gastos'],
        datasets: [{
          data: [this.totalIncome, this.totalExpenses],
          backgroundColor: ['#3aa55d', '#d9534f'],
          borderRadius: 10
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
}
