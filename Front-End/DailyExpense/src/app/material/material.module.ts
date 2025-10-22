import { NgModule } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatTableModule} from '@angular/material/table';
import {MatSortModule} from '@angular/material/sort';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
const material=[MatButtonModule,MatIconModule,MatDialogModule,MatTableModule,MatSnackBarModule,
  MatSortModule,MatPaginatorModule,MatFormFieldModule,MatInputModule]



@NgModule({
  declarations: [],
  imports: [material],
  exports:[material]
})
export class MaterialModule { }
