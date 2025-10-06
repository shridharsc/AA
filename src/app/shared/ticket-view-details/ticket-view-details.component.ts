import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { TicketFilesComponent } from '../ticket-files/ticket-files.component';

@Component({
  selector: 'app-ticket-view-details',
  templateUrl: './ticket-view-details.component.html',
  styleUrls: ['./ticket-view-details.component.scss']
})
export class TicketViewDetailsComponent implements OnInit {
  ticketData;
  username
  firstletter
  ticketId:string;
  constentStyleData;
  getfiTypes =[];
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  selectedIndex = 0;
  @ViewChild(TicketFilesComponent) TicketFilesComponent: TicketFilesComponent; // Reference to the child component
  constructor(
    private router: Router,
    private consentService: ConsentService,
    private fipService: FipService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService
  ) {
    
  }
  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        this.ticketId = params['id']
      });
    
      this.consentService.getIssueById(this.ticketId).subscribe((res) => {

        console.log("Response:", res);
        this.ticketData = res;
        console.log("this.ticketData:", this.ticketData);
        this.username = this.ticketData.firstName ? this.ticketData.firstName : '-';
        this.firstletter = this.username.charAt(0).toUpperCase();
      }, (error) => {
        // console.log(error);
        // this.spinner.hide();
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      });
    
  }

  closeModel() {
      this.router.navigateByUrl('fiu/supports')
  }

  onTabChange(event) {
    console.log("event--->",event)
    if(event.index == 1) {
      this.TicketFilesComponent.getAllAttachment();
    }
  }

}
