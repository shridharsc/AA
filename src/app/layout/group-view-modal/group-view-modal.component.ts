import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeviceDetectorService } from 'ngx-device-detector';
import { UserService } from 'src/app/core/services/user.service';
import { DataSharingService } from 'src/app/service/data-sharing.service';

@Component({
  selector: 'app-group-view-modal',
  templateUrl: './group-view-modal.component.html',
  styleUrls: ['./group-view-modal.component.scss']
})
export class GroupViewModalComponent implements OnInit {
  selectedIndex = 0;
  groupId: string;
  constentStyleData;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isEditRoles: boolean = false;
  isEditGroup: boolean = false;
  isEditUser: boolean = false;
  groupName;
  groupData;
  mainGroupName;
  groupForm: FormGroup
  userRealm;
  breadCrumbArray = [];
  childGroupId;
  isLoggedin: boolean = false;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private deviceService: DeviceDetectorService,
    private userService : UserService,
    private fb:FormBuilder,
    private dataShareService : DataSharingService,
    private snackbar: MatSnackBar
  ){}

    ngOnInit(): void {
      this.isDesktopDevice = this.deviceService.isDesktop();
      this.isMobile = this.deviceService.isMobile();
      this.isTablet = this.deviceService.isTablet();
        this.isLoggedin = true;
      
          this.route.params.subscribe(
            (params) => {
              console.log("params.get('id')", params['id']);
              this.groupId = params['id']
            });
    
            this.groupForm = this.fb.group({
              groupName:['',Validators.required],
            })
    
            this.userService.getGroupDataById(this.groupId).subscribe((res) => {
              this.groupName = res.result.data.name;
              this.mainGroupName = res.result.data.name;
              this.groupData = res.result.data;
              this.groupForm.get('groupName').setValue(res.result.data.name)
            },(error)=>{
                this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
                  duration: 5000
                });
            })
     
    }

    closeModel() {
      this.router.navigate(['/fiu/groups']);
  }

  cancel(){
    this.isEditUser = false;
  }

  update(){
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '';
    const payload = {
      "name": this.groupForm.get('groupName').value ? this.groupForm.get('groupName').value : '',
      "realm" : this.userRealm,
      "groupId" : this.childGroupId ? this.childGroupId : this.groupId
    }
    this.userService.editGroup(payload).subscribe((res) => {
      if(res.statusCode === 200){
        this.isEditUser = false;
        this.userService.getGroupDataById(payload.groupId).subscribe((res) => {
          if(!this.childGroupId || this.childGroupId === this.groupId){
            this.mainGroupName = res.result.data.name;
          }
          this.groupName = res.result.data.name;
          this.groupData = res.result.data;
          this.groupForm.get('groupName').setValue(res.result.data.name)
          if (this.breadCrumbArray.length > 0) {
            this.breadCrumbArray[this.breadCrumbArray.length - 1].name = this.groupName;
        }
        })
        if(!this.childGroupId || this.childGroupId === this.groupId){
          this.dataShareService.emitClickEventForGroupName()
        }
      }
    })
  }

  edit(){
    if(this.selectedIndex == 2){
      this.isEditRoles = !this.isEditRoles;
    }
    else if(this.selectedIndex == 1){
      this.isEditGroup = !this.isEditGroup 
    }
    else if(this.selectedIndex == 0){
      this.isEditUser = !this.isEditUser 
    }
  }

  onTabSelectionChange() {
    if(this.selectedIndex == 2 && this.isEditRoles == true){
      this.isEditRoles = false;
    }
    else if(this.selectedIndex == 1 && this.isEditGroup == true){
      this.isEditGroup = false;
    }
    else if(this.selectedIndex == 0 && this.isEditUser == true){
      this.isEditUser = false;
    }

    if(this.selectedIndex == 2 || this.selectedIndex == 1){
      this.isEditUser = false;
    }
    if(this.selectedIndex == 0){
      this.passIdToOtherComponent(this.childGroupId);
    }
  }

  passIdToOtherComponent(id){
    console.log("id",id);
  }

  addToBreadcrumb(event){
    this.childGroupId = event.id;
    this.userService.getGroupDataById(event.id).subscribe((res) => {
      this.groupName = res.result.data.name;
      this.groupData = res.result.data;
      this.groupForm.get('groupName').setValue(res.result.data.name)
    })
    this.breadCrumbArray.push(
      {
        "id": event.id,
        "name": event.name,
        "path": event.path
      }
    )
  }
  
  groupNameClick(){
    this.breadCrumbArray = [];
    this.childGroupId = this.groupId;
    this.userService.getGroupDataById(this.groupId).subscribe((res) => {
      this.groupName = res.result.data.name;
      this.groupData = res.result.data;
      this.groupForm.get('groupName').setValue(res.result.data.name)
    })
  }
  destroyBreadcrumb(index,dataSelected){
    this.breadCrumbArray = this.breadCrumbArray.slice(0, index + 1);
    this.childGroupId = dataSelected.id;
    this.userService.getGroupDataById(dataSelected.id).subscribe((res) => {
      this.groupName = res.result.data.name;
      this.groupData = res.result.data;
      this.groupForm.get('groupName').setValue(res.result.data.name)
    })
  }
}
