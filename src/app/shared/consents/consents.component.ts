import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-consents',
  templateUrl: './consents.component.html',
  styleUrls: ['./consents.component.scss']
})
export class ConsentsComponent implements OnInit {
  @Input() consentData;
  @Input() menuType;
  @Input() constentStyleData;
  @Output() consent = new EventEmitter<string>();
  getAllConsentsInfoSubscription: Subscription;
  consentinfo;
  constructor(private consentsService:ConsentService,private snackbar: MatSnackBar,private router: Router,private fipservice:FipService) { }
  
  ngOnInit(): void {
    console.log("constentStyleData",this.constentStyleData)
    if(this.router.url.includes('fiu')) {
      if(this.menuType === 'consent') { 
        this.getAllConsentsInfoSubscription = this.consentsService.getConsentsCount().subscribe((res)=>{
          this.consentinfo = res;
    
          this.consentData.map((val)=>{
            if(val.title.includes('Total')) {
              val.count = this.consentinfo?.data?.totalCount;
            }
            this.consentinfo?.data.statusDetail.map((status)=>{
              if(val.title.includes('Pending') && status.consentStatus.toLowerCase() === 'pending') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Active') && status.consentStatus.toLowerCase() === 'active') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Ready') && status.consentStatus.toLowerCase() === 'ready') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Paused') && status.consentStatus.toLowerCase() === 'paused') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Revoked') && status.consentStatus.toLowerCase() === 'revoked') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Rejected') && status.consentStatus.toLowerCase() === 'rejected') {
                val.count = status.statusCount;
              }
            })
            
          })
    
        }, (error) => {
          this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
      else {
        this.getAllConsentsInfoSubscription = this.consentsService.getRequestCount().subscribe((res)=>{
          this.consentinfo = res;
    
        this.consentData.map((val)=>{
          if(val.title.includes('Total')) {
            val.count = this.consentinfo?.data?.totalCount;
          }
          this.consentinfo?.data.statusDetail.map((status)=>{
            if(val.title.includes('Pending') && status.FIStatus.toLowerCase() === 'pending') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Active') && status.FIStatus.toLowerCase() === 'active') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Ready') && status.FIStatus.toLowerCase() === 'ready') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Paused') && status.FIStatus.toLowerCase() === 'paused') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Revoked') && status.FIStatus.toLowerCase() === 'revoked') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Rejected') && status.FIStatus.toLowerCase() === 'rejected') {
              val.count = status.statusCount;
            }
          })
          
        })
    
        }, (error) => {
          this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
    }
    else {
      if(this.menuType === 'consent') { 
        this.getAllConsentsInfoSubscription = this.fipservice.getFipConsentsCount().subscribe((res)=>{
          this.consentinfo = res;
    
          this.consentData.map((val)=>{
            if(val.title.includes('Total')) {
              val.count = this.consentinfo?.data?.totalCount;
            }
            this.consentinfo?.data.statusDetail.map((status)=>{
              if(val.title.includes('Pending') && status.consentStatus.toLowerCase() === 'pending') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Active') && status.consentStatus.toLowerCase() === 'active') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Ready') && status.consentStatus.toLowerCase() === 'ready') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Paused') && status.consentStatus.toLowerCase() === 'paused') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Revoked') && status.consentStatus.toLowerCase() === 'revoked') {
                val.count = status.statusCount;
              }
              if(val.title.includes('Rejected') && status.consentStatus.toLowerCase() === 'rejected') {
                val.count = status.statusCount;
              }
            })
            
          })
    
        }, (error) => {
          console.log("error",error)
          this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
      else {
        this.getAllConsentsInfoSubscription = this.fipservice.getFipFiRequestCount().subscribe((res)=>{
          this.consentinfo = res;
    
        this.consentData.map((val)=>{
          if(val.title.includes('Total')) {
            val.count = this.consentinfo?.data?.totalCount;
          }
          this.consentinfo?.data.statusDetail.map((status)=>{
            if(val.title.includes('Pending') && status.FIStatus.toLowerCase() === 'pending') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Active') && status.FIStatus.toLowerCase() === 'active') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Ready') && status.FIStatus.toLowerCase() === 'ready') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Paused') && status.FIStatus.toLowerCase() === 'paused') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Revoked') && status.FIStatus.toLowerCase() === 'revoked') {
              val.count = status.statusCount;
            }
            if(val.title.includes('Rejected') && status.FIStatus.toLowerCase() === 'rejected') {
              val.count = status.statusCount;
            }
          })
          
        })
    
        }, (error) => {
          this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
            duration: 5000
          });
        })
      }
    }
   
  }

  sentConsent(value: string) {
    if(value == 'Ready' && this.menuType === 'consent') {
      this.consent.emit('Active');
    }else {
      this.consent.emit(value);
    }
  }

}


