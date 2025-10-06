import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/core/services/user.service';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { SelectRoleModalComponent } from 'src/app/models/select-role-modal/select-role-modal.component';

@Component({
  selector: 'app-user-action-button',
  templateUrl: './user-action-button.component.html',
  styleUrls: ['./user-action-button.component.scss']
})
export class UserActionButtonComponent implements OnInit{
  params;
  toggle:boolean = false;
  rowData;
  data;
  constructor(private dialog: MatDialog,
    private snackbar: MatSnackBar,
    private userService: UserService,) {
    
  }
  ngOnInit(): void {
    // console.log("actionbutton----")
  }

  agInit(params): void {
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable

  }

  addRole(user) {

    const dialogRef = this.dialog.open(SelectRoleModalComponent, {
      width: '700px',
      data: {
        userDetails: user
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'closed') {
        this.ngOnInit();
        this.params.context(this.params);
      }
    });
  }

  deactivateUser(user) {
    console.log("userDetails:", user);
    const selectedUser = user;
    selectedUser['enabled'] = false;
    this.userService.activate_deactivateUser(user.id, selectedUser).subscribe(() => {
      this.params.context(this.params);
      this.snackbar.open(`Deactivated ${selectedUser.email}`, 'Dismiss', {
        duration: 5000
      });
    }, (error) => {
      console.log("Error:", error);
      // this.snackbar.open(error.message, 'Dismiss', {
      //   duration: 5000
      // });
    })
  }

  activateUser(user) {
    console.log("userDetails:", user);
    const selectedUser = user;
    selectedUser['enabled'] = true;
    this.userService.activate_deactivateUser(user.id, selectedUser).subscribe(() => {
      this.params.context(this.params);
      this.snackbar.open(`Activated ${selectedUser.email}`, 'Dismiss', {
        duration: 5000
      });
    }, (error) => {
      console.log("Error:", error);
      // this.snackbar.open(error.message, 'Dismiss', {
      //   duration: 5000
      // });
    })
  }

  deleteUser(user){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: user,
        message:"Are you sure you want to permanently delete the selected user?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      this.params.context(this.params);
      if (result === 'closed') {
        this.ngOnInit();
      }
    });
  }
}
