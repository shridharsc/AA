import { Component, Input,  EventEmitter, OnInit, Output , SimpleChanges } from '@angular/core';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';

@Component({
  selector: 'app-consent-preview',
  templateUrl: './consent-preview.component.html',
  styleUrls: ['./consent-preview.component.scss']
})
export class ConsentPreviewComponent implements OnInit {
  consentList;
  @Output() previewInfo = new EventEmitter<boolean>();
  @Output() previewPage = new EventEmitter<boolean>();
  isMobile: boolean = false;
  isTablet: boolean = false;
  isDesktopDevice: boolean = false;
  isPortrait: boolean = false;
  @Input() productInfo;
  constentStyleData;
  deviceInfo: import("ngx-device-detector").DeviceInfo;
  constructor(
    private deviceService: DeviceDetectorService,private consentservice: ConsentService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("productInfo",this.productInfo);
    console.log("changes",changes)
    this.consentList = this.productInfo
  }

  ngOnInit(): void {
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.deviceInfo = this.deviceService.getDeviceInfo()
    console.log("this.deviceInfo",this.deviceInfo);
    if(this.deviceInfo) {
    if(this.deviceInfo.orientation === 'portrait' && this.deviceInfo.deviceType === "tablet") {
      this.isPortrait = true;
      }
    }
    this.appTheme();
  }

  showdetails(data) {
    data.hidden = !data.hidden;
  }
  appTheme() {
    this.consentservice.appTheme.subscribe((res) => {
      this.constentStyleData = res
    })
  }

  approve(){
    this.previewInfo.emit(true);
  }
  back(){
    this.previewPage.emit(true);
  }
}
