import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/core/services/user.service';
import { DeviceDetectorService } from 'ngx-device-detector';

@Component({
  selector: 'app-add-group-modal',
  templateUrl: './add-group-modal.component.html',
  styleUrls: ['./add-group-modal.component.scss']
})
export class AddGroupModalComponent implements OnInit {
  addGroup:FormGroup;

  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  userRealm;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  constructor(private deviceService: DeviceDetectorService,private fb:FormBuilder,private dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar, 
    private userService: UserService
    ){
    
  }
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.addGroup = this.fb.group({
      name:''
    })
  }

  closeDialog(): void {
    this.dialogRef.close('closed');
  }

  onSubmit(){
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '';
    const payload = {
      "name": this.addGroup.get('name').value ? this.addGroup.get('name').value : '',
      "realm" : this.userRealm
    }
    this.userService.addGroup(payload).subscribe((res) => {
      console.log("res------------",res);
      this.closeDialog();
      this.snackbar.open("Group added successfully", 'Dismiss', {
        duration: 5000
      });
    },(error) => {
   
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }
}
