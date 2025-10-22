import { Component, OnInit } from '@angular/core';
import { TblExpSubHeaderMst } from 'src/app/Model/TblExpSubHeaderMst';
import {FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';
import * as $ from 'jquery';
import { FilldataService } from 'src/app/filldata.service';
import { TblExpHeaderMst } from 'src/app/Model/TblExpHeaderMst';
import { TblExpenseTransaction } from '../Model/TblExpenseTransaction';
import { expand } from 'rxjs/operators';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import {MatSnackBar} from '@angular/material/snack-bar'
import { DatePipe } from '@angular/common';


@Component({
  
  templateUrl: './transaction.component.html',
  styleUrls: ['./transaction.component.css']
})
  export class TransactionComponent implements OnInit {
  Header :TblExpHeaderMst[] = new Array<TblExpHeaderMst>();
  SubHeader : TblExpSubHeaderMst[] = new Array<TblExpSubHeaderMst>();
  ExpTran : TblExpenseTransaction;
  transactionForm : FormGroup
  ExpDate:any;
  constructor(public _filldata:FilldataService,private  _fb : FormBuilder,private snackbar:MatSnackBar, private datePipe: DatePipe) { }
  
  ngOnInit() {  
      
    this._filldata.getHeaders().subscribe(data => this.Header = data);
    
    this.transactionForm = this._fb.group({
      ExpenseHeader: ['',Validators.required],
      ExpenseSubHeader:['',Validators.required],
      Description:['',Validators.required],
      CurrentDate : ['',Validators.required],
      UserID : [1],
      Amount : ['',Validators.required]
    });
  }
  openSnackBar(message,action){
    this.snackbar.open(message,action,{duration:2000});
  }
  Refreshform(){
    this.transactionForm.reset();
  }
  SaveforData(){
    var form = new TblExpenseTransaction();
    form.HeaderID = this.transactionForm.get('ExpenseHeader').value;
    form.SubHeaderID = this.transactionForm.get('ExpenseSubHeader').value;
    form.Description = this.transactionForm.get('Description').value;
    this.ExpDate = this.datePipe.transform(this.transactionForm.get('CurrentDate').value, 'MM/dd/yyyy');
    form.ExpenseDate = this.ExpDate;
    form.UserID = 1;
    form.Amount = this.transactionForm.get('Amount').value;
    this._filldata.postTransaction(form).subscribe(
    (data) => 
    {
      this.ExpTran = data
    }
    ,
    (error) => console.log(error)
    );  
    
  }
  
  onSubmit(){
    //console.log(this.transactionForm);
    //this.SaveforData;
  
    var form = new TblExpenseTransaction();
    form.HeaderID = this.transactionForm.get('ExpenseHeader').value;
    form.SubHeaderID = this.transactionForm.get('ExpenseSubHeader').value;
    form.Description = this.transactionForm.get('Description').value;
    form.ExpenseDate = this.transactionForm.get('CurrentDate').value;
    form.UserID = 1;
    form.Amount = this.transactionForm.get('Amount').value;
    console.log(this.transactionForm);
    this._filldata.postTransaction(form).subscribe(
    (data) => 
    {
      this.ExpTran = data
    }
    ,
    (error) => console.log(error)
    ); 
      //this.Refreshform();
    
  }

  onChangeHeader(ID:number){
    if(ID){
    this._filldata.getSubHeaders(ID).subscribe(data => this.SubHeader = data);
  }

  else {
    this.SubHeader = null;
  }
}


}
