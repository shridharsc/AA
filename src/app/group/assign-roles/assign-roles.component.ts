import {  
  Component,
  OnInit,
  ViewChild, Input} from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ReplaySubject, Subject } from 'rxjs';
import { DeviceDetectorService } from 'ngx-device-detector';
import { UserService } from 'src/app/core/services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { realmRoles } from 'src/app/core/common/common.interface';
import { take, takeUntil } from 'rxjs/operators';
import { MatSelect as MatSelect, MatSelectChange } from '@angular/material/select';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-assign-roles',
  templateUrl: './assign-roles.component.html',
  styleUrls: ['./assign-roles.component.scss']
})
export class AssignRolesComponent implements OnInit {
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  @Input() groupData;
  @Input() isEditRole;
  finalRolesToAdd = [];
  realmRoles;
  protected role: realmRoles[];
  /** control for the selected role for multi-selection */
  public roleMultiCtrl: FormControl<realmRoles[]> = new FormControl<realmRoles[]>([]);
  /** control for the MatSelect filter keyword multi-selection */
  public roleMultiFilterCtrl: FormControl<string> = new FormControl<string>('');
  /** list of roles filtered by search keyword */
  public filteredRolesMulti: ReplaySubject<realmRoles[]> = new ReplaySubject<realmRoles[]>(
    1
  );
  /** local copy of filtered banks to help set the toggle all checkbox state */
  protected filteredRolesCache: realmRoles[] = [];
  /** flags to set the toggle all checkbox state */
  isIndeterminate = false;
  isChecked = false;
  @ViewChild('multiSelect', { static: true }) multiSelect: MatSelect;
  /** Subject that emits when the component has been destroyed. */
  protected _onDestroy = new Subject<void>();
  userRealm;
  groupId;
  rolesArray;
  showNewRoles: boolean = false;
  @Input() set groupIdFromParent(id) {
    if (id !== this.groupId) {
      this.groupId = id;
      this.loadDataForGroupId(id);
      this.showNewRoles = true;
    }
  }

  constructor(private deviceService: DeviceDetectorService,
    private dialog: MatDialog,
    private route: ActivatedRoute,
    private userService: UserService,
    private snackbar: MatSnackBar
    ){}

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    if(!this.showNewRoles){
      this.route.params.subscribe((params) => {
        this.groupId = params['id'];
      });
    }
    this.userService.getRealmRoles().subscribe((res) => {
      console.log("res====",res)
      if(res.result.data.length > 0){
        this.realmRoles = res.result.data;
        this.userService.getGroupRoles(this.groupId).subscribe((res) => {
        this.rolesArray = res.result.data;
        const rolesArray = new Set(this.rolesArray.map(item => item.id));
       
        this.realmRoles = this.realmRoles.filter(item => !rolesArray.has(item.role_id));
        console.log("this.realmRoles",this.realmRoles);
              // load the initial roles list
        this.role = this.realmRoles;
        this.filteredRolesMulti.next(this.role.slice());

        // listen for search field value changes
        this.roleMultiFilterCtrl.valueChanges
        .pipe(takeUntil(this._onDestroy))
        .subscribe(() => {
        this.filterRolesMulti();
        this.setToggleAllCheckboxState();

        // listen for multi select field value changes
        this.roleMultiCtrl.valueChanges
        .pipe(takeUntil(this._onDestroy))
        .subscribe(() => {
          this.setToggleAllCheckboxState();
        });
        });
        },
        (error ) => {
         console.log(
          'Error occured while fetching all roles',
          error?.errorMessage?.errorMessage
         )
         this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
        })
      }
    })
    this.roleMultiCtrl.reset([]);
  }

  ngAfterViewInit() {
    // this.setInitialValue();
  }

  ngOnDestroy() {
    this._onDestroy.next();
    this._onDestroy.complete();
  }

  loadDataForGroupId(id){
    console.log("inside new id apicall",id)
    this.userService.getRealmRoles().subscribe((res) => {
      console.log("res====",res)
      if(res.result.data.length > 0){
        this.realmRoles = res.result.data;
        this.userService.getGroupRoles(this.groupId).subscribe((res) => {
        this.rolesArray = res.result.data;
        console.log("rolesArray",this.rolesArray)
        const rolesArray = new Set(this.rolesArray.map(item => item.id));
        this.realmRoles = this.realmRoles.filter(item => !rolesArray.has(item.role_id));
        console.log("this.realmRoles",this.realmRoles);
              // load the initial roles list
        this.role = this.realmRoles;
        this.filteredRolesMulti.next(this.role.slice());

        // listen for search field value changes
        this.roleMultiFilterCtrl.valueChanges
        .pipe(takeUntil(this._onDestroy))
        .subscribe(() => {
        this.filterRolesMulti();
        this.setToggleAllCheckboxState();

        // listen for multi select field value changes
        this.roleMultiCtrl.valueChanges
        .pipe(takeUntil(this._onDestroy))
        .subscribe(() => {
          this.setToggleAllCheckboxState();
        });
        });
        },
        (error) => {
         console.log(
          'Error occured while fetching all roles',
          error?.errorMessage?.message
         )
         this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
        })
      }
    })
  }

  // toggleSelectAll(selectAllValue: boolean) {
  //   this.filteredRolesMulti
  //     .pipe(take(1), takeUntil(this._onDestroy))
  //     .subscribe((val) => {
  //       if (selectAllValue) {
  //         this.roleMultiCtrl.patchValue(val);
  //       } else {
  //         this.roleMultiCtrl.patchValue([]);
  //       }
  //     });
  // }

  onRoleSelectionChange(event: MatSelectChange) {
    // const selectedRoles: realmRoles[] = event.value;
    this.finalRolesToAdd = event.value.map(item => ({
      id: item.role_id,
      name: item.role_name
    }))
    console.log("finalRolesToAdd--------",this.finalRolesToAdd);
  }

    /**
   * Sets the initial value after the filteredRoles are loaded initially
   */
    protected setInitialValue() {
      this.filteredRolesMulti
        .pipe(take(1), takeUntil(this._onDestroy))
        .subscribe(() => {
          // setting the compareWith property to a comparison function
          // triggers initializing the selection according to the initial value of
          // the form control (i.e. _initializeSelection())
          // this needs to be done after the filteredRoles are loaded initially
          // and after the mat-option elements are available
          this.multiSelect.compareWith = (a: realmRoles, b: realmRoles) =>
            a && b && a.id === b.id;
        });
    }

  protected filterRolesMulti() {
    if (!this.role) {
      return;
    }
    // get the search keyword
    let search = this.roleMultiFilterCtrl.value;
    if (!search) {
      this.filteredRolesCache = this.role.slice();
      this.filteredRolesMulti.next(this.filteredRolesCache);
      return;
    } else {
      search = search.toLowerCase();
    }
    // filter the banks
    this.filteredRolesCache = this.role.filter(
      (role) => role.name.toLowerCase().indexOf(search) > -1
    );
    this.filteredRolesMulti.next(this.filteredRolesCache);
  }
  

  protected setToggleAllCheckboxState() {
    let filteredLength = 0;
    if (this.roleMultiCtrl && this.roleMultiCtrl.value) {
      this.filteredRolesCache.forEach((el) => {
        if (this.roleMultiCtrl.value.indexOf(el) > -1) {
          filteredLength++;
        }
      });
      this.isIndeterminate =
        filteredLength > 0 && filteredLength < this.filteredRolesCache.length;
      this.isChecked =
        filteredLength > 0 && filteredLength === this.filteredRolesCache.length;
    }
  }

  assignRoles(){
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '';
    const payload = {
      "roles":this.finalRolesToAdd,
      "realm": this.userRealm,
      "groupId" : this.groupData.id
    }
    console.log("payload-----",payload);
    this.userService.addRolesToGroup(payload).subscribe((res) => {
      console.log("res role",res);
      if(res.message == 'success'){
        this.ngOnInit();
      }
    })
  }

  removeRole(data){
    console.log("selected data--",data);
    const { id, name } = data;
    const idAndNameObject = { id, name };
    console.log("idAndNameObject",idAndNameObject);
    this.userRealm = localStorage.getItem('userRealm') ? JSON.parse(localStorage.getItem('userRealm')).name : '';
    const payload = {
      "roles":[idAndNameObject],
      "groupId" : this.groupData.id
    }
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: payload,
        type:'groupRole',
        message:"Are you sure you want to remove this role?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if (result === 'closed') {
        this.ngOnInit();
      }
    });
  }
}
