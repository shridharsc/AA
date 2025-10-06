import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-header-name',
  templateUrl: './user-header-name.component.html',
  styleUrls: ['./user-header-name.component.scss']
})
export class UserHeaderNameComponent implements OnInit {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params:any;
  toggle:boolean = false;
  rowData: [];
  ngOnInit(): void {
  }


  agInit(params): void {
    console.log("paramuserHeader",params)
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable
    // console.log("this.rowData----",this.rowData)

  }

  deleteUser() {
    this.params.context(this.params)
  }
}
