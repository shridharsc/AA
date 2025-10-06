import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { Subscription } from 'rxjs';
import { CustomKeycloakService } from 'src/app/core/services/custom-keycloak.service';
import { UserService } from 'src/app/core/services/user.service';
import { ImageCropModelComponent } from 'src/app/models/image-crop-model/image-crop-model.component';
import { ConsentService } from 'src/app/service/consent.service';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { checkPermission } from "src/app/middleware/permission";
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-branding',
  templateUrl: './branding.component.html',
  styleUrls: ['./branding.component.scss']
})
export class BrandingComponent implements OnInit, AfterViewInit {
  url;
  brandingForm;
  fileName;
  backgroundImage;
  bckgrndImgUrl;
  @ViewChild('iframe',{ static: false }) iframe: ElementRef;
  postBrandingDataSubscription: Subscription;
  isLoggedin: boolean = false;
  constentStyleData;
  isDesktopView:boolean;
  selectedFile: File | undefined;
  selectTheme:string[] = ['Yes','No']
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false; 
  portrait;
  isPortrait: boolean = false;
  isLandscape: boolean = false;
  isIframePotrait: boolean = false;
  isIframeipadAir: boolean = false;
  innerWidth;
  isDesktopIframe: boolean = false;
  isFixed = false;
  isOpenNavbar:boolean = false;
  previewItems = [
    {
      "consentStart": "2023-11-29T14:52:32.930Z",
      "consentExpiry": "2024-11-29T14:52:32.934Z",
      "fiTypes": [
          "DEPOSIT"
      ],
      "consentMode": "VIEW",
      "consentNumber": 1,
      "consentDate": "Month",
      "consentTypes": [
          "PROFILE",
          "SUMMARY",
          "TRANSACTIONS"
      ],
      "Purpose": {
          "code": "103",
          "refUri": "https://api.rebit.org.in/aa/purpose/103.xml",
          "text": "Aggregated statement",
          "Category": {
              "type": "Financial Reporting"
          }
      },
      "fiNumber": "2023-12-21T18:30:00.000Z",
      "fetchType": "ONETIME",
      "fiDate": "2023-05-31T18:30:00.000Z",
      "dataLifeNumber": 0,
      "dataLifeDate": "MONTH",
      "verified": "",
      "hidden": true,
      "freqType": "MONTH",
      "freqValue": 1,
      "FIDataRangeFrom": "2023-06-01T00:00:00.000Z",
      "FIDataRangeTo": "2023-12-22T00:00:00.000Z",
      "DataFilter": [
          {
              "type": "TRANSACTIONAMOUNT",
              "operator": "=",
              "value": "100000"
          }
      ],
      "DataLife": {
          "unit": "MONTH",
          "value": 0
      },
      "Frequency": {
          "unit": "MONTH",
          "value": 1
      },
      "FIDataRange": {
          "from": "2023-06-01T00:00:00.000Z",
          "to": "2023-12-22T00:00:00.000Z"
      }
  }
  ];
  chooseGroup;
  group;
  appearanceData;
  // relmRole = localStorage.getItem('roles');
  relmRole;

  nonAdmin:boolean = false;
  appearance = true;
  tokenData;
  constructor(private fb:FormBuilder,
    private dialog: MatDialog,
    private router: Router,
    private customKeycloakService: CustomKeycloakService,
    private dataService : DataSharingService,
    private consentService: ConsentService,
    private snackbar: MatSnackBar,
    private userService: UserService,
    private deviceService: DeviceDetectorService,
    private route: ActivatedRoute,
    private tokenService : GetTokenDataService
    ) {
      window.addEventListener('scroll', this.onScroll.bind(this));
     }

  ngOnInit(): void {
    this.tokenData = this.tokenService.getTokenData();
    this.relmRole = this.tokenService.getRole();
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo();
    this.innerWidth = window.innerWidth;
    console.log("innerWidth",innerWidth)
    if(this.innerWidth === 1180) {
      this.isIframeipadAir = true;
    }
    if(this.portrait && !this.isDesktopDevice) {
      if(this.portrait.orientation === 'portrait') {
        this.isPortrait = true;
      }
      if(this.portrait.orientation === 'landscape') {
        this.isLandscape = true;
      }
    }
    console.log("potrate",this.isPortrait)
      this.isLoggedin = true;
   
        this.brandingForm = this.fb.group({
          // fontsFamily: '',
          primaryColor: '',
          // accentColor:'',
          headertextColor:'',
          textColor:'',
          // navbarColor:'',
          // navbarSubmenuColor:'',
          BackgroundColorOne:'',
          // BackgroundColorTwo:'',
          imageLink:'',
          defaultTheme:'',
          chooseGroup:''
      });
      if(!this.relmRole.includes('realm-admin')){ 
        this.group = this.tokenData.user_groups? this.tokenData.user_groups : '';
        // this.group = localStorage.getItem('user_groups') ? JSON.parse(localStorage.getItem('user_groups'))[0] : ''
        this.getApperanceByGroup() 
        this.nonAdmin = true;
        this.brandingForm.get('chooseGroup').disable()
      }
      this.getClients();
  
    this.isDesktopView = window.innerWidth >= 768;
    // this.constentStyleData = window.localStorage.getItem('theme') ? JSON.parse(window.localStorage.getItem('theme')) : '';
    // this.dataService.showHeader(true,localStorage.getItem('username')) //<---
    this.dataService.showHeader(true,this.tokenData?.username);


    this.consentService.branding.subscribe((res)=>{
      if(res === 'open') {
        this.isOpenNavbar = true;
      }else {
        this.isOpenNavbar = false;
      }
      if(res=== 'open' && this.portrait.orientation === 'landscape') {
        this.isIframePotrait = true;
      }else {
        this.isIframePotrait = false;
      }
      if(res != '' && res !== 'open' && this.isDesktopDevice) {
          this.isDesktopIframe = false;
          console.log("else-->",this.isDesktopIframe)
      }
      if(res === 'open' && this.isDesktopDevice) {
        this.isDesktopIframe = true;
      }
    })
    this.getAllGroup()
    this.route.queryParams
      .subscribe(params => {
        if (params['group']) {
          this.group = params['group'];
          this.getApperanceByGroup()
        }
      });
    if(!this.group || !this.appearanceData) {
      this.brandingForm.get('defaultTheme').setValue('Yes')
      this.selectDefaultTheme()
    }
  }

  getAllGroup() {
    this.userService.getAllGroups().subscribe((res)=>{
      this.chooseGroup = res?.result?.data;
    },
    (err)=>{
      console.log("err",err)
    }
    )
  }

  getApperanceByGroup() {
    this.consentService.getAppearanceByGroup(this.group).subscribe((res)=>{
      this.appearanceData = res.result.data[0]
      this.bckgrndImgUrl = this.appearanceData.branding_config.imageLink
      this.brandingForm.get('BackgroundColorOne').setValue(this.appearanceData.branding_config?.body.BackgroundColorOne ? this.appearanceData.branding_config?.body.BackgroundColorOne : null)
      this.brandingForm.get('primaryColor').setValue(this.appearanceData.branding_config?.body.primaryColor ? this.appearanceData.branding_config?.body.primaryColor : null)
      this.brandingForm.get('textColor').setValue(this.appearanceData.branding_config?.body.textColor ? this.appearanceData.branding_config?.body.textColor : null)
      this.brandingForm.get('defaultTheme').setValue(this.appearanceData.branding_config?.body.defaultTheme ? this.appearanceData.branding_config?.body.defaultTheme : null)
      this.brandingForm?.get('chooseGroup').setValue(this.appearanceData.group ? this.appearanceData.group : this.group)
      this.brandingForm?.get('headertextColor').setValue(this.appearanceData.branding_config?.body.headertextColor ? this.appearanceData.branding_config?.body.headertextColor : null)
      console.log("this.brandingForm--->",this.brandingForm)
    })
    this.brandingForm?.get('chooseGroup').setValue(this.group)
    this.brandingForm.get('chooseGroup').disable()
  }

  getClients() {
    const realm = this.customKeycloakService.getRealmFromDomain();
    this.userService.getRealmClients(realm).subscribe((res) => {
      const clientList = res
      for (let i = 0; i < clientList.length; i++) {
        if (clientList[i].clientId === 'angular') {
          const angularClientId = clientList[i].id;
          localStorage.setItem('angularClientId', angularClientId);
          break;
        }
      }
    })
  }

  ngAfterViewInit(): void {
    if (this.iframe && this.iframe.nativeElement) {
      this.iframe.nativeElement.style.pointerEvents = 'none';
    }
  }

  addFile(event) {
    if (event.target.files[0].type.startsWith("image")) {
      if (event.target.files && event.target.files[0]) {
        this.openImageCropModal(event);
        const reader = new FileReader();

        reader.readAsDataURL(event.target.files[0]); // read file as data url
        reader.onload = () => {
      
        };
      }
      this.backgroundImage = event.target.files[0];
    }
  }

  clear() {
    if(!this.nonAdmin) {
      this.router.navigate(['/fiu/appearance']);
    }
  }

  updateBranding() {
    this.brandingForm.get('defaultTheme').setValue('')
    
  }

  openImageCropModal(event) {
    const dialogRef = this.dialog.open(ImageCropModelComponent, {
      width: '1400px',
      height: '525px',
      data: {
        type: 'projectBanner',
        imageEvent: event
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.backgroundImage = result.imageFile;
        this.selectedFile = result.imageFile
        this.bckgrndImgUrl = result.imageurl;
        this.fileName = this.backgroundImage.name;
        const imageLink = URL.createObjectURL(this.backgroundImage);
        this.brandingForm.get('imageLink').setValue(imageLink);
     
      }
    });
  }

  saveBrandingData() {

     const formData = new FormData();
     if(this.selectedFile) {
      formData.append('image', this.selectedFile);
     }
     formData.append('payload', JSON.stringify(this.brandingForm.value));
     this.postBrandingDataSubscription = this.consentService.updateAppearance(this.appearanceData.config_id,formData,this.brandingForm?.get('chooseGroup').value).subscribe((result)=>{
          this.snackbar.open(result.message, 'Dismiss', {
            duration: 5000
          });
     
          if(!this.nonAdmin) {
            this.router.navigate(['/fiu/appearance']);
          }
          return result;
      },
      ((err)=>{
   
        this.snackbar.open(err?.errorMessage, 'Dismiss', {
          duration: 5000
        });
        return err
      }))
      
  }

  selectDefaultTheme() {
    if(this.brandingForm.get('defaultTheme').value === 'Yes') {
      this.brandingForm.get('BackgroundColorOne').setValue('#E0E8FF')
      this.brandingForm.get('primaryColor').setValue('#5235f6')
      this.brandingForm.get('textColor').setValue('#1d1b4b')
      this.brandingForm.get('headertextColor').setValue('#1D1B4B')
    }
    if(this.brandingForm.get('defaultTheme').value === 'No') {
      const brandingData = localStorage.getItem('theme') ? JSON.parse(localStorage.getItem('theme')) :'';
      this.brandingForm.get('BackgroundColorOne').setValue(brandingData.body.BackgroundColorOne)
      this.brandingForm.get('primaryColor').setValue(brandingData.body.primaryColor)
      this.brandingForm.get('textColor').setValue(brandingData.body.textColor)
      this.brandingForm.get('headertextColor').setValue(brandingData.body.headertextColor)
    }
    
  }
  onScroll() {
    const scrollPosition = window.scrollY;
    const halfScreenHeight = 95;
    this.isFixed = scrollPosition > halfScreenHeight;
  }


  checkPermission(permission: string): boolean {
    return checkPermission(permission);
  }

  addApperance(){
    const formData = new FormData();
     if(this.selectedFile) {
      formData.append('image', this.selectedFile);
     }
     formData.append('payload', JSON.stringify(this.brandingForm.value));
    this.consentService.postAppearanceByGroup(this.brandingForm?.get('chooseGroup').value,formData).subscribe(()=>{
      if(!this.nonAdmin) { 
        this.router.navigate(['/fiu/appearance']);
      }else {
        window.location.reload();
      }
    },((err)=>{
  
      this.snackbar.open(err?.errorMessage, 'Dismiss', {
        duration: 5000
      });
      return err
    }))
  }

}
