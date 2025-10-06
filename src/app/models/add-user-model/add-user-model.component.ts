import { UserService } from './../../core/services/user.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-add-user-model',
  templateUrl: './add-user-model.component.html',
  styleUrls: ['./add-user-model.component.scss']
})
export class AddUserModelComponent implements OnInit {
  addUser: FormGroup;
  chooseGroup= [];
  roles = [
    {
      name: "Platform Admin",
      value: "admin",
      description: "Can invite users, create and edit products, fetch and view reports"
    },
    {
      name: "Platform User",
      value: "user",
      description: "Can view products, and view reports"
    }
  ]
  angularClientId: string;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  constructor(private fb: FormBuilder,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private dialogRef: MatDialogRef<any>,
    private userService: UserService,
    private deviceService: DeviceDetectorService,
    ) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.addUser = this.fb.group({
      email: '',
      firstName: '',
      lastName:'',
      chooseGroup: '',
      role: ''
    })

    this.angularClientId = localStorage.getItem('angularClientId');
    // this.getClientRoles();
    this.getAllGroup();
  }

  getAllGroup() {
    this.userService.getAllGroups().subscribe((res)=>{
      this.chooseGroup = res?.result?.data;
    },
    (err)=>{
      console.log("err",err)
    }
    )
  }

  // getClientRoles() {
  //   const realm = this.customKeycloakService.getRealmFromDomain();
  //   this.userService.getClientRoles(realm, this.angularClientId).subscribe((res) => {
  //     this.roles = res.result.data;
  //   })
  // } //UNUSED CODE

  onSubmit() {
    const payload = {
      "email": this.addUser.get('email').value ? this.addUser.get('email').value : '',
      "enabled": true,
      "username": this.addUser.get('email').value ? this.addUser.get('email').value : '',
      "realm": localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '',
      "firstName": this.addUser.get('firstName').value ? this.addUser.get('firstName').value : '',
      "lastName": this.addUser.get('lastName').value ? this.addUser.get('lastName').value : '',
      'emailVerified': '',
      'attributes': {},
      'groups':this.addUser.get('chooseGroup').value ? this.addUser.get('chooseGroup').value : ''
    }
    this.consentService.addUser(payload).subscribe((res) => {
      if (res) {
        this.closeDialog()
        this.snackbar.open(`User added successfully`, 'Dismiss', {
          duration: 5000
        });
      }
    }, (error) => {
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })

  }

  closeDialog(): void {
    this.dialogRef.close('closed');
  }

}
