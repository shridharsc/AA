import { ConsentService } from 'src/app/service/consent.service';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import * as uuid from 'uuid';
import { Subscription } from 'rxjs';
// import { DeviceDetectorService } from 'ngx-device-detector';
import { DataSharingService } from 'src/app/service/data-sharing.service';

@Component({
  selector: 'app-consent-form',
  templateUrl: './consent-form.component.html',
  styleUrls: ['./consent-form.component.scss']
})
export class ConsentFormComponent implements OnInit {

  consentForm: FormGroup;
  fetchType = ['ONETIME', 'PERIODIC'];
  consentMode = ['VIEW', 'STORE', 'QUERY', 'STREAM'];
  consentTypes = ['PROFILE', 'SUMMARY', 'TRANSACTIONS'];
  fiTypes = ['DEPOSIT', 'TERM_DEPOSIT', 'RECURRING_DEPOSIT', 'SIP', 'CP', 'GOVT_SECURITIES', 'EQUITIES', 'BONDS', 'DEBENTURES', 'MUTUAL_FUNDS', 'ETF', 'IDR', 'CIS', 'AIF', 'INSURANCE_POLICIES', 'NPS', 'INVIT', 'REIT', 'OTHER'];
  puposeCode = [{
    "code": "101",
    "refUri": "https://api.rebit.org.in/aa/purpose/101.xml",
    "text": "Wealth management service",
    "Category": {
      "type": "Personal Finance"
    }
  }, {
    "code": "102",
    "refUri": "https://api.rebit.org.in/aa/purpose/101.xml",
    "text": "Customer spending patterns, budget or other reportings",
    "Category": {
      "type": "Personal Finance"
    }
  },
  {
    "code": "103",
    "refUri": "https://api.rebit.org.in/aa/purpose/101.xml",
    "text": "Aggregated statement",
    "Category": {
      "type": "Financial Reporting"
    }
  },
  {
    "code": "104",
    "refUri": "https://api.rebit.org.in/aa/purpose/101.xml",
    "text": "Explicit consent for monitoring of the accounts",
    "Category": {
      "type": "Account Query and Monitoring"
    }
  },
  {
    "code": "105",
    "refUri": "https://api.rebit.org.in/aa/purpose/101.xml",
    "text": "Explicit one-time consent for the accounts",
    "Category": {
      "type": "Account Query and Monitoring"
    }
  }];
  dataLifeUnits = ['MONTH', 'YEAR', 'DAY', 'INF'];
  frequencyUnit = ['HOUR', 'DAY', 'MONTH', 'YEAR', 'INF'];
  dataFilterTypes = ['TRANSACTIONTYPE', 'TRANSACTIONAMOUNT'];
  dataFilterOperator = ['=', '!=', '>', '<', '>=', '<='];
  sessionid: string;
  correlationid: string;
  authToken: string;
  txnid: string;
  minFIDate = new Date();
  maxFIdate = new Date();
  minConsentDate = new Date();
  minconsentExpiry = new Date();
  maxFiDateRange = new Date();
  createConsentSubscription: Subscription;
  isResults:boolean = false;
  group:string;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private snackbar: MatSnackBar,
    private consentService: ConsentService,
    // private deviceService: DeviceDetectorService,
    private sharedDataService: DataSharingService
  ) { }

  ngOnInit(): void {
    
    // this.route.queryParams
    //   .subscribe(params => {
    //     if (params['sessionid']) {
    //       this.sessionid = params['sessionid'];
    //       localStorage.setItem('sessionid', this.sessionid);
    //     }
    //     if (params['correlationid']) {
    //       this.correlationid = params['correlationid'];
    //       localStorage.setItem('correlationid', this.correlationid);
    //     }
    //     if (params['auth']) {
    //       this.authToken = params['auth'];
    //       localStorage.setItem('token', this.authToken);
    //     }
    //     if (params['group']) {
    //       this.group = params['group'];
    //       localStorage.setItem('group', this.group);
    //     }
    //   });

      // Behaviour Subject
      this.route.queryParams.subscribe(params => {
        const data = {};
  
        if (params['sessionid']) {
          data['sessionid'] = params['sessionid'];
        }
        if (params['correlationid']) {
          data['correlationid'] = params['correlationid'];
        }
        // if (params['auth']) {
        //   data['authToken'] = params['auth'];
        // }
        if (params['group']) {
          data['group'] = params['group'];
        }
        console.log("genration form----");

        this.sharedDataService.updatePathSharedData(data);
      });
    
     
    this.consentForm = new FormGroup({
      consentStart: new FormControl(new Date()),
      consentExpiry: new FormControl(),
      consentMode: new FormControl(),
      fetchType: new FormControl(),
      consentTypes: new FormControl(),
      fiTypes: new FormControl(),
      // DataConsumer: new FormControl(),
      Customer: new FormControl(),
      Purpose: new FormControl(),
      FIDataRange: this.formBuilder.array([this.setFIrange()]),
      DataLife: this.formBuilder.array([this.setDataLife()]),
      Frequency: this.formBuilder.array([this.setFrequency()]),
      DataFilter: this.formBuilder.array([this.setDataFilter()]),
    });

    
    this.txnid = uuid.v4();
    // this.setMinFIdate()
    this.setConsentEndDate();
  }

  setConsentEndDate() {
    const date = new Date();
    date.setDate(date.getDate()+1);
    this.consentForm.controls['consentExpiry'].setValue(date);
    this.minconsentExpiry = date;
    this.maxFiDateRange = date;
  }

  setExpiryConsentDate() {
    this.maxFiDateRange = this.consentForm.controls['consentExpiry'].value;
  }

  setMinConsentDate() {
    this.minconsentExpiry = this.consentForm.getRawValue().consentStart;
    const consentStartDate = this.consentForm.getRawValue().consentStart;
    const consentEndDate = this.consentForm.getRawValue().consentExpiry;
    if (consentEndDate < consentStartDate) {
      const date = this.consentForm.getRawValue().consentStart;
      this.consentForm.controls['consentExpiry'].setValue(date);
    }
  }

  // setMinFIdate() {
  //   this.minFIDate = new Date();
  //   this.minFIDate.setFullYear(this.minFIDate.getFullYear() - 10);
  //   console.log("mindate:", this.minFIDate);
  // } //UNUESDE CODE

  // setMaxFIdate(){
  //   this.maxFIdate = new Date(this.consentForm.controls['consentExpiry'].value);
  //   console.log("maxdate:",this.maxFIdate);
  // }

  setFIrange(): FormGroup {
    return this.formBuilder.group({
      from: [null],
      to: [null]
    });
  }

  setDataLife(): FormGroup {
    return this.formBuilder.group({
      unit: [null],
      value: [null]
    });
  }

  setFrequency(): FormGroup {
    return this.formBuilder.group({
      unit: [null],
      value: [null]
    });
  }

  setDataFilter(): FormGroup {
    return this.formBuilder.group({
      type: [null],
      operator: [null],
      value: [null]
    });
  }

  get fiDataRange(): FormArray {
    return <FormArray>this.consentForm.get('FIDataRange');
  }

  get dataLife(): FormArray {
    return <FormArray>this.consentForm.get('DataLife');
  }

  get frequency(): FormArray {
    return <FormArray>this.consentForm.get('Frequency');
  }

  get dataFilter(): FormArray {
    return <FormArray>this.consentForm.get('DataFilter');
  }

  addDataFilter() {
    this.dataFilter.push(this.setDataFilter());
  }

  removeDataFilter(index: number) {
    this.dataFilter.removeAt(index);
  }

  raiseConsent() {
    this.isResults =true;
    const formValue = this.consentForm.getRawValue();
    console.log("Form values:",this.consentForm);
    const consentDetail = formValue;
    // consentDetail.DataConsumer = {
    //   "id": formValue.DataConsumer
    // }
    consentDetail.Customer = {
      "id": formValue.Customer
    }
    consentDetail.FIDataRange = formValue.FIDataRange[0];
    consentDetail.DataLife = formValue.DataLife[0];
    consentDetail.Frequency = formValue.Frequency[0];
    const dataToSend = {
      // ver: "1.0",
      // "timestamp": new Date(),
      // "txnid": this.txnid,
      "ConsentDetail": consentDetail
    }
    console.log("Form values:", JSON.stringify(dataToSend));
    
    this.createConsentSubscription = this.consentService.createConsent(this.sessionid, this.correlationid, dataToSend).subscribe((consentRes) => {
      this.isResults = false;
      console.log("successRedirectURL:", consentRes.data.successRedirectURL);
      this.snackbar.open("Consent raised successfully", 'Dismiss', {
        duration: 5000
      });
      this.router.navigateByUrl(consentRes.data.successRedirectURL);

    }, (error) => {
      console.log(error);
      this.isResults = false;
      // this.spinner.hide();
      // this.snackbar.open(error.errorMessage?.text ? error.errorMessage?.text : error.errorMessage?.message, 'Dismiss', {
      //   duration: 5000
      // });
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }

  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    input.value = inputValue.replace(/[^0-9]/g, '');
  }

}
