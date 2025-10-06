import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/core/common/common.interface';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { MatSelect as MatSelect, MatSelectChange } from '@angular/material/select';
import { ReplaySubject, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-add-users',
  templateUrl: './add-users.component.html',
  styleUrls: ['./add-users.component.scss'],
})
export class AddUsersComponent implements OnInit {
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isAutocompleteValid: boolean = false;
  @Input() isEditUser;
  addMember: FormGroup;
  userRealm;
  protected user: User[];
  /** control for the selected user */
  public userCtrl: FormControl<User> = new FormControl<User>(null);
  /** control for the MatSelect filter keyword */
  public userFilterCtrl: FormControl<string> = new FormControl<string>('');
  /** list of users filtered by search keyword */
  public filteredUsers: ReplaySubject<User[]> = new ReplaySubject<User[]>(1);
  @ViewChild('singleSelect', { static: true }) singleSelect: MatSelect;

  protected _onDestroy = new Subject<void>();


  data: User[];
  myControl = new FormControl<string | User>('');
  filteredOptions: Observable<User[]>;
  userId;
  groupId;
  members;
  showNewUsers: boolean = false;
  @Input() set groupIdFromParent(id) {
    if (id !== this.groupId) {
      this.groupId = id;
      this.loadDataForGroupId(id);
      this.showNewUsers = true;
    }
  }
  constructor(
    private route: ActivatedRoute,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private router: Router,
    private deviceService: DeviceDetectorService,
    private userService: UserService
  ) {this.members = []}
  ngOnInit(): void {
    console.log('ngoninit called');
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    if(!this.showNewUsers){
      this.route.params.subscribe((params) => {
        this.groupId = params['id'];
      });
    }
    this.userRealm = localStorage.getItem('userRealm')
      ? JSON.parse(localStorage.getItem('userRealm')).name
      : '';
    this.consentService.getAllUser().subscribe(
      (res) => {
        if (res) {
          this.data = res;
          console.log('Res--------', this.data);
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          this.userService.getGroupMembers(this.groupId).subscribe((res: any) => {
            this.members = res.result.data;
            const members = new Set(this.members.map(item => item.id));
            this.data = this.data.filter(item => !members.has(item.id));
            console.log('data+++++++', this.data);
            this.user = this.data;
             // load the initial bank list
          this.filteredUsers.next(this.user.slice());

          // listen for search field value changes
          this.userFilterCtrl.valueChanges
            .pipe(takeUntil(this._onDestroy))
            .subscribe(() => {
              this.filterUsers();
            });
          },
          (error) =>{
             this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
          });
        }
      },
      (error) => {
        console.error(
          'Error occured while fetching all users',
          error?.errorMessage?.errorMessage
        );
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      }
    );
    this.userCtrl.reset();
    // this.myControl.setValue('');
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
    this.consentService.getAllUser().subscribe((res) => {
      if (res) {
        this.data = res;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.userService.getGroupMembers(id).subscribe((res: any) => {
          console.log("updated users",res);
          this.members = res.result.data;
                const members = new Set(this.members.map(item => item.id));
                this.data = this.data.filter(item => !members.has(item.id));
                this.user = this.data;
                // load the initial bank list
          this.filteredUsers.next(this.user.slice());

          // listen for search field value changes
          this.userFilterCtrl.valueChanges
            .pipe(takeUntil(this._onDestroy))
            .subscribe(() => {
              this.filterUsers();
            });
        },
        (error) =>{
           this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
        })
      }
    },
    (error) =>{
       this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
      duration: 5000
    });
    })
  }


protected filterUsers() {
  if (!this.user) {
    return;
  }
  // get the search keyword
  let search = this.userFilterCtrl.value;
  if (!search) {
    this.filteredUsers.next(this.user.slice());
    return;
  } else {
    search = search.toLowerCase();
  }
  // split the search string into individual terms
  const searchTerms = search.split(' ').filter((term) => term.length > 0);

  // filter the banks
  this.filteredUsers.next(
    this.user.filter((user) => {
      // check all search terms
      return searchTerms.every(
        (term) =>
          user.firstName.toLowerCase().includes(term) ||
          user.lastName.toLowerCase().includes(term)
      );
    })
  );
}

onRoleSelectionChange(event: MatSelectChange) {
  console.log("event--",event);
  this.userId = event.value.id;
}

  addUser() {
    console.log("this.userId",this.userId);
    const payload = {
      groupId: this.groupId,
      userId: this.userId,
      realm: this.userRealm
    };
    console.log('payload', payload);
      this.userService
      .addUserToGroup(payload)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .subscribe((res: any) => {
        console.log('user------------', res);
        if(res.message == "success"){
          this.ngOnInit(); 
          
        this.snackbar.open(`Added user successfully`, 'Dismiss', {
          duration: 5000
        })
      }
      },
      (error) =>{
         this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
      });
    
  }

  deleteUser(data){
    console.log("selected data--",data);
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: [data],
        groupId: this.groupId,
        type:'groupUser',
        message:"Are you sure you want to remove the selected user?"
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
