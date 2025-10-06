import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ThemePalette } from '@angular/material/core';
import { UserService } from 'src/app/core/services/user.service';
import { checkPermission } from "src/app/middleware/permission";
import { AddRoleModelComponent } from 'src/app/models/add-role-model/add-role-model.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-role-view-modal',
  templateUrl: './role-view-modal.component.html',
  styleUrls: ['./role-view-modal.component.scss']
})
export class RoleViewModalComponent implements OnInit{
  roleData;
  username
  firstletter
  userId: string;
  constentStyleData;
  getfiTypes =[];
  selectedImageURL;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  addRole:FormGroup;
  color: ThemePalette = 'accent';
  displayedColumns: string[] = ['Permissions','Create','Edit','Delete','View'];
  permissionTitle: string[] = ['product','settings','customization'];
  userAccess = [];
  isEdit:boolean = false;
  policyList;
  userRealm;
  userAccessCopy;

firstapi;
secondapi;
modifiedData ;
updatedPolicyList;
displayedCategories: Set<string> = new Set();
  constructor(
    private router: Router,
    private consentService: ConsentService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService,
    private fb: FormBuilder,
    private userService: UserService,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef
  ) {
    
  }
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : ''
    this.route.params.subscribe(
      (params) => {
        this.userId = params['id']
      });

      this.addRole = this.fb.group({
        name:'',
        description:'',
        permissions: this.fb.group({})
      })

      this.userService.getPolicy().subscribe((res) =>{
        this.firstapi=res['result'].data;
        this.policyList = res['result'].data;

        for (const policyCategory of this.policyList) {
          if (policyCategory && policyCategory.component) {
              for (const permission of policyCategory.component) {
                  this.addRole.get('permissions')['addControl'](permission?.name + 'Create', this.fb.control(false));
                  this.addRole.get('permissions')['addControl'](permission?.name + 'Edit', this.fb.control(false));
                  this.addRole.get('permissions')['addControl'](permission?.name + 'Delete', this.fb.control(false));
                  this.addRole.get('permissions')['addControl'](permission?.name + 'View', this.fb.control(false));
              }
          }
      }
      this.getRoleById();
      },
      (error) => {
        console.log("err")
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      })
  }

  toTitleCase(str) {
    return str.toLowerCase().split(' ').map(function(word) {
      return (word.charAt(0).toUpperCase() + word.slice(1));
    }).join(' ');
  }

  getRoleById() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    this.consentService.getRoleById(this.userId).subscribe((res: any) => {
      this.secondapi=res.result.data[0];
      this.roleData = res.result.data[0];
      this.modifyFirstApiData();

    if(this.roleData){
      this.addRole.patchValue({
        name: this?.roleData.role_name
      });
      
    }
  

     // bind permissions
     if(this.roleData.role_policies) {
  
      for (const policyCategory of this.roleData.role_policies) { 
        const data  = policyCategory.role_name?.split('-')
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
        
        console.log("this.addRole.get('permissions')['addControl'](component + permission, this.fb.control(true));",this.addRole.get('permissions')['controls'][permission]?.setValue(true))
        this.addRole.get('permissions')['controls'][permission]?.setValue(true);
      }
    }
    }, (error) => {
    
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
    
     }

  closeModel() {
      this.router.navigateByUrl('fiu/roles')
  }
  Edit() {
    this.isEdit = !this.isEdit;
    this.addRole.get('name').setValue(this.roleData?.name)
  }

  edit(){
    this.router.navigateByUrl('fiu/roles');
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const dialogRef = this.dialog.open(AddRoleModelComponent, {
      width: '700px',
      // maxHeight : '700px',
      height:'700px',
      data: {
        userRealm:this.userRealm,
        groupData:this.roleData
      }
    });
  }
  cancel() {
    this.isEdit = !this.isEdit;
  }

  update() {
    this.isEdit = !this.isEdit;
    const payload = {
      name : this.addRole.get('name').value,
      id: this.userId,
      description: this.roleData.description
    }
    this.consentService.putRoleById(payload,this.userId).subscribe((res) => {
      this.roleData = res;
      this.getRoleById();
    }, (error) => {
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });

  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }


  modifyFirstApiData() {
    
    const roleNames = this.roleData.role_policies.map(policy => policy.role_id);
    
     this.updatedPolicyList = this.policyList.map(item => {
      if (item.category_name && item.component && item.component.length > 0) {
          const updatedComponent = item.component.map(component => {
              if (component.policies && component.policies.length > 0) {
                  const filteredPolicies = component.policies.filter(policy => roleNames.includes(policy.role_id));
                  return { ...component, policies: filteredPolicies };
              }
              return component;
          });
          return { ...item, component: updatedComponent };
      }
      return item;
  });
  
  return this.updatedPolicyList;
}
hasPolicies(item): boolean {  
  return item.component.some(component => component.policies.length > 0);
}

categoryNameDisplayed(item): boolean {  
  if (this.displayedCategories.has(item.category_name)) {    
    return true; 
  } else {
    this.displayedCategories.add(item.category_name);
    return false; 
  }
}
ngAfterViewChecked() {
  this.cdr.detectChanges();
}
}


