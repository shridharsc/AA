import { UserService } from './../../core/services/user.service';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceDetectorService } from 'ngx-device-detector';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';

@Component({
  selector: 'app-select-role-modal',
  templateUrl: './select-role-modal.component.html',
  styleUrls: ['./select-role-modal.component.scss']
})
export class SelectRoleModalComponent implements OnInit {
  selectRole: FormGroup;
  role = new FormControl;
  rolesList = [];
  selectedUserDetails;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  constructor(private fb: FormBuilder,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data,
    private customKeycloakService: CustomKeycloakService,
    private userService: UserService,
    private deviceService: DeviceDetectorService) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.selectedUserDetails = this.data.userDetails;
    this.selectRole = this.fb.group({
      role: ''
    })
    this.customKeycloakService.getAllRealmGroups().subscribe((groups) => {
      if (groups) {
        this.rolesList = groups;
      }
    }, (error) => {
      console.error("Error while fetching all groups.", error);
    })
  }

  onSubmit(roles) {
    const selectedRoles = roles.value;
    // const userProfile = JSON.parse(localStorage.getItem('profile'));
    // const userId = userProfile.id;
    for (let i = 0; i < this.selectedUserDetails.length; i++) { 
      for (let index = 0; index < selectedRoles.length; index++) {
        this.userService.assignRole(this.selectedUserDetails[i].id, selectedRoles[index].id).subscribe(() => {
          this.snackbar.open("Assigned group successfully", 'Dismiss', {
            duration: 5000
          });
          this.dialogRef.close('closed');
        }, (error) => {
          console.log("Error:", error);
          // this.snackbar.open(error.message, 'Dismiss', {
          //   duration: 5000
          // });
        })
      }
    }
  }
}
