import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="sidebar">
      <a routerLink="/home">Home</a>
      <a routerLink="/products">Productos</a>
      <a routerLink="/sucursal">Sucursal</a>
    </div>
  `
})
export class SidebarComponent {}