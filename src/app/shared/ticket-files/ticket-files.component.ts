import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { getAttachmentsResult } from 'src/app/core/common/common.interface';
import { ConfirmModalComponent } from 'src/app/models/confirm-modal/confirm-modal.component';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-ticket-files',
  templateUrl: './ticket-files.component.html',
  styleUrls: ['./ticket-files.component.scss']
})
export class TicketFilesComponent implements OnInit{
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  ticketId;
  issueFiles;
  constructor(
    private consentService: ConsentService,
    private route: ActivatedRoute,
    private deviceService: DeviceDetectorService,
    private dialog:MatDialog,
    private snackbar:MatSnackBar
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
    // this.getAllAttachment();
  }

  getAllAttachment() {
    this.consentService.getAttachments(this.ticketId).subscribe((res:getAttachmentsResult)=>{
      console.log("res----->",res)
      this.issueFiles = res?.fields?.attachment
    }, (error) => {
      console.log("err",error)
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }

  deleteAttachment(file){
    const dialogRef = this.dialog.open(ConfirmModalComponent, {
      width: '700px',
      data: {
        userDetails: file,
        type:'attachment',
        message:"Are you sure you want to permanently delete the attachment file?"
      }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("modal closed:",result);
      if(result === 'closed') {
        this.getAllAttachment();
      }
    });
  }

}
