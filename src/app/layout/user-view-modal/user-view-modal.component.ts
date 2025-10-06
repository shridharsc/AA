import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
// import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { checkPermission } from "src/app/middleware/permission";

@Component({
  selector: 'app-user-view-modal',
  templateUrl: './user-view-modal.component.html',
  styleUrls: ['./user-view-modal.component.scss']
})
export class UserViewModalComponent implements OnInit {
  userData;
  username
  firstletter
  userId: string;
  constentStyleData;
  getfiTypes =[];
  selectedImageURL;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  userForm:FormGroup;
  isEdit:boolean = false;
  groups;
  constructor(
    private router: Router,
    private consentService: ConsentService,
    // private fipService: FipService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService,
    private fb: FormBuilder,
    private dialog : MatDialog
  ) {
    
  }
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        this.userId = params['id']
      });
    
      this.consentService.getUserById(this.userId).subscribe((res) => {

        console.log("Response:", res);
        this.userData = res;
        console.log("this.userData:", this.userData);
        this.username = this.userData.firstName ? this.userData.firstName : '-';
        this.firstletter = this.username.charAt(0).toUpperCase();
      }, (error) => {
       
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      });
      this.userForm = this.fb.group({
        firstName:[''],
        lastName:['']
      })
      
      this.consentService.getGroupByUserById(this.userId).subscribe((res)=>{
        console.log("res---->",res)
        this.groups = res; 
      }, (error) => {
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
  }

  closeModel() {
      this.router.navigateByUrl('fiu/users')
  }

  Edit() {
    this.isEdit = !this.isEdit;
    this.userForm.get('firstName').setValue(this.userData?.firstName);
    this.userForm.get('lastName').setValue(this.userData?.lastName)
  }

  cancel() {
    this.isEdit = !this.isEdit;
  }

  update() {
    this.isEdit = !this.isEdit;
    // const payload = {
    //   firstName :this.userForm.get('firstName').value,
    //   lastName: this.userForm.get('lastName').value
    // }
  }

  deleteUser(grupId,userId){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userId: userId,
        groupId: grupId,
        type:'deleteGroupFromUser',
        message:"Are you sure you want to remove the selected group?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if (result === 'closed') {
        this.ngOnInit();
      }
    });
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }

}
