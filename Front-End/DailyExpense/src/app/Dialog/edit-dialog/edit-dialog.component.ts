import { Component, Inject, OnInit } from '@angular/core';
import { TblExpSubHeaderMst } from 'src/app/Model/TblExpSubHeaderMst';
import {FormGroup, FormBuilder, FormControl, Validators} from '@angular/forms';
import * as $ from 'jquery';
import { FilldataService } from 'src/app/filldata.service';
import { TblExpHeaderMst } from 'src/app/Model/TblExpHeaderMst';
import { TblExpenseTransaction } from 'src/app/Model/TblExpenseTransaction';
import { expand } from 'rxjs/operators';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.css']
})
export class EditDialogComponent implements OnInit {
  Header :TblExpHeaderMst[] = new Array<TblExpHeaderMst>();
  SubHeader : TblExpSubHeaderMst[] = new Array<TblExpSubHeaderMst>();
  ExpTran : TblExpenseTransaction;
  transactionForm : FormGroup
  
  constructor(public _filldata:FilldataService,private  _fb : FormBuilder,private snackbar:MatSnackBar
    //@Inject(MAT_DIALOG_DATA) public data:any
    ) 
    { }
  

  ngOnInit(): void {
    //console.log(this.data);
      this._filldata.getHeaders().subscribe(data => this.Header = data);
      this.transactionForm = this._fb.group({
      ExpenseHeader: ['',Validators.required],
      ExpenseSubHeader:['',Validators.required],
      CurrentDate : ['',Validators.required],
      UserID : [1],
      Amount : ['',Validators.required]
    }); 
  }

  onSubmit(){
    //console.log(this.transactionForm);
    this._filldata.getHeaders().subscribe(data => this.Header = data);
    //console.log(this.data);
    //console.log(this.data[0][1]);
    //this.SaveforData;
  /*
    var form = new TblExpenseTransaction();
    form.HeaderID = this.transactionForm.get('ExpenseHeader').value;
    form.SubHeaderID = this.transactionForm.get('ExpenseSubHeader').value;
    form.ExpenseDate = this.transactionForm.get('CurrentDate').value;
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
      //this.Refreshform(); */
    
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
