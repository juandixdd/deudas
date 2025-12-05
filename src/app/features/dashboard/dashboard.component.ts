import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import ApexCharts from 'apexcharts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  // ========= DATOS EN TS =========

  quickStats = [
    { title: "Saldo Actual", value: "$3,540,000" },
    { title: "Ingresos del Mes", value: "$1,450,000" },
    { title: "Gastos del Mes", value: "$890,000" },
    { title: "Ahorros", value: "$620,000" },
    { title: "Deudas Activas", value: "4" },
    { title: "Pagos Pendientes", value: "2" },
    { title: "Inversiones", value: "$3,200,000" },
  ];

  transactions = [
    { name: "Supermercado", amount: -72000 },
    { name: "Pago freelance", amount: 250000 },
    { name: "Netflix", amount: -21000 },
    { name: "Gasolina", amount: -48000 },
    { name: "Giro recibido", amount: 150000 },
    { name: "Almuerzo", amount: -18000 },
  ];

  debts = [
    { name: "Crédito moto", total: 2500000, progress: 70 },
    { name: "Tarjeta de crédito", total: 1450000, progress: 40 },
    { name: "Préstamo familiar", total: 800000, progress: 20 },
  ];


  ngOnInit(): void {
    this.loadIngresosGastosChart();
    this.loadDonutChart();
    this.loadBarChart();
    this.loadRadialChart();
    this.loadLineChart();
  }

  // ========= CHARTS ==========

  loadIngresosGastosChart() {
    new ApexCharts(document.querySelector("#ingresosGastosChart"), {
      chart: { type: "area", height: 320, toolbar: { show: false } },
      colors: ["#0F3D2E", "#F08080"],
      series: [
        { name: "Ingresos", data: [1200, 1350, 1400, 1500, 1600, 1580] },
        { name: "Gastos", data: [800, 900, 950, 980, 1020, 1100] }
      ],
      xaxis: { categories: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"] },
      fill: { type: "gradient", gradient: { opacityFrom: 0.7, opacityTo: 0.2 } }
    }).render();
  }

  loadDonutChart() {
    new ApexCharts(document.querySelector("#donutChart"), {
      chart: { type: "donut", height: 300 },
      labels: ["Comida", "Servicios", "Suscripciones", "Transporte"],
      series: [350, 200, 150, 180],
      colors: ["#0F3D2E", "#A6D1C9", "#F7C5CC", "#FFE4C4"]
    }).render();
  }

  loadBarChart() {
    new ApexCharts(document.querySelector("#barChart"), {
      chart: { type: "bar", height: 300 },
      series: [{
        name: "Actividad",
        data: [40, 55, 70, 65, 90, 110]
      }],
      colors: ["#0F3D2E"],
      xaxis: { categories: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"] }
    }).render();
  }

  loadRadialChart() {
    new ApexCharts(document.querySelector("#radialChart"), {
      chart: { type: "radialBar", height: 300 },
      series: [70],
      labels: ["Meta Ahorro"],
      colors: ["#0F3D2E"]
    }).render();
  }

  loadLineChart() {
    new ApexCharts(document.querySelector("#lineChart"), {
      chart: { type: "line", height: 300 },
      series: [{
        name: "Deuda",
        data: [900, 850, 820, 780, 750, 720]
      }],
      colors: ["#F08080"],
      xaxis: { categories: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"] }
    }).render();
  }

}
