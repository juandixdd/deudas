import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/dashboard/dashboard.component')
                        .then(m => m.DashboardComponent)
            },

            // 💰 Ingresos y Gastos
            {
                path: 'finanzas',
                loadComponent: () =>
                    import('./features/ingresos-gastos/ingresos-gastos.component')
                        .then(m => m.IngresosGastosComponent)
            },

            {
                path: '**',
                redirectTo: ''
            }
        ]
    }
];
