import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from './shared/materials/module.materials';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { ProdDashboardComponent } from './shared/components/prod-dashboard/prod-dashboard.component';
import { ProdCardsComponent } from './shared/components/prod-cards/prod-cards.component';

@NgModule({
  declarations: [
    AppComponent,
    GetConfirmComponent,
    ProdDashboardComponent,
    ProdCardsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
