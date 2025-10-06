import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-customer-id',
  templateUrl: './customer-id.component.html',
  styleUrls: ['./customer-id.component.scss']
})
export class CustomerIdComponent implements OnInit {
  params;
  toggle:boolean = false;
  rowData;
  data;
  firstletter;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  constructor(private dialog: MatDialog,private deviceService: DeviceDetectorService) {}
  ngOnInit(): void {
    console.log("ngoninit---->")
  }

  agInit(params): void {
    console.log("agInitparams----",this.params)
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.firstletter = params.value.charAt(0).toUpperCase();
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable
    // console.log("this.rowData----",this.rowData)

  }

  onSelectionChanged(event) {
    console.log("event12",event)
    // Handle selection changes here
    // You can trigger your custom event in response to selection changes
  }

  refresh(): boolean {
    console.log("paramasds-------->")
    return true;
  }

  deleteUser(user){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: user,
        message:"Are you sure you want to permanently delete the selected user?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      this.params.context(this.params);
      if (result === 'closed') {
        this.ngOnInit();
      }
    });
  }
}
