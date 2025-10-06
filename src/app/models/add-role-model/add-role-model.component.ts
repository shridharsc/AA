import { UserService } from './../../core/services/user.service';
import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConsentService } from 'src/app/service/consent.service';
import { ThemePalette } from '@angular/material/core';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-role-model',
  templateUrl: './add-role-model.component.html',
  styleUrls: ['./add-role-model.component.scss']
})
export class AddRoleModelComponent implements OnInit {
  
  addRole: FormGroup;
  userRealm;
  displayedColumns: string[] = ['Create', 'Edit', 'Delete', 'View'];

  displayedColumnsConsent: string[] = ['Create', 'Edit', 'Delete', 'View'];
  permissionTitle: string[] = ['product', 'settings', 'customization']
  userAccess = [];
  userAccessCopy = []; // Separate copy for form values
  color: ThemePalette = 'accent';
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  policyList = [];
  productList;
  dataSource;
  productPolicyList;
  consentManagment;
  roleData;
  userId:string;
  columnNames =["Create","Edit","Delete","View"]
  groupData
  

  constructor(private fb: FormBuilder,
    private snackbar: MatSnackBar,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data,
    private userService: UserService,
    private deviceService: DeviceDetectorService,
    private consentService: ConsentService,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.userAccessCopy = [];
    this.addRole = this.fb.group({
      name: '',
      description: '',
      permissions: this.fb.group({})
    })
    if(this.data.groupData){
      this.addRole.get('name').disable();

    }
    this.userService.getPolicy().subscribe((res) => {
      console.log("res", res)
      this.policyList = res['result'].data;
      console.log("this.policyList", this.policyList)
      this.consentManagment = this.policyList[1];
      console.log("this.consentManagment", this.consentManagment)

      for (const policyCategory of this.policyList) {
        if (policyCategory && policyCategory.component) {
          for (const permission of policyCategory.component) {
            console.log("permission", permission);
            this.addRole.get('permissions')['addControl'](permission?.name + 'Create', this.fb.control(false));
            this.addRole.get('permissions')['addControl'](permission?.name + 'Edit', this.fb.control(false));
            this.addRole.get('permissions')['addControl'](permission?.name + 'Delete', this.fb.control(false));
            this.addRole.get('permissions')['addControl'](permission?.name + 'View', this.fb.control(false));
          }
        }
      }

      console.log("datasource", this.dataSource)
      if(this.data.groupData) {
        this.userId = this.data.groupData.role_id;
        this.getRoleById();
      }
    },
      (err) => {
        console.log("err",err)
      })
    // }

    console.log(" this.addRole", this.addRole)
   

      console.log("this.data.groupData --->",this.data.groupData)
    
  }

  onSubmit() {
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : ''
   
    console.log("this.userAccess", this.userAccess)
    console.log("this.addrole", this.addRole)
   
    if(!this.data.groupData) {
      
      this.userAccess = [...this.userAccessCopy];
      const payloads = {
        "role_name": this.addRole.get('name').value ? this.addRole.get('name').value : '',
        "role_description": this.addRole.get('description').value ? this.addRole.get('description').value : '',
        "role_policies": this.userAccess
      }
    this.userService.postAddRoleWithPermission(payloads).subscribe((res)=>{
      console.log("res", res)
      if(res) {
       
        this.closeDialog();
      }
    },(error)=>{
      console.log("error", error)
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }else {
   
    this.userAccess = [...this.userAccessCopy]
    const payloads = {
      "role_name": this.addRole.get('name').value ? this.addRole.get('name').value : '',
      "role_description": this.addRole.get('description').value ? this.addRole.get('description').value : '',
      "role_policies": this.userAccess,
      "role_id":this.userId
    }
    console.log("payload--->",payloads)
    this.userService.updateRoleWithPermission(payloads).subscribe((res)=>{
      console.log("res", res)
      if(res) {
        this.closeDialog();
      }
    },(error)=>{
      console.log("error", error)
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
    this.consentService.isModalclose.subscribe((value: boolean) => {
      console.log('in view:', value);
    });
    this.consentService.isModalclose.next(true);
  }
   
  }

  closeDialog(): void {
    this.dialogRef.close('closed');
  }
  
  toggleChange(event, row, permission, id:string, permissionName:string) {
    console.log("this.policyList", this.policyList)
    console.log("row,permission", row, permission)
    console.log("this.addrole", this.addRole)
    if (event.checked) {
     
      const role = {
        "role_id": id,
        "role_name": permissionName
      }
      this.userAccessCopy.push(role);
    } else {

      this.userAccessCopy = this.userAccessCopy.filter(item => item.role_id !== id);
      
    }
    console.log("this.userAccessCopy", this.userAccessCopy)
   
  }

  getRoleById() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.consentService.getRoleById(this.userId).subscribe((res: any) => {

      console.log("Response:", res);
      this.roleData = res.result.data[0];
     
      // eslint-disable-next-line no-unsafe-optional-chaining
      this.userAccessCopy = [...this?.roleData.role_policies]
    if(this.roleData){
      this.addRole.patchValue({
        name: this?.roleData.role_name,
        description: this?.roleData.role_description,
      });
      
    }
  
     // bind permissions
     if(this.roleData.role_policies) {
      console.log("this.response roleData--->",this.roleData.role_policies)
    
      for (const policyCategory of this.roleData.role_policies) { 
        const data  = policyCategory.role_name?.split('-')
        console.log("data roleData --->",data)
        let component = '';
        if(data[1] !== "fiRequest") {
          component = this.toTitleCase(data[1]);
        }else {
          component = "FI Request";
        }
        if(data[0] == 'update') {
          data[0] = 'edit'
        }
        if(data[0] == 'read') {
          data[0] = 'view'
        }
        const permission = component+this.toTitleCase(data[0]);
        console.log("component roleData --->",component)
        console.log("permission  roleData --->",permission)
      
        console.log("<--- roleData this.addRole.get('permissions')['addControl'](component + permission, this.fb.control(true));",this.addRole.get('permissions')['controls'][permission]?.setValue(true))
        this.addRole.get('permissions')['controls'][permission]?.setValue(true);
        console.log("<--- roleData addRole --->",this.addRole);
        
      }
    }
      console.log("this.roleData --->:", this.roleData);
    }, (error) => {
      
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
    
     }
     toTitleCase(str) {
      return str.toLowerCase().split(' ').map(function(word) {
        return (word.charAt(0).toUpperCase() + word.slice(1));
      }).join(' ');
    }
}
