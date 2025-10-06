import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-product-action-button',
  templateUrl: './product-action-button.component.html',
  styleUrls: ['./product-action-button.component.scss']
})
export class ProductActionButtonComponent implements OnInit{
  params;
  toggle:boolean = false;
  rowData;
  data = []
  constructor(private router: Router,  private dialog: MatDialog) {
    
  }
  ngOnInit(): void {
    // console.log("actionbutton----")
  }

  agInit(params): void {
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable

  }

  editProduct(id) {
    this.router.navigate(["/fiu/product/addProduct"], { queryParams: { product_id: id } });
  }
  deleteProduct(data){
    console.log("data",data);
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: data,
        type:'user',
        message:"Are you sure you want to permanently delete the selected product?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if (result === 'delete') {
        this.ngOnInit();
        this.params.context(this.params);
      }
    });
  }
}
