# import { NgModule } from '@angular/core';
# import { BrowserModule } from '@angular/platform-browser';
# import { HttpClientModule } from '@angular/common/http';
# import { FormsModule } from '@angular/forms';  
# import { CommonModule } from '@angular/common';

# import { AppComponent } from './app.component';
# import { StudentComponent } from './services/student.component'; 
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
# @NgModule({
#   declarations: [
#     AppComponent,
#     StudentComponentss
#   ],
#   imports: [
#     BrowserModule,
#     HttpClientModule,
#     FormsModule,          
#     CommonModule          
#   ],
#   providers: [],
#   bootstrap: [AppComponent]
# })
# export class AppModule { }
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    FormsModule // <-- important!
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}