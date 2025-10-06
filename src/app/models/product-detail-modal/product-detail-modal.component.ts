import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
import { ConsentService } from 'src/app/service/consent.service';


@Component({
  selector: 'app-product-detail-modal',
  templateUrl: './product-detail-modal.component.html',
  styleUrls: ['./product-detail-modal.component.scss']
})
export class ProductDetailModalComponent {
  productId: string;
  data;
  isDesktopDevice: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  portrait;

constructor( 
  private router: Router,
  private route: ActivatedRoute,
  private consentService: ConsentService,
  private deviceService: DeviceDetectorService,
){}
ngOnInit(): void {
  this.isDesktopDevice = this.deviceService.isDesktop();
  this.isMobile = this.deviceService.isMobile();
  this.isTablet = this.deviceService.isTablet();
  this.portrait = this.deviceService.getDeviceInfo();

  this.route.params.subscribe(
    (params) => {
      console.log(" <---- params id : ", params);
      this.productId = params['id']
    });
    this.getProductDetailsById()
}
  closeModel() {
    console.log("close modal called");
    this.router.navigateByUrl('fiu/products')
    
  }

  getProductDetailsById(){
    this.consentService.getProductDetailsById(this.productId).subscribe((res) => {
      if(res){
        console.log("<--- res : ",res.result.data);
        this.data = res?.result?.data;
      }      
    })
  }

  edit(){
    console.log("<--- edit product details");
            this.router.navigate(["/fiu/product/addProduct"], { queryParams: { product_id: this.productId } });
  }
}
