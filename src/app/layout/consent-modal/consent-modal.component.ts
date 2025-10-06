import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { FipService } from 'src/app/service/FIP/fip.service';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { FormBuilder, FormGroup } from '@angular/forms';
import cronstrue from 'cronstrue';
import {checkPermission} from "src/app/middleware/permission.js"
@Component({
  selector: 'app-consent-modal',
  templateUrl: './consent-modal.component.html',
  styleUrls: ['./consent-modal.component.scss']
})
export class ConsentModalComponent implements OnInit {
  consentData;
  username
  firstletter
  consentId;
  constentStyleData;
  getfiTypes = [];
  selectedImageURL;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  portrait;
  isPortrait: boolean = false;
  consentTrailData;
  corelationId;
  addScheduler: FormGroup;
  isNewScheduler:boolean = false;
  listofMonth = [
    {
      label:'JAN',
      value:'1'
    },
    {
      label:'FEB',
      value:'2'
    },
    {
      label:'MAR',
      value:'3'
    },
    {
      label:'APR',
      value:'4'
    },
    {
      label:'MAY',
      value:'5'
    },
    {
      label:'JUN',
      value:'6'
    },
    {
      label:'JUL',
      value:'7'
    },
    {
      label:'AUG',
      value:'8'
    },
    {
      label:'SEP',
      value:'9'
    },
    {
      label:'OCT',
      value:'10'
    },
    {
      label:'NOV',
      value:'11'
    },
    {
      label:'DEC',
      value:'12'
    }
  ]
  schedulerActivityData = [
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 1690,
        "prevMillis": 1724233546000,
        "timestamp": 1724233544310,
        "jobId": "repeat:89aba507f6b5a6fcad72ce33c227c045:1724233546000",
        "repeat": {
          "count": 1,
          "pattern": "*/02 * * * * *",
          "limit": 1
        }
      },
      "id": "repeat:89aba507f6b5a6fcad72ce33c227c045:1724233546000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "89aba507f6b5a6fcad72ce33c227c045",
      "timestamp": 1724233544310,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233546063,
      "processedOn": 1724233546059
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 3931,
        "prevMillis": 1724233520000,
        "timestamp": 1724233516069,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233520000",
        "repeat": {
          "count": 1,
          "pattern": "*/05 * * * * *",
          "limit": 1
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233520000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233516069,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233520050,
      "processedOn": 1724233520047
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 963,
        "prevMillis": 1724233490000,
        "timestamp": 1724233489037,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233490000",
        "repeat": {
          "count": 1,
          "pattern": "*/05 * * * * *",
          "limit": 1
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233490000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233489037,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233490053,
      "processedOn": 1724233490049
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4891,
        "repeat": {
          "limit": 10,
          "pattern": "*/05 * * * * *",
          "count": 10
        },
        "timestamp": 1724233175109,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233180000",
        "prevMillis": 1724233180000
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233180000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233175109,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233180009,
      "processedOn": 1724233180008
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4961,
        "prevMillis": 1724233175000,
        "timestamp": 1724233170039,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233175000",
        "repeat": {
          "count": 9,
          "pattern": "*/05 * * * * *",
          "limit": 10
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233175000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233170039,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233175110,
      "processedOn": 1724233175106
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4831,
        "repeat": {
          "limit": 10,
          "pattern": "*/05 * * * * *",
          "count": 8
        },
        "timestamp": 1724233165169,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233170000",
        "prevMillis": 1724233170000
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233170000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233165169,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233170040,
      "processedOn": 1724233170036
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4940,
        "prevMillis": 1724233165000,
        "timestamp": 1724233160060,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233165000",
        "repeat": {
          "count": 7,
          "pattern": "*/05 * * * * *",
          "limit": 10
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233165000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233160060,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233165170,
      "processedOn": 1724233165167
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4994,
        "repeat": {
          "limit": 10,
          "pattern": "*/05 * * * * *",
          "count": 6
        },
        "timestamp": 1724233155006,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233160000",
        "prevMillis": 1724233160000
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233160000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233155006,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233160061,
      "processedOn": 1724233160056
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4961,
        "prevMillis": 1724233155000,
        "timestamp": 1724233150039,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233155000",
        "repeat": {
          "count": 5,
          "pattern": "*/05 * * * * *",
          "limit": 10
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233155000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233150039,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233155007,
      "processedOn": 1724233155003
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4960,
        "repeat": {
          "limit": 10,
          "pattern": "*/05 * * * * *",
          "count": 4
        },
        "timestamp": 1724233145040,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233150000",
        "prevMillis": 1724233150000
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233150000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233145040,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233150040,
      "processedOn": 1724233150036
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4848,
        "prevMillis": 1724233145000,
        "timestamp": 1724233140152,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233145000",
        "repeat": {
          "count": 3,
          "pattern": "*/05 * * * * *",
          "limit": 10
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233145000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233140152,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233145041,
      "processedOn": 1724233145036
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4968,
        "repeat": {
          "limit": 10,
          "pattern": "*/05 * * * * *",
          "count": 2
        },
        "timestamp": 1724233135032,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233140000",
        "prevMillis": 1724233140000
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233140000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233135032,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233140153,
      "processedOn": 1724233140147
    },
    {
      "name": "sendDailyfEmail",
      "data": {
        "url": "https://api.vdcap-uat.electronicpay.in/fi/request",
        "method": "POST",
        "message": {
          "consentHandle": "gokul3"
        }
      },
      "opts": {
        "attempts": 0,
        "delay": 4151,
        "prevMillis": 1724233135000,
        "timestamp": 1724233130849,
        "jobId": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233135000",
        "repeat": {
          "count": 1,
          "pattern": "*/05 * * * * *",
          "limit": 10
        }
      },
      "id": "repeat:b19592a2f12d301dc6f4c242689d912d:1724233135000",
      "progress": 0,
      "returnvalue": null,
      "stacktrace": [],
      "attemptsStarted": 1,
      "attemptsMade": 1,
      "delay": 0,
      "repeatJobKey": "b19592a2f12d301dc6f4c242689d912d",
      "timestamp": 1724233130849,
      "queueQualifiedName": "bull:test-test",
      "finishedOn": 1724233135034,
      "processedOn": 1724233135026
    }
  ]
  listofMinutes = [
    { value: 0 },
    { value: 1 },
    { value: 2 },
    { value: 3 },
    { value: 4 },
    { value: 5 },
    { value: 6 },
    { value: 7 },
    { value: 8 },
    { value: 9 },
    { value: 10 },
    { value: 11 },
    { value: 12 },
    { value: 13 },
    { value: 14 },
    { value: 15 },
    { value: 16 },
    { value: 17 },
    { value: 18 },
    { value: 19 },
    { value: 20 },
    { value: 21 },
    { value: 22 },
    { value: 23 },
    { value: 24 },
    { value: 25 },
    { value: 26 },
    { value: 27 },
    { value: 28 },
    { value: 29 },
    { value: 30 },
    { value: 31 },
    { value: 32 },
    { value: 33 },
    { value: 34 },
    { value: 35 },
    { value: 36 },
    { value: 37 },
    { value: 38 },
    { value: 39 },
    { value: 40 },
    { value: 41 },
    { value: 42 },
    { value: 43 },
    { value: 44 },
    { value: 45 },
    { value: 46 },
    { value: 47 },
    { value: 48 },
    { value: 49 },
    { value: 50 },
    { value: 51 },
    { value: 52 },
    { value: 53 },
    { value: 54 },
    { value: 55 },
    { value: 56 },
    { value: 57 },
    { value: 58 },
    { value: 59 }
  ]
  listofhours = [
    { value: 0 },
    { value: 1 },
    { value: 2 },
    { value: 3 },
    { value: 4 },
    { value: 5 },
    { value: 6 },
    { value: 7 },
    { value: 8 },
    { value: 9 },
    { value: 10 },
    { value: 11 },
    { value: 12 },
    { value: 13 },
    { value: 14 },
    { value: 15 },
    { value: 16 },
    { value: 17 },
    { value: 18 },
    { value: 19 },
    { value: 20 },
    { value: 21 },
    { value: 22 },
    { value: 23 }
  ]
  listDayofMonths = [
    { value: 1 },
    { value: 2 },
    { value: 3 },
    { value: 4 },
    { value: 5 },
    { value: 6 },
    { value: 7 },
    { value: 8 },
    { value: 9 },
    { value: 10 },
    { value: 11 },
    { value: 12 },
    { value: 13 },
    { value: 14 },
    { value: 15 },
    { value: 16 },
    { value: 17 },
    { value: 18 },
    { value: 19 },
    { value: 20 },
    { value: 21 },
    { value: 22 },
    { value: 23 },
    { value: 24 },
    { value: 25 },
    { value: 26 },
    { value: 27 },
    { value: 28 },
    { value: 29 },
    { value: 30 },
    { value: 31 }
  ]
  listofWeek = [
    { value: 0, label: "Sunday" },
    { value: 1, label: "Monday" },
    { value: 2, label: "Tuesday" },
    { value: 3, label: "Wednesday" },
    { value: 4, label: "Thursday" },
    { value: 5, label: "Friday" },
    { value: 6, label: "Saturday" }
  ]
  listofYears =  [
    { value: 2024 },
    { value: 2025 },
    { value: 2026 },
    { value: 2027 },
    { value: 2028 },
    { value: 2029 },
    { value: 2030 },
    { value: 2031 },
    { value: 2032 },
    { value: 2033 },
    { value: 2034 },
    { value: 2035 },
    { value: 2036 },
    { value: 2037 },
    { value: 2038 },
    { value: 2039 },
    { value: 2040 }
  ];
  dataFilterOperator=[];
  showAllSteps: boolean[] = [];
  isPause = false;
  schedulerPauseState: boolean[] = [];
  schedulerConverted=[]
  minDate: Date;
  maxDate: Date;
  disabled: boolean = false;
  showSpinners: boolean = true;
  showSeconds: boolean = false;
  stepHour: number = 1;
  stepMinute: number = 15;
  stepSecond: number = 1;
  touchUi: boolean = false;
  color: string = 'primary';
  enableMeridian: boolean = false;
  disableMinute: boolean = false;
  hideTime = false;
  cronConverted;
 
 
  isCopyConsentHandle = 'Copy';
  isCopySessionId = 'Copy'; 
  constructor(
    private router: Router,
    private consentService: ConsentService,
    private fipService: FipService,
    private route: ActivatedRoute,
    private snackbar: MatSnackBar,
    private deviceService: DeviceDetectorService,
    private fb:FormBuilder
  ) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    this.corelationId = state?.['dtata_id'];
    console.log('-----corelationId:', this.corelationId);
  
  }

  ngOnInit(): void {
    // console.log("Consent data:",this.data.consentData);
    // this.consentData = this.data.consentData;
    console.log("checkPermission : ",    this.checkPermission('create-scheduler')    );
    
    const currentYear = new Date().getFullYear();
    this.minDate = new Date(currentYear - 1, 0, 1);
    this.maxDate = new Date(currentYear + 1, 11, 31);

    
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo();
    this.getConsentTrail();

    if (this.portrait) {
      if (this.portrait.orientation === 'portrait') {
        this.isPortrait = true;
      }
    }
    this.route.params.subscribe(
      (params) => {
        console.log("params.get('id')", params['id']);
        console.log(" <---- params : ", params);

        this.consentId = params['id']
      });
      this.addScheduler = this.fb.group({
        taskName:[''],
        comparisonKey:[''],
        comparisonValue:[''],
        expression:[''],
        minutes:[''],
        hours:[''],
        dayOfMonth:[''],
        year:[''],
        dayofWeek:[''],
        month:[''],
        limit:[''],
        schedulerTime:['']
      })
    if (this.router.url.includes('fiu')) {
      this.consentService.getConsentRequestById(this.consentId).subscribe((consentRes) => {

        console.log("Response:", consentRes.result.data[0]);
        this.consentData = consentRes.result.data[0];
        console.log("this.consentData:", this.consentData);
        this.username = this.consentData.Customer.id ? this.consentData.Customer.id : '-';
        this.firstletter = this.username.charAt(0).toUpperCase();

        this.getfiTypes = localStorage.getItem('fiTypes') ? JSON.parse(localStorage.getItem('fiTypes')) : '';
        console.log("------- this.consentData?.correlation_Id:", this.consentData?.correlation_id);
        this.corelationId = this.consentData?.correlation_id;
        const selectedObject = this.getfiTypes.find(item => item.value === this.consentData.fiTypes[0]);
        if (selectedObject) {
          console.log("selectedObject---------", selectedObject);
          this.selectedImageURL = selectedObject.image_url;
        }
        this.addScheduler.get('taskName').setValue(this.consentData?.consentHandle);
        // this.consentService.getAllFiTypes().subscribe((res)=> {
        //   this.getfiTypes = res.result.data;
        //   const selectedObject = this.getfiTypes.find(item => item.value === this.consentData.fiTypes[0]);
        //   if (selectedObject) {
        //     console.log("selectedObject---------",selectedObject);
        //       this.selectedImageURL = selectedObject.image_url;
        //     }
        //     console.log("selectedImageURL---------",this.selectedImageURL);
        // },(error: any) => {
        //   console.log("error", error);
        // }
        // )
        if(this.checkPermission('read-scheduler') && this.consentData.fetchType === "PERIODIC") {
          this.schedulerActivity();
        }
      }, (error) => {
      
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      });
    } else {
      this.fipService.getFipConsentRequestById(this.consentId).subscribe((consentRes) => {

        console.log("Response:", consentRes.result.data);
        this.consentData = consentRes.result.data;
        console.log("this.consentData:", this.consentData);
        this.username = this.consentData.Customer.id ? this.consentData.Customer.id : '-';
        this.firstletter = this.username.charAt(0).toUpperCase();

        this.getfiTypes = localStorage.getItem('fiTypes') ? JSON.parse(localStorage.getItem('fiTypes')) : '';
        const selectedObject = this.getfiTypes.find(item => item.value === this.consentData.fiTypes[0]);
        if (selectedObject) {
          console.log("selectedObject---------", selectedObject);
          this.selectedImageURL = selectedObject.image_url;
        }

      }, (error) => {
       
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
      });
    }
    // this.appTheme()
    this.consentService.getAllOperatorTypes().subscribe((res) => {
      // console.log("response",res)
      this.dataFilterOperator = res.result.data;
      this.dataFilterOperator = this.dataFilterOperator.filter((res)=> res.display != "NOT EQUALS TO");
      this.dataFilterOperator.sort((a, b) => a.display.localeCompare(b.display));
    }, (error) => {
      console.log("error", error);
    });
  }

  closeModel() {
    if (this.router.url.includes('fiu')) {
      this.router.navigateByUrl('fiu/consents')
    } else {
      this.router.navigateByUrl('fip/consents')
    }
  
  }

  getConsentTrail() {
    if (this.corelationId) {
      this.consentService.getConsentTrail(this.corelationId).subscribe((trailData) => {
        this.consentTrailData = trailData.result.data;
        console.log("consentTrailData : ", this.consentTrailData);
        if (trailData) {
          this.consentTrailData = trailData.result.data;
          console.log("--- consentTrailData --- :", this.consentTrailData);
        } else {
          console.log("Trail data is undefined or empty.");
        }
      }, (error) => {
        console.log("error : ", error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });

      })
    }
  }

  onSubmit() {
    console.log("addScheduler---->",this.addScheduler)
    const cron = this.createCronExpression(this.addScheduler.value);
    console.log("cronExpress",cron)

    const payload = {
        cronExpression:cron,
        queueName:this.addScheduler.get('taskName').value,
        consentHandle:this.consentData.consentHandle,
        comparisonKey:this.addScheduler.get('comparisonKey').value,
        comparisonValue:this.addScheduler.get('comparisonValue').value,
        comparisonExpression:this.addScheduler.get('expression').value,
        limit:this.addScheduler.get('limit').value
    }
    console.log("payload",payload);

    // const scheduleFormat = this.addScheduler.get('schedulerTime').value
    
    // const scheduleTimeFormat = new Date(scheduleFormat).toISOString();
    // const formattedDate = scheduleTimeFormat.split('.')[0] + 'Z';
    // console.log("scheduleTimeFormat",formattedDate)
    
    const data = this.consentService.createScheduler(payload).subscribe((res)=>{
      console.log("res----->",res)
      this.isNewScheduler = false;
      this.cronConverted = '';
      this.snackbar.open('Scheduler created successfully', 'Dismiss', {
        duration: 5000
      });
      this.schedulerActivity();
    },(error) => {
        console.log("error : ", error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });
    })
    console.log("data",data)
  }

  setMinConsentDate(){

  }


  cancel() {
    this.isNewScheduler = false;
    this.addScheduler.reset();
    this.addScheduler.get('taskName').setValue(this.consentData?.consentHandle);
  }

  newScheduler() {
    this.addScheduler.reset();
    this.addScheduler.get('taskName').setValue(this.consentData?.consentHandle);
    this.isNewScheduler = !this.isNewScheduler;
  }

  createCronExpression(schedule) {
    
    // const date = new Date();
    // Calculate the number of milliseconds for 5 hours and 30 minutes
    // const subtractMilliseconds = (5 * 60 * 60 * 1000) + (30 * 60 * 1000);

    // Subtract the milliseconds from the current date
    // date.setTime(date.getTime() - subtractMilliseconds);
    // console.log("get datetime",date)
    // const hours = date.getHours();
    // const minutes = date.getMinutes(); 

     // Subtract 5 hours and 30 minutes from the schedule
      let adjustedMinutes = schedule.minutes || 0;
      let adjustedHours = schedule.hours || 0;

      // Subtract 30 minutes first
      // if(adjustedMinutes && adjustedMinutes != 0) {
        adjustedMinutes -= 30;
        if (adjustedMinutes < 0) {
          adjustedMinutes += 60;
          adjustedHours -= 1;
        }
      // }

      // Subtract 5 hours
      // if(adjustedHours && adjustedHours !=0) {
        adjustedHours -= 5;
        if (adjustedHours < 0) {
          adjustedHours += 24; // Adjust for 24-hour format
        }
      // }

      if(schedule.minutes === 0) {
        adjustedMinutes = 0;
      }

      if(schedule.hours === 0) {
        adjustedHours = 0;
      }

      console.log("Adjusted minutes:", adjustedMinutes);
      console.log("Adjusted hours:", adjustedHours);

    let minutes = adjustedMinutes;
    let hours = adjustedHours;

    if(adjustedMinutes === '') {
      minutes = '*'
     }

    if(adjustedHours === '') {
      hours = '*'
    }

    // const minutes = schedule.minutes || '*';
    // const hours = schedule.hours || '*';
    const dayOfMonth = schedule.dayOfMonth || '*';
    const month = schedule.month ? schedule.month.join(',') || '*' : '*';
    const dayOfWeek = schedule.dayofWeek || '*';
    // const year = schedule.year || '*';
  
    // Return cron expression in the format "seconds minutes hours dayOfMonth month dayOfWeek"
    return `0 ${minutes} ${hours} ${dayOfMonth} ${month} ${dayOfWeek}`;
    // return `0 ${minutes} ${hours} ${dayOfMonth} ${month} *`;
  }

  showCronExpression(schedule) {

    const minutes = schedule.minutes || '*';
    const hours = schedule.hours || '*';
    const dayOfMonth = schedule.dayOfMonth || '*';
    const month = schedule.month ? schedule.month.join(',') || '*' : '*';
    const dayOfWeek = schedule.dayofWeek || '*';
    // const year = schedule.year || '*';
  
    // Return cron expression in the format "seconds minutes hours dayOfMonth month dayOfWeek"
    return `0 ${minutes} ${hours} ${dayOfMonth} ${month} ${dayOfWeek}`;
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
 // Wed Mar 25 2015 05:30:00 
  schedulerActivity() {
     // Adding the convertedDate field to each object in the array
     console.log("this.schedulerActivityData--------->")    
     this.consentService.getScheduler(this.consentData?.consentHandle).subscribe((res)=>{
      this.schedulerConverted = []
      console.log("res----->",res)
      // res.data.forEach(activity => {
      //   activity['convertedDate'] = this.convertTimestampToDate(activity.opts.timestamp);
      //   this.schedulerConverted.push(activity)
      //   });
    //   res.data.forEach(innerArray => {
    //     innerArray.forEach(activity => {
    //         const timestamp = activity.timestamp;
    //         const convertedDate = this.convertTimestampToDate(timestamp);
    //         activity.convertedDate = convertedDate; // Add convertedDate key to the object
    //     });
    // });
    res.data.forEach((innerArray) => {
      innerArray.forEach((scheduler) => {
          scheduler.jobs.forEach((job) => {
              // Convert the timestamp for each job
              const timestamp = job.timestamp;
              const convertedDate = this.convertTimestampToDate(timestamp);
              job['convertedDate'] = convertedDate; // Add convertedDate key to the job object
          });
      });
    });
    this.schedulerConverted = res.data;
    console.log("this.schedulerConverted",this.schedulerConverted)
    // this.schedulerConverted.forEach(() => {this.schedulerPauseState.push(false);});
    this.showAllSteps = new Array(this.schedulerConverted.length).fill(false);

      
    },(error) => {
        console.log("error : ", error);
        this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
          duration: 5000
        });

      })
    }

    pauseScheduler(queueName: string, index: number){
      console.log("pauseScheduler",queueName,index);
      this.consentService.pauseScheduler(queueName).subscribe((res)=>{
      console.log("res----->",res)
      // this.schedulerPauseState[index] = true;
      this.schedulerActivity();
    },(error) => {
          console.log("error : ", error);
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          }); 
        })
    }
    resumeScheduler(queueName: string, index: number){
      console.log("resumeScheduler",queueName,index);
      this.consentService.resumeScheduler(queueName).subscribe((res)=>{
      console.log("res----->",res)
      // this.schedulerPauseState[index] = false;
      this.schedulerActivity();
    },(error) => {
          console.log("error : ", error);
          this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
            duration: 5000
          });
  
        })

    }
    stopScheduler(){
      console.log("stopScheduler");
    }

    translateToString() {
      const cron = this.showCronExpression(this.addScheduler.value);
      console.log("cronExpress",cron)
      const fullCronDescription = cronstrue.toString(cron);
       // Use a regular expression or string manipulation to extract the day of the month and month
      // const dayMonthDescription = fullCronDescription.match(/on day (\d+|\w+)(.*)/);
  
      // Check if the regex matched and get the relevant part
      this.cronConverted = fullCronDescription;
  
      console.log("cronConverted",this.cronConverted)
    }
  copyConsentHandle(consentHandle : string){
    console.log("CONSENT HANDLE :", consentHandle);
    this.isCopyConsentHandle = 'Copied'; 
    setTimeout(() => {
      this.isCopyConsentHandle = 'Copy'; 
    }, 2000);
  }
  copySessionId(sessionId : string){
    console.log("SESSION ID :", sessionId);
    this.isCopySessionId = 'Copied'; 
    setTimeout(() => {
      this.isCopySessionId = 'Copy'; 
    }, 2000);
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }
}
