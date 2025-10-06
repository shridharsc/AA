import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import { ConsentService } from 'src/app/service/consent.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-consent-form-generation',
  templateUrl: './consent-form-generation.component.html',
  styleUrls: ['./consent-form-generation.component.scss']
})
export class ConsentFormGenerationComponent implements OnInit {
  productInfo;
  consentMode= [];
  isMobile: boolean = false;
  isTablet: boolean = false;
  isDesktopDevice: boolean = false;
  consentForm: FormGroup;
  @Output() consentInfo = new EventEmitter<string>();
  chipList = [];
  isAlredyCustomer: boolean = false;
  isValid = false;
  constentStyleData;
  portrait;
  isPortrait: boolean = false;
  isLandscape: boolean = false;
  consentCreateForm: FormGroup;
  consent: FormArray;
  minFiDateRange;
  extractedValues;
  purposeCode= [];
  consentTypes = [];
  dateType = ['Days', 'Week', 'Month', 'Year'];
  fiTypes= [];
  selectedImageURL: string;
  dataFilterOperator = [];
  fetchType = ['ONETIME', 'PERIODIC'];
  frequencyUnit = ['HOUR', 'DAY', 'MONTH', 'YEAR', 'INF'];
  dataLifeUnits = ['DAY', 'MONTH', 'YEAR', 'INF'];
  dataFilterTypes = [
    {
      "value": "TRANSACTIONAMOUNT",
      "name": "TRANSACTION AMOUNT"
    },
    {
      "value": "TRANSACTIONTYPE",
      "name": "TRANSACTION TYPE"
    }
  ];
  isConsentForm: boolean = true;
  aggregators = []
  defaultAAUrl;
  masterDetails;
  submit = false;
  FiMaxDate;

  constructor(private fb: FormBuilder, private consentservice: ConsentService,
    private route: ActivatedRoute,
    private deviceService: DeviceDetectorService,
    private snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo()
    console.log("this.portrait", this.portrait);
    if (this.portrait) {
      if (this.portrait.orientation === 'portrait' && this.portrait.deviceType === "tablet") {
        this.isPortrait = true;
      } else if (this.portrait.orientation === 'landscape' && this.portrait.deviceType === "tablet") {
        this.isLandscape = true;
      }
    }
    this.route.queryParams
      .subscribe(params => {
        if (params['productId']) {
          this.isConsentForm = false;
        } else {
          this.isConsentForm = true;
        }
      })
    this.consentForm = this.fb.group({
      customerId: ['',Validators.minLength(10)],
      AAName: ['']
    })
    this.consentCreateForm = new FormGroup({
      consent: new FormArray([])
    });
    this.consentservice.getActiveAggregators().subscribe(res => {
      this.aggregators = res.result.data
      console.log("agg", this.aggregators);
    })

    //getAllMasterDetails
    this.consentservice.getAllMasterDetails().subscribe(res => {
      this.masterDetails = res.result.data;

      //purpose code
      this.purposeCode = this.masterDetails.purposeCodes;
      this.extractedValues = this.masterDetails.purposeCodes.map(item => {
        const parsedValue = JSON.parse(item.value);
        // console.log("parsedValue",parsedValue)
        return {
          code: parsedValue.code,
          refUri: parsedValue.refUri,
          text: parsedValue.text,
          Category: parsedValue.Category
        };
      });
      this.extractedValues.sort((a, b) => a.text.localeCompare(b.text));

      //consent modes
      this.consentMode = this.masterDetails.consentModes;
      this.consentMode.sort((a, b) => a.display.localeCompare(b.display));

      //consent types
      this.consentTypes = this.masterDetails.consentTypes;
      this.consentTypes.sort((a, b) => a.display.localeCompare(b.display))

      //FI types
      this.fiTypes = this.masterDetails.fiTypes;
      this.fiTypes.sort((a, b) => a.display.localeCompare(b.display))
      console.log("fiTypes---------------------", this.fiTypes)
      const selectedValue = "DEPOSIT";
      const selectedObject = this.fiTypes.find(item => item.value === selectedValue);

      if (selectedObject) {
        this.selectedImageURL = selectedObject.image_url;
      }

      //operator types
      this.dataFilterOperator = this.masterDetails.operators;
      this.dataFilterOperator.sort((a, b) => a.display.localeCompare(b.display));
    }, (error) => {
      console.log("error", error);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
    // this.consentservice.getAllPurposeCodes().subscribe((res) => {
    //   // console.log("response",res)
    //   this.purposeCode = res.result.data
    //   this.extractedValues = res.result.data.map(item => {
    //     const parsedValue = JSON.parse(item.value);
    //     // console.log("parsedValue",parsedValue)
    //     return {
    //       code: parsedValue.code,
    //       refUri: parsedValue.refUri,
    //       text: parsedValue.text,
    //       Category: parsedValue.Category
    //     };
    //   });
    //   this.extractedValues.sort((a, b) => a.text.localeCompare(b.text));
    // }, (error: any) => {
    //   console.log("error", error);
    // });
    // this.consentservice.getAllConsentModes().subscribe((res) => {
    //   this.consentMode = res.result.data;
    //   this.consentMode.sort((a, b) => a.display.localeCompare(b.display));
    // }, (error: any) => {
    //   console.log("error", error);
    // });
    // this.consentservice.getAllConsentTypes().subscribe((res) => {
    //   this.consentTypes = res.result.data;
    //   this.consentTypes.sort((a, b) => a.display.localeCompare(b.display))
    // }, (error: any) => {
    //   console.log("error", error);
    // });
    // this.consentservice.getAllFiTypes().subscribe((res) => {
    //   this.fiTypes = res.result.data;
    //   this.fiTypes.sort((a, b) => a.display.localeCompare(b.display))
    //   console.log("fiTypes---------------------", this.fiTypes)
    //   const selectedValue = "DEPOSIT";
    //   const selectedObject = this.fiTypes.find(item => item.value === selectedValue);

    //   if (selectedObject) {
    //     this.selectedImageURL = selectedObject.image_url;
    //   }
    // }, (error: any) => {
    //   console.log("error", error);
    // });
    // this.consentservice.getAllOperatorTypes().subscribe((res) => {
    //   // console.log("response",res)
    //   this.dataFilterOperator = res.result.data;
    //   this.dataFilterOperator.sort((a, b) => a.display.localeCompare(b.display));
    // }, (error: any) => {
    //   console.log("error", error);
    // });
    this.consentservice.getDefaultAggregatorURL().subscribe((res) => {
      // console.log("response",res)
      const data = res.result.data;
      this.defaultAAUrl = data[0].webview_url ? data[0].webview_url : ''
      console.log(" this.defaultAAUrl", this.defaultAAUrl)
    }, (error) => {
      console.log("error", error);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
    this.addItem();
    this.validProduct()
    console.log("this.consentCreateForm-", this.consentCreateForm)
    this.appTheme();
  }

  getConsentDate(dateType, number) {
    const date = new Date();
    if (dateType === 'Days') {
      date.setDate(date.getDate() + Number(number));
    } else if (dateType === 'Week') {
      date.setDate(date.getDate() + (Number(number) * 7));
    } else if (dateType === 'Month') {
      date.setMonth(date.getMonth() + Number(number));
    } else if (dateType === 'Year') {
      date.setFullYear(date.getFullYear() + Number(number));
    }
    return new Date(date).toISOString();  //moment(date).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
  }


  getFIDataRange(dateType, number, consnetExpiry) {
    const date = new Date(consnetExpiry);
    if (dateType === 'Days') {
      date.setDate(date.getDate() - Number(number));
    } else if (dateType === 'Week') {
      date.setDate(date.getDate() - (Number(number) * 7));
    } else if (dateType === 'Month') {
      date.setMonth(date.getMonth() - Number(number));
    } else if (dateType === 'Year') {
      date.setFullYear(date.getFullYear() - Number(number));
    }
    return moment(date).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
  }
  getFiDate(dateType, number) {
    const date = new Date()
    if (dateType === 'Days') {
      date.setDate(date.getDate() + Number(number));
    } else if (dateType === 'Week') {
      date.setDate(date.getDate() + (Number(number) * 7));
    } else if (dateType === 'Month') {
      date.setMonth(date.getMonth() + Number(number));
    } else if (dateType === 'Year') {
      date.setFullYear(date.getFullYear() + Number(number));
    }
    return date
  }
  showdetails(data) {
    data.hidden = !data.hidden;
  }

  get itemControls() {
    return this.consentCreateForm.get('consent') as FormArray;
  }

  removeChip(event) {
    this.chipList.map((res, index) => {
      if (res === event) {
        this.chipList.splice(index, 1);
      }
    })

    if (this.productInfo.length) {
      this.productInfo.map((product) => {
        if (product.customer) {
          product.customer.map((val, index) => {
            if (val === event) {
              product.customer.splice(index, 1);
              product.image_url.splice(index, 1);
              product.aggregator_id.splice(index, 1);
            }
          })
        }
      })
    }
    console.log("this.productInfo", this.productInfo)
    this.validProduct();
  }

  onSubmit() {
    if(this.consentForm.invalid) {
      this.submit = true;
    }else {
      this.submit = false;
    }
    console.log("consentCreateForm---", this.consentCreateForm)
    if(!this.submit) { 
      this.productInfo = this.consentCreateForm.value.consent;
      const data = this.consentForm.get('customerId').value + this.consentForm.get('AAName').value
      console.log("data", data)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const aaNameValue = this.consentForm.get('AAName').value;
      if (!this.chipList.includes(data)) {
        this.isAlredyCustomer = false;
        this.chipList.push(data);
        // this.productInfo.map((res)=>{
        //   console.log("Res---",res)
        //   if(!res.customer) {
        //     res['customer'] = []
        //     res['image_url'] = []
        //   }
        //   res['customer'].push(data)
        //   for(const i of this.aggregators){
        //     if(i.handle === aaNameValue){
        //       res['image_url'].push(i.image_url);
        //       break;
        //     }
        //   }
        // })
        this.consentForm.reset();
      } else {
        this.isAlredyCustomer = true;
      }
      this.validProduct();
      console.log("productInfo-------------", this.productInfo)
    }
  }

  removeChipFromProduct(env, i) {
    console.log("env-----", env, i);
    this.productInfo[i].customer.map((val, index) => {
      if (val === env) {
        this.productInfo[i].customer.splice(index, 1);
        this.productInfo[i].image_url.splice(index, 1);
        this.productInfo[i].aggregator_id.splice(index, 1);
      }
    })
    let count = 0
    this.chipList.map(() => {
      this.productInfo.map((res) => {
        res.customer.map((response) => {
          if (response === env) {
            count++
          }
        })
      })
    })


    if (count === 0) {
      this.chipList.map((val, index) => {
        if (val === env) {
          this.chipList.splice(index, 1);
        }
      })
    }
    this.validProduct();
  }


  next() {
    console.log("this.consentCreateForm.value.consent", this.consentCreateForm)
    if (this.isConsentForm) {
      this.productInfo = [];
      const consentCreateForm = this.consentCreateForm.value.consent;
      this.productInfo = consentCreateForm;
      this.chipList.map((data) => {
        this.productInfo.map((res) => {
          console.log("Res---", res)
          if (!res.customer) {
            res['customer'] = []
            res['image_url'] = []
            res['aggregator_id'] = []
          }
          if (!res.customer.includes(data)) {
            res['customer'].push(data)
            const textAfterAtSymbol = data.split('@')[1];
            const newtext = '@'+textAfterAtSymbol
            const aggregatorId = this.aggregators.filter((res)=>{
              console.log("res.handle",res.handle)
              console.log("newtext",newtext)
              if(res.handle === newtext) {
                return res.aggregator_id
              }
            })
            res['aggregator_id'].push(aggregatorId[0]?.aggregator_id);
            console.log("data---->", data)
            for (const i of this.aggregators) {

              if (data.includes(i.handle)) {
                res['image_url'].push(i.image_url);
                break;
              }
            }
          }
        })
      })
      console.log("this.productInfo123", this.productInfo)
      this.productInfo.map((res) => {
        res['consentStart'] = new Date().toISOString();  //  moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]').toString();
        res['consentExpiry'] = this.getConsentDate(res.consentDate,res.consentNumber) //.toString()

        // res['consentExpiry'] = this.getConsentDate(res.consentDate,res.consentNumber).toString();
        // res['FIDataRange'] = {
        //   from: this.getFIDataRange(res.fiDate,res.fiNumber, this.getConsentDate(res.consentDate,res.consentNumber).toString()).toString(),
        //   to: this.getConsentDate(res.consentDate,res.consentNumber).toString()
        // }
        res.FIDataRangeFrom = moment(res.fiDate).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]').toString()
        res.FIDataRangeTo = moment(res.fiNumber).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]').toString()
        res['FIDataRange'] = {
          from: res.FIDataRangeFrom,
          to: res.FIDataRangeTo
        }
        res['DataLife'] = {
          unit: res.dataLifeDate,
          value: res.dataLifeNumber
        }
        res['Frequency'] = {
          unit: res.freqType,
          value: res.freqValue
        }
        res['fiTypes'] = [res.fiTypes]
      })
    }
    console.log("this.productInfo", this.productInfo)
    this.productInfo.map((res, index) => {
      if (res.customer.length === 0 && !res.verified) {
        this.productInfo.splice(index, 1)
      }
    })
    this.consentInfo.emit(this.productInfo);
  }

  validProduct() {
    let count = 0
    this.productInfo = this.consentCreateForm.value.consent;
    this.productInfo.map((product) => {
      if (product.verified && !product.customer.length) {
        count++
      }
    })
    if (count > 0) {
      this.isValid = true;
    } else {
      this.isValid = false;
    }
    if (this.chipList.length > 0) {
      this.isValid = true;
    }
    else {
      this.isValid = false;
    }
  }

  removeDataFilter(index: number) {
    this.consent.removeAt(index);
  }

  getProductDetailsById(id) {
    this.consentservice.getProductDetailsById(id).subscribe(res => {
      console.log("prod data", res);
      this.productInfo = res?.result?.data?.productDetail;
      this.productInfo.map((res) => {
        res['consentStart'] = moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]').toString();

        res['consentExpiry'] = this.getConsentDate(res.consentDate, res.consentNumber).toString();

        // res['consentExpiry'] = this.getConsentDate(res.consentDate,res.consentNumber).toString();
        // res['FIDataRange'] = {
        //   from: this.getFIDataRange(res.fiDate,res.fiNumber, this.getConsentDate(res.consentDate,res.consentNumber).toString()).toString(),
        //   to: this.getConsentDate(res.consentDate,res.consentNumber).toString()
        // }
        res['FIDataRange'] = {
          from: res.FIDataRangeFrom,
          to: res.FIDataRangeTo
        }
      })
      console.log("prod data---", this.productInfo);
    },(error)=>{
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }
  appTheme() {
    this.consentservice.appTheme.subscribe((res) => {
      this.constentStyleData = res
    })
  }

  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    input.value = inputValue.replace(/[^0-9]/g, '');
  }

  setMinConsentDate() {
    for (let i = 0; i < this.consentCreateForm.value.consent.length; i++) {
      // to set consentStart and consentExpiry starts
      const nextDate = ((this.consentCreateForm.get('consent') as FormArray).at(i) as FormGroup).get('fiDate').value
      nextDate.setDate(nextDate.getDate());
      this.minFiDateRange = nextDate;
    }
  }
  getMinFiDate(index: number): Date {
    const fiDateControl = (this.consentCreateForm.get('consent') as FormArray).at(index).get('fiDate');
    return fiDateControl.value;
  }

  getMaxFiDate(index: number):Date {
    if(((this.consentCreateForm.get('consent') as FormArray).at(index) as FormGroup).get('consentDate').value && ((this.consentCreateForm.get('consent') as FormArray).at(index) as FormGroup).get('consentNumber').value) {
      const fimaxdate = this.getFiDate(
        ((this.consentCreateForm.get('consent') as FormArray).at(index) as FormGroup).get('consentDate').value,
        ((this.consentCreateForm.get('consent') as FormArray).at(index) as FormGroup).get('consentNumber').value
      );
      this.FiMaxDate =fimaxdate; 
      console.log("this.FiMaxDate--->",this.FiMaxDate)
      return this.FiMaxDate;
    }else {
      console.log("else--->",new Date())
      return new Date();
    }

  }
  getDataFilterFormArray(index: number) {
    return this.consent.at(index).get('DataFilter') as FormArray;
  }

  addDataFIlter(index: number) {
    this.getDataFilterFormArray(index).push(this.createDataFilter());
  }
  removeDataFilterArray(outerIndex: number, innerIndex: number) {
    const dataFilterArray = this.getDataFilterFormArray(outerIndex);
    dataFilterArray.removeAt(innerIndex);
  }
  createDataFilter(): FormGroup {
    return this.fb.group({
      type: ['', [Validators.required]],
      operator: ['', [Validators.required]],
      value: ['', [Validators.required]]
    })

  }
  addItem(): void {
    this.consent = this.consentCreateForm.get('consent') as FormArray;
    this.consent.push(this.createItem());
    this.addDataFIlter(this.consent.length - 1)
  }

  createItem(): FormGroup {
    return this.fb.group({
      consentStart: [''],
      consentExpiry: [''],
      fiTypes: ['', [Validators.required]],
      consentMode: ['', [Validators.required]],
      consentNumber: ['', [Validators.required]],
      consentDate: ['', [Validators.required]],
      consentTypes: ['', [Validators.required]],
      Purpose: ['', [Validators.required]],
      fiNumber: ['', [Validators.required]],
      fetchType: ['', [Validators.required]],
      fiDate: ['', [Validators.required]],
      dataLifeNumber: ['', [Validators.required]],
      dataLifeDate: ['', [Validators.required]],
      verified: [''],
      hidden: true,
      freqType: ['', [Validators.required]],
      freqValue: ['', [Validators.required]],
      FIDataRangeFrom: [''],
      FIDataRangeTo: [''],
      customer: [''],
      DataFilter: this.fb.array([])
    });
  }

}
