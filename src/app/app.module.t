import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';  
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { StudentComponent } from './services/student.component'; 

@NgModule({
  declarations: [
    AppComponent,
    StudentComponentss
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,          
    CommonModule          
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
