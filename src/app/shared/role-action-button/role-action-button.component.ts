import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddRoleModelComponent } from 'src/app/models/add-role-model/add-role-model.component';

@Component({
  selector: 'app-role-action-button',
  templateUrl: './role-action-button.component.html',
  styleUrls: ['./role-action-button.component.scss']
})
export class RoleActionButtonComponent implements OnInit{
  params;
  toggle:boolean = false;
  rowData = [];
  data = []
  userRealm;

  constructor(private dialog: MatDialog) {
    
  }

  ngOnInit(): void {
    // console.log("actionbutton----")
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : ''
  }

  agInit(params): void {
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable

  }

  edit(element){
    const dialogRef = this.dialog.open(AddRoleModelComponent, {
      width: '700px',
      maxHeight : '500px',
      data: {
        userRealm:this.userRealm,
        groupData:element
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        this.params.context(this.params);
        // Perform actions or update data in the parent component as needed
      }
    });
  }

}
