import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DeviceDetectorService } from 'ngx-device-detector';
import { UserService } from 'src/app/core/services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
@Component({
  selector: 'app-child-group',
  templateUrl: './child-group.component.html',
  styleUrls: ['./child-group.component.scss']
})
export class ChildGroupComponent implements OnInit {
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  @Output() childGroupName = new EventEmitter<any>();
  userRealm;
  childGroup:FormGroup;
  @Input() groupData;
  @Input() isEditGroup;
  constructor(private deviceService: DeviceDetectorService,
    private snackbar: MatSnackBar, 
    private dialog: MatDialog,
    private userService: UserService,
    private fb:FormBuilder
    ){
  }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.childGroup = this.fb.group({
      name:''
    })
  }

  createChildGroup(){
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '';
    const payload = {
      "name": this.childGroup.get('name').value ? this.childGroup.get('name').value : '',
      "realm" : this.userRealm,
      "groupId" : this.groupData.id
    }
    console.log("payload",payload);
    this.userService.createChildGroup(payload).subscribe((res)=> {
      console.log("res===",res);
      if(res?.result?.data){
        this.userService.getGroupDataById(this.groupData.id).subscribe((res) => {
          console.log("data by id",res);
          this.groupData = res.result.data;
          console.log("subGroup",this.groupData);
        })
        this.ngOnInit();
        this.snackbar.open("Child Group added successfully", 'Dismiss', {
          duration: 5000
        });
      }
    },(error) => {
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }

  deleteGroup(data){
    console.log("selected data--",data);
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: [data],
        type:'group',
        message:`Are you sure you want to delete this group '${data.name}' ?`
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if (result === 'closed') {
        this.userService.getGroupDataById(this.groupData.id).subscribe((res) => {
          this.groupData = res.result.data;
          console.log("subGroup",this.groupData);
        },(error)=>{
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
    });
  }

  groupName(data){
    console.log("data",data);
    this.childGroupName.emit(data);
  }
}
