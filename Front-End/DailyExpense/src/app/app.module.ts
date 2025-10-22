import { BrowserModule } from '@angular/platform-browser';
import { Component, NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TransactionComponent } from './transaction/transaction.component';
import { ReactiveFormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { FormsModule } from '@angular/forms'
import {RouterModule,Routes} from '@angular/router'
import { FilldataService } from './filldata.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { MaterialModule } from './material/material.module';
import { TransactionDetailsComponent } from './transaction/transaction-details/transaction-details.component';
import { IndexComponent } from './index/index.component';
import { EditDialogComponent } from './Dialog/edit-dialog/edit-dialog.component';
import { DatePipe } from '@angular/common';
const appRoutes:Routes =[
  {path:'Home',component:IndexComponent },
  {path:'Transaction',component:TransactionComponent },
  {path:'Expense Details',component:TransactionDetailsComponent },
  {path:'',redirectTo:'/Home', pathMatch:'full' },
]

@NgModule({
  declarations: [
    AppComponent,
    TransactionComponent,
    TransactionDetailsComponent,
    IndexComponent,
    EditDialogComponent
  ],
  imports: [
    BrowserModule,HttpClientModule,ReactiveFormsModule,FormsModule,
    AppRoutingModule,BsDatepickerModule.forRoot(),
    BrowserAnimationsModule,RouterModule.forRoot(appRoutes),MaterialModule
  ],
  
  providers: [FilldataService,DatePipe],
  //entryComponents:[EditDialogComponent],
  bootstrap: [AppComponent]
})
export class AppModule { }
