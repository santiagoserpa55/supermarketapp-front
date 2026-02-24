import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SucursalComponent } from './components/sucursal/sucursal.component';



export const routes: Routes = [
    /*     {
            path: '',
            redirectTo: 'home',
            pathMatch: 'full'
        },
        {
            path: 'home', component: HomeComponent
        },
        {
            path: 'sucursal', loadComponent: () => import('./components/sucursal/sucursal.component').then(m => m.SucursalComponent)
        },
        {
            path: 'products', loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent)
        } */
    {
        path: '',
        loadComponent: () =>
            import('./layout/main-layout/main-layout.component')
                .then(m => m.MainLayoutComponent),
        children: [
            {
                path: 'home',
                loadComponent: () =>
                    import('./components/home/home.component')
                        .then(m => m.HomeComponent)
            },
            {
                path: 'products',
                loadComponent: () =>
                    import('./components/products/products.component')
                        .then(m => m.ProductsComponent)
            },
            {
                path: 'sucursal',
                loadComponent: () =>
                    import('./components/sucursal/sucursal.component')
                        .then(m => m.SucursalComponent)
            }
        ]
    }
];

export class AppRoutingModule { }

