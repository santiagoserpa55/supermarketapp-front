import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SucursalComponent } from './components/sucursal/sucursal.component';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';



@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    HomeComponent,
    SucursalComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
