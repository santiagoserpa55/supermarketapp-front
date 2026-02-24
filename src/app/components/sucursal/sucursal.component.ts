import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-sucursal',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './sucursal.component.html',
  styleUrls: ['./sucursal.component.css']
})
export class SucursalComponent {
  selectedId = 0;

  constructor(
    
    private route: ActivatedRoute
  ) {}



}
