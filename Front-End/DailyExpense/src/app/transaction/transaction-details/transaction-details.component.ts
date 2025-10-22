import { Component,ViewChild, OnInit } from '@angular/core';
import {TblExpenseDetails} from 'src/app/Model/TblExpenseDetails';
import {TblExpenseTransaction} from 'src/app/Model/TblExpenseTransaction';
import { FilldataService } from 'src/app/filldata.service';
import {MatTableDataSource} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatDialog} from '@angular/material/dialog';
import { EditDialogComponent } from 'src/app/Dialog/edit-dialog/edit-dialog.component';
import { MatDialogRef , MatDialogConfig} from "@angular/material/dialog";

@Component({
  selector: 'app-transaction-details',
  templateUrl: './transaction-details.component.html',
  styleUrls: ['./transaction-details.component.css']
})
export class TransactionDetailsComponent implements OnInit {
  ELEMENT_DATA:TblExpenseDetails[] = new Array<TblExpenseDetails>();
  Edit_Data:TblExpenseDetails[] = new Array<TblExpenseDetails>();
  displayedColumns: string[] = ['ExpenseDate', 'Header_Desc', 'SubHeader_Desc', 'amount'];
  dataSource = new MatTableDataSource<TblExpenseDetails>(this.ELEMENT_DATA)
  constructor(public _filldata:FilldataService,private snackbar:MatSnackBar,public dialog:MatDialog) { }
  
  @ViewChild(MatSort, {static: true}) sort: MatSort;
  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  
  
  ngOnInit(): void {
    this.getExpense();
    this.dataSource.sort=this.sort;
    this.dataSource.paginator=this.paginator;
  }

  public getExpense(){
    this._filldata.getExpenseDetails().subscribe(data => this.dataSource.data = data);
    
  }
  
  applyFilter(filterValue:string){
    this.dataSource.filter=filterValue.trim().toLowerCase();
  }

  onDelete(element){
    this._filldata.DeleteExpense(element.TranID).subscribe(data=>this.getExpense() );
    
  }
    
  openSnackBar(message,action){
    this.snackbar.open(message,action,{duration:2000});
  }

  public openDialog(TranID)
  {
    this._filldata.getExpenseDetailsByID(TranID).subscribe(data => this.Edit_Data = data)
    console.log(this.Edit_Data);
    
    /*const dialogConfig = new MatDialogConfig();
    dialogConfig.data = this.Edit_Data;
    this.dialog.open(EditDialogComponent,{data:this.Edit_Data});*/
  }
}
