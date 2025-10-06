import { Component, OnInit } from '@angular/core';
// import { FormBuilder } from '@angular/forms';
import { ConsentService } from 'src/app/service/consent.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-consent-generation',
  templateUrl: './consent-generation.component.html',
  styleUrls: ['./consent-generation.component.scss']
})
export class ConsentGenerationComponent implements OnInit {
  selectedIndex = 0;
  chipList = [];
  isTabGroupDisabled:boolean = true;
  isSpinner:boolean = false;
  isActive = 0;
  parentProductInfo =[];
  sessionid: string;
  correlationid: string;
  authToken: string;
  consentList= [];
  constentStyleData;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isDesktopDevice: boolean = false;
  isConsentForm: boolean = true;
  countdown: number = 10; // Initial countdown time in seconds
  interval;
  uuid: string; // Holds the currently selected UUID
  group:string;
  consentHandle = [];
  consentResponse;
  imageLink;
  copied :string = 'Copy';
  isopenDailog : boolean = false;
  tokenData;
  constructor(private consentservice: ConsentService,private snackbar: MatSnackBar,
    private route: ActivatedRoute,
    // private router: Router,
    private deviceService: DeviceDetectorService,
    private tokenService : GetTokenDataService

    ) { }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    
       this.route.queryParams.subscribe(params => {
        console.log("params['productId']",params)
        if(!params['productId']) {
          this.isConsentForm = true;
        }else{
          this.isConsentForm = false;
        }
      });

      this.tokenData = this.tokenService.getTokenData();
      console.log("this.tokenData",this.tokenData)
      this.group = this.tokenData.user_groups? this.tokenData.user_groups : '';
      console.log("this.group",this.group)
      if(this.group) {
        this.consentservice.getAppearanceByGroup(this.group).subscribe((res)=>{
          console.log("res",res);
          this.constentStyleData = res?.result?.data[0]?.branding_config;
          console.log("this.constentStyleData",this.constentStyleData);
          this.imageLink = res?.result?.data[0]?.branding_config.imageLink
          if (res?.result?.data[0]?.branding_config.body) {
            res.result.data[0].branding_config.body["imageLink"] = this.imageLink;
          }
          window.localStorage.setItem('theme',JSON.stringify(res?.result?.data[0]?.branding_config))
          this.consentservice.appTheme.next(res?.result?.data[0]?.branding_config)
        })
      }
  }
  approveFunc(event){
    console.log("event----",event)
    if(event){
      this.next()
    }
  }
  next() {
    this.selectedIndex = this.selectedIndex + 1;
    if(this.selectedIndex === 2) {
      this.isSpinner = true;
      this.parentProductInfo =  this.parentProductInfo.map((res) => {
        // delete res.image_url
        const data = {
          "ConsentDetail": res
        }
        return data
      })
      console.log("this.parentProductInfo--->",this.parentProductInfo)
      const newArray = this.parentProductInfo.map(({ ConsentDetail, ...rest }) => {
        const {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          Purpose: { id, ...restPurpose },
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          consentNumber,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          consentDate,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          fiNumber,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          fiDate,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          dataLifeNumber,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          dataLifeDate,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          hidden,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          freqType,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          freqValue,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          FIDataRangeFrom,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          FIDataRangeTo,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          verified,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          customer,
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          image_url,
          ...updatedConsentDetail
        } = ConsentDetail;
      
        return {
          ConsentDetail: {
            ...updatedConsentDetail,
            Purpose: {
              ...restPurpose
            }
          },
          ...rest
        };
      });
      
      console.log(newArray);
     

    
      this.consentservice.createConsent(this.sessionid, this.correlationid,newArray).subscribe(res=>{
        if(res) {
          
          console.log("res",res)
          for (let i = 0; i < res.data.length; i++) {
            this.consentHandle.push(res.data[i].data.ConsentHandle);
          }
        
          this.consentResponse = res.data[0]?.data;
          this.isSpinner = false;
          // this.snackbar.open(res.message, 'Dismiss', {
          //   duration: 5000
          // });
          const element = document.getElementById('mat-tab-label-0-2');
          if(element) {
              element.style.background = '#54CB6E';
              element.style.color = '#54CB6E';
          }
          if(res?.data[0]?.data?.AARedirectURL) {
            this.interval = setInterval(() => {
              this.countdown--;
              if (this.countdown <= 0) {
                clearInterval(this.interval);
                console.log("endInterval---->",this.interval)
                window.open(res?.data[0]?.data?.AARedirectURL,'_self')
              }
            }, 1000);
          }else {
            this.interval = setInterval(() => {
              this.countdown--;
              if (this.countdown <= 0) {
                clearInterval(this.interval);
                console.log("endInterval---->",this.interval)
                console.log("sucessurl ---->",res?.data[0]?.data?.successRedirectURL);
                
                window.open(res?.data[0]?.data?.successRedirectURL,'_self')
              }
            }, 1000);
          } 
        }
      },(error)=>{
        this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
          duration: 5000
        });
        this.selectedIndex = 1;
        this.parentProductInfo = this.consentList;
      })
     
    }
  }


  backFunc(event){
    if(event){
      this.back()
    }
    this.isopenDailog = true;
  }

  back() {
    this.selectedIndex = this.selectedIndex - 1;
    if(this.isActive === 0 && !this.parentProductInfo) {
      const element = document.getElementById('mat-tab-label-0-0');
      if(element) element.style.backgroundColor = '#1D1B4B';
    }
  }

  onTabSelectionChange(env) {
    this.isActive = env - 1; 
    if(this.isActive === 0) {
      const element = document.getElementById('mat-tab-label-0-0');
      const el = document.getElementsByClassName('mdc-tab-indicator')
      if(el) element.style.color = '#54CB6E';
      if(element) element.style.backgroundColor = '#54CB6E';
    }else if(this.isActive === 1) {
      const element = document.getElementById('mat-tab-label-0-1');
      const el = document.getElementsByClassName('mdc-tab-indicator')
      if(el) element.style.color = '#54CB6E';
      if(element) element.style.backgroundColor = '#54CB6E';
    }
  }

  productInfos(env?) {
    const newInfo = [...env]

    this.consentList = newInfo?.reduce((result, item) => {
      const transformedItems = item.customer?.map((customerId,index) => ({
        ...item,
        Customer: {
          "id": customerId
        },
        image_url: item.image_url[index],
        aggregator_id: item.aggregator_id[index]
      }));
      return [...result, ...transformedItems];
    }, []);
    this.parentProductInfo = this.consentList;
    console.log(" this.UpdatedProduct", this.parentProductInfo)
    this.selectedIndex = this.selectedIndex + 1;
  }
 
   // Function to set the value to be copied
   copyUUID(uuid: string) {
    console.log("uuid---->",uuid)
    this.copied= 'Copied!'
    this.uuid = uuid;

    setTimeout(() => {
      this.copied = 'Copy';
    }, 5000); 
  }

}
