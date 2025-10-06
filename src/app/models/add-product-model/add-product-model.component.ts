import { Component, OnInit, } from '@angular/core';
import { FormGroup, FormControl, FormArray, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ConsentService } from 'src/app/service/consent.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import * as moment from 'moment';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { MatDialog } from '@angular/material/dialog';
import { SuccessModalComponent } from '../success-modal/success-modal.component';
import { ngxLightOptions } from 'ngx-light-carousel';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-add-product-model',
  templateUrl: './add-product-model.component.html',
  styleUrls: ['./add-product-model.component.scss']
})
export class AddProductModelComponent implements OnInit {
  productForm: FormGroup
  product: FormArray
  isSpinner: boolean = false;
  fiTypes = [];
  dateType = ['Days', 'Week', 'Month', 'Year']
  consentMode = [];
  consentTypes = [];
  fetchType = ['ONETIME', 'PERIODIC'];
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
  dataFilterOperator = [];
  purposeCode = [{}];
  dataLifeUnits = ['DAY', 'MONTH', 'YEAR', 'INF'];
  frequencyUnit = ['HOUR', 'DAY', 'MONTH', 'YEAR', 'INF'];
  updateData;
  previewItems = [];
  showProducts = false;
  valueDataType;
  valueNUmber: string;
  extractedValues;
  selectedValue;
  selectedPurpose;
  productId;
  editFlag: boolean = false;
  isLoggedin: boolean = false;
  selectedImageUR;
  draftPayloa;
  maxFiDateRange = new Date();
  minFiDateRange = new Date();
  draftFlag: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isPortrait: boolean = false;
  isLandscape: boolean = false;
  isDesktopDevice: boolean = false;
  portrait: import("ngx-device-detector").DeviceInfo;
  isFixed = false;
  isOpenNavbar:boolean = false;
  options: ngxLightOptions;
  option: ngxLightOptions;
  slides = [];
  isMobilePreview:boolean = true;
  isDesktopPreview:boolean = false;
  mobIndex = 1;
  desktopIndex = 1;
  FiMaxDate;
  tokenData;
  selectedImageURL;
  draftPayload;
  constentStyleData;
  constructor(private formBuilder: FormBuilder,
    private router: Router,
    private service: ConsentService,
    private snackbar: MatSnackBar,
    private route: ActivatedRoute,
    // private customKeycloakService: CustomKeycloakService,
    private dataService: DataSharingService,
    private deviceService: DeviceDetectorService,
    private dialog: MatDialog,
    private tokenService : GetTokenDataService,

    
  ) { 
    window.addEventListener('scroll', this.onScroll.bind(this));
  }

   ngOnInit() {
    this.tokenData = this.tokenService.getTokenData();
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo()
    if(this.portrait) {
    if(this.portrait.orientation === 'portrait' && this.portrait.deviceType === "tablet") {
    this.isPortrait = true;
    }
    else if(this.portrait.orientation === 'landscape' && this.portrait.deviceType === "tablet") {
      this.isLandscape = true;
      }
    }
    // this.dataService.showHeader(true, localStorage.getItem('username')) //<---
    this.dataService.showHeader(true, this.tokenData?.username);

    this.isLoggedin = true;
   
        this.productForm = new FormGroup({
          productName: new FormControl('', [Validators.required]),
          product: new FormArray([])
        });
        this.service.getAllConsentTypes().subscribe((res) => {
          this.consentTypes = res.result.data;
          this.consentTypes.sort((a, b) => a.display.localeCompare(b.display))
        }, (error) => {
          console.log("error", error);
        });
        this.service.getAllConsentModes().subscribe((res) => {
          this.consentMode = res.result.data;
          this.consentMode.sort((a, b) => a.display.localeCompare(b.display));
        }, (error) => {
          console.log("error", error);
        });
        this.service.getAllFiTypes().subscribe((res) => {
          this.fiTypes = res.result.data;
          this.fiTypes.sort((a, b) => a.display.localeCompare(b.display))
          const selectedValue = "DEPOSIT";
          const selectedObject = this.fiTypes.find(item => item.value === selectedValue);

          if (selectedObject) {
            this.selectedImageURL = selectedObject.image_url;
          }
        }, (error) => {
          console.log("error", error);
        });
        this.service.getAllOperatorTypes().subscribe((res) => {
          this.dataFilterOperator = res.result.data;
          this.dataFilterOperator.sort((a, b) => a.display.localeCompare(b.display));
        }, (error) => {
          console.log("error", error);
        });
        this.addItem()
        this.previewItems.push(this.itemControls.value[0]);
        this.itemControls.valueChanges.subscribe((values) => {
          this.previewItems = values;
        });
       
        this.service.getAllPurposeCodes().subscribe((res) => {
          this.purposeCode = res.result.data
          console.log("getAllPurposeCodes---->142")
          this.extractedValues = res.result.data.map(item => {
            const parsedValue = JSON.parse(item.value);
            return {
              code: parsedValue.code,
              refUri: parsedValue.refUri,
              text: parsedValue.text,
              Category: parsedValue.Category
            };
          });
          this.extractedValues.sort((a, b) => a.text.localeCompare(b.text));

          this.route.queryParams.subscribe(params => {
            if (params['product_id']) {
              this.productId = params['product_id']
              this.getProductDetailsById(params['product_id']);
              this.editFlag = true;
            }
          });
        }, (error) => {
          console.log("error", error);
        });

         
  
    const date = new Date();
    const nextDate = new Date()
    nextDate.setDate(nextDate.getDate() + 1);
    this.maxFiDateRange = date;
    this.minFiDateRange = nextDate;
    // this.appTheme()
    this.service.branding.subscribe((res)=>{ 
      console.log("res---->",res)
      if(res === 'void') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
    })

    this.options = {
      animation: {
        animationClass: 'transition',
        animationTime: 500,
      },
      swipe: {
        swipeable: true,
        swipeVelocity: .004,
      },
      drag: {
        draggable: true,
        dragMany: true,
      },
      scroll: {
        numberToScroll: 0
      },
      arrows: true,
      infinite: false,
      breakpoints: [
        
        {
          width: 99999,
          number: 1,
        },
      ]
    }
    this.option =  {
      animation: {
        animationClass: 'transition',
        animationTime: 500,
      },
      swipe: {
        swipeable: true,
        swipeVelocity: .004,
      },
      drag: {
        draggable: true,
        dragMany: true,
      },
      scroll: {
        numberToScroll: 0
      },
      arrows: true,
      infinite: false,
      
      breakpoints: [
      
        {
          width: 99999,
          number: 1,
        },
      ]
    }
    this.slides = [
      {
        title: 'For a New Colombian Dream',
        url: 'https://url',
        image: `https://comgo3-static-assets.s3.eu-central-1.amazonaws.com/Vid (6).png`,
      },
      {
        title: 'Lorem ipsum dolor sit amet, consectetur adipiscing',
        url: 'https://url',
        image: `https://comgo3-static-assets.s3.eu-central-1.amazonaws.com/Vid (7).png`,
      },
      {
        title: 'Class aptent taciti sociosqu ad litora torquent',
        url: 'https://url',
        image: `https://comgo3-static-assets.s3.eu-central-1.amazonaws.com/Vid (8).png`,
      },
      {
        title: 'Class aptent taciti sociosqu ad litora torquent',
        url: 'https://url',
        image: `https://comgo3-static-assets.s3.eu-central-1.amazonaws.com/Vid (8).png`,
      },
      {
        title: 'Vivamus dignissim euismod',
        url: 'https://url',
        image: `https://comgo3-static-assets.s3.eu-central-1.amazonaws.com/Vid (9).png`,
      },
      {
        title: 'Lorem ipsum dolor sit amet, consectetur adipiscing',
        url: 'https://url',
        image: `/assets/Vid (7).png`,
      },
      {
        title: 'Class aptent taciti sociosqu ad litora torquent',
        url: 'https://url',
        image: `/assets/Vid (8).png`,
      },
      {
        title: 'Vivamus dignissim euismod',
        url: 'https://url',
        image: `/assets/Vid (9).png`,
      }
    ];
  }

  createItem(): FormGroup {
    return this.formBuilder.group({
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
      DataFilter: this.formBuilder.array([])
    });
  }


  addItem(): void {
    this.product = this.productForm.get('product') as FormArray;
    this.product.push(this.createItem());
    this.addDataFIlter(this.product.length - 1)
  }

  get itemControls() {
    return this.productForm.get('product') as FormArray;
  }

  removeDataFilter(index: number) {
    this.product.removeAt(index);
  }


  getDataFilterFormArray(index: number) {
    return this.product.at(index).get('DataFilter') as FormArray;
  }

  addDataFIlter(index: number) {
    this.getDataFilterFormArray(index).push(this.createDataFilter());
  }
  removeDataFilterArray(outerIndex: number, innerIndex: number) {
    const dataFilterArray = this.getDataFilterFormArray(outerIndex);
    dataFilterArray.removeAt(innerIndex);
  }
  createDataFilter(): FormGroup {
    return this.formBuilder.group({
      type: ['', [Validators.required]],
      operator: ['', [Validators.required]],
      value: ['', [Validators.required]]
    })

  }

  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    input.value = inputValue.replace(/[^0-9]/g, '');
  }

  getConsentDate(dateType, number) {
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

  onSubmit() {
    this.isSpinner = true;
    const today = moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
    for (let i = 0; i < this.productForm.value.product.length; i++) {
      // to set consentStart and consentExpiry starts
      const consentExpiry = this.getConsentDate(
        ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('consentDate').value,
        ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('consentNumber').value
      );
      ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('consentExpiry').setValue(consentExpiry);
      ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('consentStart').setValue(today);
      // to set consentStart and consentExpiry ends
      // to set fiDataRangeFrom and fiDataRangeTo starts
      // var FIDataRangeFrom = this.getFIDataRange(
      //   ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('fiDate').value,
      //   ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('fiNumber').value,
      //   ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('consentExpiry').value
      // );
      ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('FIDataRangeFrom').setValue(moment(((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('fiDate').value).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'));
      ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('FIDataRangeTo').setValue(moment(((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('fiNumber').value).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'));
      // to set fiDataRangeFrom and fiDataRangeTo ends
    }
    this.productForm.value.product.map((res) => {
      
      res['fiTypes'] = [res.fiTypes]
      res['DataLife'] = {
        "unit": res.dataLifeDate,
        "value": res.dataLifeNumber
      }
      res['Frequency'] = {
        "unit": res.freqType,
        "value": res.freqValue
      }
      res['FIDataRange'] = {
        "from": res.FIDataRangeFrom,
        "to": res.FIDataRangeTo
      }
    })
    const payload = {
      "productName": this.productForm.value.productName,
      "ConsentDetail": this.productForm.value.product,
      "status": 'ACTIVE'
    }
    this.service.addProduct(payload).subscribe(() => {
      this.isSpinner = false;
      this.dialog.open(SuccessModalComponent,{
        width: '500px',
        height: '45vh',
        disableClose: true
      })
     
    }, (error) => {
      console.log("error", error);
      this.isSpinner = false;
      
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }
  saveDraft() {
    this.isSpinner = true;
    console.log("submit", this.productForm.value)
    this.productForm.value.product.map((res) => {
      res['fiTypes'] = [res.fiTypes]
      res['DataLife'] = {
        "unit": res.dataLifeDate,
        "value": res.dataLifeNumber
      }
      res['Frequency'] = {
        "unit": res.freqType,
        "value": res.freqValue
      }
      res['FIDataRange'] = {
        "from": res.FIDataRangeFrom,
        "to": res.FIDataRangeTo
      }
    })
    if (this.productId) {
      this.draftPayload = {
        "productName": this.productForm.value.productName,
        "ConsentDetail": this.productForm.value.product,
        "status": 'INACTIVE',
        "product_id": this.productId
      }
    }
    else {
      this.draftPayload = {
        "productName": this.productForm.value.productName,
        "ConsentDetail": this.productForm.value.product,
        "status": 'INACTIVE'
      }
    }
    console.log("draft", this.draftPayload)
    this.service.draftProduct(this.draftPayload).subscribe(() => {
      this.isSpinner = false;
      this.router.navigate(['fiu/products']);
      this.snackbar.open('Product saved as draft', 'Dismiss', {
        duration: 5000
      });
    }, (error) => {
      console.log("error", error);
      this.isSpinner = false;
      
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    });
  }
  onEdit() {
    this.isSpinner = true;
    this.productForm.value.product.map((res) => {
      
      res['fiTypes'] = [res.fiTypes]
      res['DataLife'] = {
        "unit": res.dataLifeDate,
        "value": res.dataLifeNumber
      }
      res['Frequency'] = {
        "unit": res.freqType,
        "value": res.freqValue
      }
      res.FIDataRangeFrom = moment(res.fiDate).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
      res.FIDataRangeTo = moment(res.fiNumber).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
      res['FIDataRange'] = {
        "from": res.FIDataRangeFrom,
        "to": res.FIDataRangeTo
      }
    })
    const payload = {
      "ConsentDetail": this.productForm.value.product,
      "productName": this.productForm.value.productName,
      "status": 'ACTIVE'
    }
    this.service.updateProduct(payload, this.productId).subscribe(() => {
      this.isSpinner = false;
      this.router.navigate(['fiu/products']);
      this.snackbar.open('Product updated successfully', 'Dismiss', {
        duration: 5000
      });
    }, (error) => {
      console.log("error", error);
      this.isSpinner = false;
     
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })

  }

  getProductDetailsById(id) {
    this.service.getProductDetailsById(id).subscribe(res => {
      console.log("prodData", res);
      console.log("getProductDetailsById---->537")
      this.productForm.get('productName').setValue(res.result.data.productName)
      if (res.result.data.status == "ACTIVE") {
        this.draftFlag = true;
      }
      const productDetailArray = this.productForm.get('product') as FormArray;
      // Clear existing FormArray elements
      while (productDetailArray.length !== 0) {
        productDetailArray.removeAt(0);
      }

      res.result.data.productDetail.forEach((detail) => {
        const detailFormGroup = this.createItem(); // Create a FormGroup for each detail
        console.log("PURPOSE ISSUE : 548",this.extractedValues?.find(value => value.code === detail.Purpose?.code));
        console.log("DETAILFORMGROUP : 551 ",detailFormGroup);
        
        // Map data from API response to FormGroup controls
        detailFormGroup.patchValue({
          consentStart: detail.consentStart,
          consentExpiry: detail.consentExpiry,
          fiTypes: detail.fiTypes[0], // Assuming it's a single value, adjust as needed
          consentMode: detail.consentMode,
          consentNumber: detail.consentNumber,
          consentDate: detail.consentDate,
          consentTypes: detail.consentTypes,
          // Purpose: detail.Purpose,
          Purpose: this.extractedValues?.find(value => value.code === detail.Purpose?.code),
          fiNumber: detail.fiNumber,
          fetchType: detail.fetchType,
          fiDate: detail.fiDate,
          dataLifeNumber: detail.DataLife.value,
          dataLifeDate: detail.DataLife.unit,
          verified: detail.verified,
          hidden: detail.hidden,
          freqType: detail.Frequency.unit,
          freqValue: detail.Frequency.value,
          FIDataRangeFrom: detail.FIDataRange.from,
          FIDataRangeTo: detail.FIDataRange.to,
        });
        console.log("PURPOSE ISSUE : 576",this.extractedValues?.find(value => value.code === detail.Purpose?.code));
        console.log("DETAILFORMGROUP : 577 ",detailFormGroup);

        const dataFilterFormArray = detailFormGroup.get('DataFilter') as FormArray;
        while (dataFilterFormArray.length !== 0) {
          dataFilterFormArray.removeAt(0);
        }
        detail.DataFilter.forEach(filter => {
          const filterFormGroup = this.formBuilder.group({
            type: [filter.type, Validators.required],
            operator: [filter.operator, Validators.required],
            value: [filter.value, Validators.required]
          });
          dataFilterFormArray.push(filterFormGroup);
        });

        productDetailArray.push(detailFormGroup); // Add FormGroup to FormArray
      });

      const apiValues = res.result.data.productDetail.map(detail => detail.Purpose);
      console.log("apiValues : 590",apiValues);
      
      this.combineValuesWithExisting(apiValues);
    })
  }

  combineValuesWithExisting(apiValues) {
    apiValues.forEach(apiValue => {
      if (apiValue && apiValue.code) { // Check if apiValue and its code property exist
        const existingValueIndex = this.extractedValues?.findIndex(val => val.code === apiValue.code);
        if (existingValueIndex === -1) {
          this.extractedValues.push(apiValue);
        }
      }
    });
  }
  back() {
    this.router.navigate(['fiu/products']);
  }
  setMinConsentDate() {
    for (let i = 0; i < this.productForm.value.product.length; i++) {
      // to set consentStart and consentExpiry starts
      const nextDate = ((this.productForm.get('product') as FormArray).at(i) as FormGroup).get('fiDate').value
      nextDate.setDate(nextDate.getDate());
      this.minFiDateRange = nextDate;      
    }
  }

  getMinFiDate(index: number): Date {
    const fiDateControl = (this.productForm.get('product') as FormArray).at(index).get('fiDate');
    return fiDateControl.value;
  }

  getMaxFiDate(index: number):Date {
    if(((this.productForm.get('product') as FormArray).at(index) as FormGroup).get('consentDate').value && ((this.productForm.get('product') as FormArray).at(index) as FormGroup).get('consentNumber').value) {
      const fimaxdate = this.getFiDate(
        ((this.productForm.get('product') as FormArray).at(index) as FormGroup).get('consentDate').value,
        ((this.productForm.get('product') as FormArray).at(index) as FormGroup).get('consentNumber').value
      );
      this.FiMaxDate =fimaxdate; 
      return this.FiMaxDate;
    }else {
      return new Date();
    }

  }

  onScroll() {
    const scrollPosition = window.scrollY;
    const halfScreenHeight = 126;
    this.isFixed = scrollPosition > halfScreenHeight;
  }

  showCarousal(type) {
    if(type=== 'mobile') {
      this.isMobilePreview = true;
      this.isDesktopPreview = false
    }else {
      this.isMobilePreview = false;
      this.isDesktopPreview = true;
    }
  }
  DecrementFun() {
    if(this.isMobilePreview === true){
      if (this.mobIndex > 1) {
        this.mobIndex = this.mobIndex - 1;
      }
    }
    if(this.isDesktopPreview === true){
      if (this.desktopIndex > 1) {
        this.desktopIndex = this.desktopIndex - 1;
      }
    }
   
  }
  IncrementFun() {
    if(this.isMobilePreview === true){
      if (this.mobIndex < 3) {
        this.mobIndex = this.mobIndex + 1;
      }
    }
    if(this.isDesktopPreview === true){
      if(this.desktopIndex < 3) {
        this.desktopIndex = this.desktopIndex + 1;
      }
    }
    
  }

  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }
}
