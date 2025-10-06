import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';
import { SendEmailComponent } from '../send-email/send-email.component';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';
import { SmsModalComponent } from 'src/app/models/sms-modal/sms-modal.component';

@Component({
  selector: 'app-consent-create',
  templateUrl: './consent-create.component.html',
  styleUrls: ['./consent-create.component.scss']
})
export class ConsentCreateComponent implements OnInit { 
  productInfo;
  consentMode;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isDesktopDevice: boolean = false;
  consentForm:FormGroup;
  @Output() consentInfo = new EventEmitter<string>();
  chipList = [];
  isAlredyCustomer:boolean = false;
  isValid = false;
  constentStyleData;
  defaultAAUrl;
  submit = false;
  startDate: Date;
  expiryDate: Date;
  dateRangeForm: FormGroup;
  customer_Id;
  tokenData ;
  send : boolean = true;
  productId;
  @Input() isopenDailog : boolean ;
  constructor(private fb:FormBuilder,private consentservice: ConsentService,
    private route: ActivatedRoute,
    private deviceService: DeviceDetectorService,
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private tokenService : GetTokenDataService,
    ) { }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    console.log("this.tokenData",this.tokenData)
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.consentForm  = this.fb.group({ 
    customerId: ['',Validators.minLength(10)],
      AAName: [''], 
      customer_ref:['']
    })
    this.dateRangeForm = this.formBuilder.group({
      dateRanges: this.formBuilder.array([])
    });
    console.log("this.consentForm",this.consentForm)
    this.route.queryParams
      .subscribe(params => {
        if (params['productId']) {
          this.getProductDetailsById(params['productId']);
          this.productId = params['productId']
        }
      })

    this.consentservice.getActiveAggregators().subscribe(res=>{
      this.consentMode = res.result.data
      console.log("agg",this.consentMode);
    })

    console.log("this.productInfo-",this.productInfo)
    this.productInfo.map(async (res)=>{
      res['consentStart'] = new Date().toISOString();  //  moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]').toString();
      res['consentExpiry'] = this.getConsentDate(res.consentDate,res.consentNumber) //.toString()
  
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

    // <----- COMMENT FOR DEFAULT AGGREGATOR ON ADDED PRODUCT ---- > 
    // this.consentservice.getDefaultAggregatorURL().subscribe((res) => {
    //   // console.log("response",res)
    //   console.log("--------------------------");
      
    //   const data = res.result.data;
    //   this.defaultAAUrl = data[0].base_url ? data[0].webview_url : ''
    //   console.log("this.defaultAAUrl",this.defaultAAUrl)
    // }, (error: any) => {
    //   console.log("error", error);
    // });
    // <---- END ---- > 

    this.validProduct()
    console.log("this.consentForm-",this.consentForm)
    this.appTheme();
  }
  openDialog() {
    const dialogRef = this.dialog.open(SmsModalComponent, {
      width: '500px',
      height: '30vh',
      disableClose: false
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.send != undefined) {
        console.log('Send status:', result.send);
        this.send = result.send
        this.sendSms();
      }
    });
  }
  getConsentDate(dateType,number) {
    const date = new Date();
    if(dateType === 'Days') {
      date.setDate(date.getDate() + Number(number));
    }else if(dateType === 'Week') {
      date.setDate(date.getDate() + (Number(number) * 7)); 
    }else if(dateType === 'Month') {
      date.setMonth(date.getMonth() + Number(number));  
    }else if(dateType === 'Year') {
      date.setFullYear(date.getFullYear() + Number(number));
    }
    return new Date(date).toISOString() // moment(date).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
  }


  // getFIDataRange(dateType,number, consnetExpiry) {
  //   const date = new Date(consnetExpiry);
  //   if(dateType === 'Days') {
  //     date.setDate(date.getDate() - Number(number));
  //   }else if(dateType === 'Week') {
  //     date.setDate(date.getDate() - (Number(number) * 7)); 
  //   }else if(dateType === 'Month') {
  //     date.setMonth(date.getMonth() - Number(number));  
  //   }else if(dateType === 'Year') {
  //     date.setFullYear(date.getFullYear() - Number(number));
  //   }
  //   return moment(date).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
  // } //UNUSED CODE

  showdetails(data) {
    data.hidden = !data.hidden;
  }

  removeChip(event) {
    this.chipList.map((res,index)=>{
      if(res === event) {
        this.chipList.splice(index,1);
      }
    })

    this.productInfo.map((product)=>{
      product.customer.map((val,index)=>{
        if(val === event) {
          product.customer.splice(index,1);
          product.image_url.splice(index,1);
          product.aggregator_id.splice(index,1);
        }
      })
    })  
    console.log("this.productInfo",this.productInfo)
    this.validProduct(); 
  }

  onSubmit() {
    console.log(this.consentForm)
    if(this.consentForm.invalid) {
      this.submit = true;
    }else {
      this.submit = false;
    }
    // if (this.consentForm.valid) {
    //   console.log('Form Submitted:', this.consentForm.value);
    // } else {
    //   console.log('Form is invalid');
    // }

    if(!this.submit) {
      const data = this.consentForm.get('customerId').value+this.consentForm.get('AAName').value
      console.log("data",data)
      const aaNameValue = this.consentForm.get('AAName').value;
      const customer_Ref = this.consentForm.get('customer_ref').value;
      if(!this.chipList.includes(data)) {
        this.isAlredyCustomer = false;
        this.chipList.push(data);
        this.productInfo.map((res)=>{
          console.log("Res---",res)
          if(!res.customer) {
            res['customer'] = []
            res['image_url'] = []
            res['aggregator_id'] = []
            res['customer_ref'] = ''
            res['product_id'] = ''
          }
          res['customer'].push(data)
          res['customer_ref'] = customer_Ref
          res['product_id'] = this.productId
          // const textAfterAtSymbol = aaNameValue.split('@')[1];
          const aggregatorId = this.consentMode.filter((res)=>{
            if(res.handle === aaNameValue) {
              return res.aggregator_id
            }
          })
          res['aggregator_id'].push(aggregatorId[0]?.aggregator_id);
          for(const i of this.consentMode){
            if(i.handle === aaNameValue){
              res['image_url'].push(i.image_url);
              break;
            }
          }
        })
        this.consentForm.reset();
        }else {
          this.isAlredyCustomer = true;
        }
        this.validProduct();
        console.log("productInfo-------------",this.productInfo)
    }
   
    }

   removeChipFromProduct(env,i) {
    console.log("env-----",env,i);
    this.productInfo[i].customer.map((val,index)=>{
        if(val === env) {
          this.productInfo[i].customer.splice(index,1);
          this.productInfo[i].image_url.splice(index,1);
          this.productInfo[i].aggregator_id.splice(index,1);
        }
      })
      let count = 0
      this.chipList.map(() => {
        this.productInfo.map((res)=>{
          res.customer.map((response)=>{
            if(response === env) {
              count++
            }
          })
        })
      })


      if(count === 0) {
        this.chipList.map((val,index) => { 
          if(val === env) {
            this.chipList.splice(index,1);
          }
        })
      }
      this.validProduct(); 
   }


   sendSms(){
     // SEND SMS 
     console.log("sendSms.send --->",this.send);
     
     if(this.send === true){
      this.customer_Id = this.productInfo[0].customer[0];
      const number = this.customer_Id.split('@')[0];
      this.customer_Id = number
      const group = this.tokenData.user_groups ? this.tokenData.user_groups : '';
      // const group = localStorage.getItem('user_groups') ? JSON.parse(localStorage.getItem('user_groups'))[0] : ''
      console.log("group--->",group);
      console.log("customer_Id --->",this.customer_Id);
      console.log("checkPermission('create-sms')--->",checkPermission('create-sms'));
      
      if(checkPermission('create-sms') ){
        const body = {
          "customer_id":this.customer_Id,
          "group": group
        }
  
      this.consentservice.postSMS(body).subscribe((res)=>{
        console.log("res------->",res)
        if(res) {
          console.log("res--->",res);
        }
      }, (error) => {
        console.error("Error while Sending SMS.", error);
      
      })
      }
    }
    
  //  END
  this.productInfo.map((res,index)=>{
    if(res.customer.length === 0 && !res.verified) {
      this.productInfo.splice(index,1)
    }
  })
  this.consentInfo.emit(this.productInfo);

   }

   next() {
    console.log("isopenDailog --->",this.isopenDailog);
    
    if(this.isopenDailog){
      this.openDialog();
    }
    else{
      this.sendSms(); 
    }
   }

   validProduct() {
    let count = 0
    this.productInfo.map((product)=>{
      if(product.verified && !product.customer.length) {
        count++
      }
    })  
    if(count > 0) {
      this.isValid = true;
    }else {
      this.isValid = false;
    }
    if(this.chipList.length > 0){
      this.isValid = true;
    }
    else{
      this.isValid = false;
    }
   }

   getProductDetailsById(id){
    this.consentservice.getProductDetailsByIdTokenless(id).subscribe(res=>{
      console.log("prod data",res);
      this.productInfo = res?.result?.data?.productDetail;
      this.productInfo.map((res)=>{
        res['consentStart'] = new Date().toISOString();  //  moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.SSS[Z]').toString();
        res['consentExpiry'] = this.getConsentDate(res.consentDate,res.consentNumber) //.toString()
    
        // res['consentExpiry'] = this.getConsentDate(res.consentDate,res.consentNumber).toString();
        // res['FIDataRange'] = {
        //   from: this.getFIDataRange(res.fiDate,res.fiNumber, this.getConsentDate(res.consentDate,res.consentNumber).toString()).toString(),
        //   to: this.getConsentDate(res.consentDate,res.consentNumber).toString()
        // }
        res['FIDataRange'] = {
          from: res.FIDataRangeFrom,
          to: res.FIDataRangeTo
        }
        // this.dateRangeForm.get('dateRanges').valueChanges.subscribe((dates: any[]) => { 
        //   const startDate = dates[index]?.startDate; 
        //   const endDate = dates[index]?.endDate; 
    
        //   if (startDate && endDate) {
        //     res['FIDataRange'] = {
        //       from: startDate,
        //       to: endDate
        //     };
        //   }
        // });
      })
      console.log("prod data---",this.productInfo);
    })
   }
   appTheme() {
    this.consentservice.appTheme.subscribe((res) => {
      this.constentStyleData = res
    })
  }

  openEmailPopup(){
    const dialogRef = this.dialog.open(SendEmailComponent, {
      width: '500px',
    });

    dialogRef.afterClosed().subscribe(() => {
     
    });
  }

  onInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const inputValue = input.value;
    input.value = inputValue.replace(/[^0-9]/g, '');
  }
  
  // user date range input 
  get dateRanges(): FormArray {
    return this.dateRangeForm.get('dateRanges') as FormArray;
    
  }

  onStartDateChange(event): void {
     this.startDate = event.value;
    console.log("startDate--->",event.value);
  }

  onEndDateChange(event,index): void {
    this.expiryDate = event.value;
    console.log("endDate--->",event);
    console.log("index--->",index);
    
    if (this.startDate && this.expiryDate) {
      // this.addDateRange(this.startDate, this.expiryDate,index);
      this.logDateRanges();
    }
    if (this.startDate && this.expiryDate) {
      this.updateFIDataRange(index, this.startDate, this.expiryDate);
    }
  }
  // addDateRange(startDate: Date, endDate: Date, index: number): void {
  //   const dateRangeFormArray = this.dateRangeForm.get('dateRanges') as FormArray;
  //   const dateRangeFormGroup = this.formBuilder.group({
  //     startDate: startDate,
  //     endDate: endDate
  //   });
  //   dateRangeFormArray.setControl(index, dateRangeFormGroup);
  // }
  logDateRanges(): void {
    console.log(this.dateRanges.value);
  }
  updateFIDataRange(index: number, startDate: Date, endDate: Date): void {
    if (this.productInfo && this.productInfo[index]) {
      this.productInfo[index]['FIDataRange'] = {
        from: startDate,
        to: endDate
      };
    }
  }
  checkPermission(permission: string): boolean {
    // console.log("Permission in landscape:",checkPermission(permission));
    return checkPermission(permission);
  }

  validateNumber(event: KeyboardEvent): void {
    const charCode = event.key.charCodeAt(0);
    // Block non-numeric input
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }
}

