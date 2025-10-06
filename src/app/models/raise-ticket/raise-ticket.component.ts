import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
// import { UserService } from 'src/app/core/services/user.service';
import { ConsentService } from 'src/app/service/consent.service';
// import { environment } from 'src/environments/environment';
import { DeviceDetectorService } from 'ngx-device-detector';

@Component({
  selector: 'app-raise-ticket',
  templateUrl: './raise-ticket.component.html',
  styleUrls: ['./raise-ticket.component.scss']
})
export class RaiseTicketComponent {
  addUser: FormGroup;
  chooseGroup = ['Admin', 'Developer', 'Maintainer'];
  angularClientId: string;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  consentMode = ['Highest','High','Medium','Low','Lowest'];
  backgroundImage;
  constructor(private fb: FormBuilder,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    private dialogRef: MatDialogRef<any>,
    // private userService: UserService,
    private deviceService: DeviceDetectorService) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.addUser = this.fb.group({
      subject: '',
      description: '',
      // category:'',
      priority: '',
      // file: ''
    })

    this.angularClientId = localStorage.getItem('angularClientId');
    // this.getClientRoles();
  }

  onSubmit() {
    const payload = {
      "fields": {
        "project": {
              "key": 'AASM'
          },
        "summary": this.addUser.get('subject').value ? this.addUser.get('subject').value : '',
        "description": this.addUser.get('description').value ? this.addUser.get('description').value : '',
        "issuetype": {
            "name": "Support"
        },
        "priority": {
          "name": this.addUser.get('priority').value ? this.addUser.get('priority').value : ''
        }
      }
    }
    this.consentService.raiseTicket(payload).subscribe((res) => {
      console.log("res",res)
      // if (res) {
        this.closeDialog()
        this.snackbar.open(`raise ticket successfully`, 'Dismiss', {
          duration: 5000
        });
      // }
    }, (error) => {
      console.log("error",error)
      this.closeDialog()
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })

  }

  closeDialog(): void {
    this.dialogRef.close('closed');
  }


}
