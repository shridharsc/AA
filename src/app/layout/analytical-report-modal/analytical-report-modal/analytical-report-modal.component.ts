import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-analytical-report-modal',
  templateUrl: './analytical-report-modal.component.html',
  styleUrls: ['./analytical-report-modal.component.scss']
})
export class AnalyticalReportModalComponent {
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  portrait;
  isPortrait: boolean = false;
  analyticalReportHistory = [];
  showAll = false;
  consentHandleId ='';
  analyticalConverted=[]
  constructor(
    private router: Router,
    private deviceService: DeviceDetectorService,
    private route: ActivatedRoute,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,

    ){}

    ngOnInit(): void {
      this.isDesktopDevice = this.deviceService.isDesktop();
      this.isMobile = this.deviceService.isMobile();
      this.isTablet = this.deviceService.isTablet();
      this.portrait = this.deviceService.getDeviceInfo();

      this.route.params.subscribe(
        (params) => {
          console.log("Params : ",params);
          
          console.log("praams id : ", params['id']);
          this.consentHandleId = params['id']
        });
  
      this.analyticalReportHistory =[
        {
          date:'sunday,20 may 2024, 12:00pm',
          status:'Surplus'
        },
        {
          date:'sunday,20 may 2024, 12:00pm',
          status:'Adequate'
        },
        {
          date:'sunday,20 may 2024, 12:00pm',
          status:'Deficit'
        }
      ]

      this.getAnalyticalReportById();
    }

    convertTimestampToDate(timestamp: number): string {
      const date = new Date(timestamp);
      console.log("date : 622",date.toISOString());
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second:'2-digit',
        hour12: true,
    };
  
        // Format the date using Intl.DateTimeFormat
        const formattedDate = new Intl.DateTimeFormat('en-US', options).format(date);  
          return formattedDate.replace('at', ','); 
      }
    getAnalyticalReportById() {
      console.log("this.schedulerActivityData--------->")    
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      this.consentService.getAnalyticalReportById(this.consentHandleId).subscribe((res:any)=>{
      console.log("getAnalyticalReport : 62",res.data)
      
      this.analyticalConverted = []
      console.log("res analyticalConverted ---> 90",res)
      res.data.forEach((analyticalReport) => {
        console.log("analyticalReport 90:",analyticalReport);
        
              // Convert the timestamp for each job
              const timestamp = analyticalReport.timestamp;
              const convertedDate = this.convertTimestampToDate(timestamp);
              analyticalReport['convertedDate'] = convertedDate; // Add convertedDate key to the job object
      });
    this.analyticalConverted = res.data;
    console.log("this.analyticalConverted 99",this.analyticalConverted)
 
     },(error) => {
         console.log("error : ", error);
         this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
           duration: 5000
         });
 
       })
     }
    
  closeModel() {
    if (this.router.url.includes('fiu')) {
      this.router.navigateByUrl('fiu/analytical_report')
    } else {
      this.router.navigateByUrl('fip/analytical_report')
    }
  }

  seeAll() {
    console.log("btn click");
    
    this.showAll = true;
  }
}
