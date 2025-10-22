import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { Observable } from 'rxjs';
import { TblExpHeaderMst } from '../app/Model/TblExpHeaderMst';
import { map } from 'rxjs/operators';
import { TblExpSubHeaderMst } from '../app/Model/TblExpSubHeaderMst';
import {TblExpenseTransaction} from './Model/TblExpenseTransaction';
import {TblExpenseDetails} from './Model/TblExpenseDetails'
import { throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class FilldataService {
  ExpenseForm : TblExpenseTransaction;
  ExpDetails:TblExpenseDetails[];
  apiURL = "http://localhost:56896/api/ExpHeader/GetHeaderList";
  BaseURL = "http://localhost:56896/api/ExpHeader/GetSubHeaderList/?ID=";
  InsertURL="http://localhost:56896/api/ExpHeader/PostExpenseTran";
  ExpenseURL ="http://localhost:56896/api/ExpHeader/GetExpense";
  DeleteURL = "http://localhost:56896/api/ExpHeader/DeleteExpense/?ID=";
  GetExpenseByIDURL = "http://localhost:56896/api/ExpHeader/GetExpenseByTranID/?TranID=";
  EditURL="http://localhost:56896/api/ExpHeader/PutExpenseTran";
  constructor(private _http:HttpClient) { }
  getHeaders():Observable<TblExpHeaderMst[]> {
    return this._http.get<TblExpHeaderMst[]>(this.apiURL).pipe(map((result:TblExpHeaderMst[]) => result));         
  }

  getExpenseDetails():Observable<TblExpenseDetails[]>{
    return this._http.get<TblExpenseDetails[]>(this.ExpenseURL).pipe(map((result:TblExpenseDetails[])=>result));
  }

  getExpenseDetailsByID(TranID:number):Observable<TblExpenseDetails[]>{
  return this._http.get<TblExpenseDetails[]>(`${this.GetExpenseByIDURL}${TranID}`).pipe(map((result :TblExpenseDetails[])=>result));
    //return this._http.get<TblExpenseDetails[]>(`http://localhost:56896/api/ExpHeader/GetExpenseByTranID`).filter(h=>h.tranid === TranID)
  }
  getSubHeaders(ID:number):Observable<TblExpSubHeaderMst[]>{
      return this._http.get<TblExpSubHeaderMst[]>(`${this.BaseURL}${ID}`).pipe(map((result :TblExpSubHeaderMst[])=> result));
  }
  DeleteExpense(ID:number):Observable<TblExpenseDetails[]>{
    return this._http.delete<TblExpenseDetails[]>(`${this.DeleteURL}${ID}`).pipe(map((result:TblExpenseDetails[])=> result));
  }
  postTransaction(exptran:TblExpenseTransaction):Observable<any>{
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
     //return this._http.post(this.InsertURL,exptran).pipe(map((result:TblExpenseTransaction[])=>result));
     return this._http.post(this.InsertURL,JSON.stringify(exptran),httpOptions);
  }

  EditExpense(exptran:TblExpenseDetails):Observable<any>{
    const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) };
     //return this._http.post(this.InsertURL,exptran).pipe(map((result:TblExpenseTransaction[])=>result));
     return this._http.put(this.EditURL,JSON.stringify(exptran),httpOptions);
  }
  private getError(error :Response):Observable<any>{
    console.log(error);
    return throwError(error.json()|| 'Server Issue');   
          
  }
}
