import { Component, OnInit } from '@angular/core';
import { DataSharingService } from 'src/app/service/data-sharing.service';

@Component({
  selector: 'app-product-fytype',
  templateUrl: './product-fytype.component.html',
  styleUrls: ['./product-fytype.component.scss']
})
export class ProductFytypeComponent implements OnInit{
  params: object = {};
  toggle:boolean = false;
  rowData;
  data = []
  fiTypeData = []
  constructor(
    private dataService : DataSharingService
  ) {  }
  ngOnInit(): void {
    // console.log("actionbutton----")
  }

  agInit(params): void {
    this.params = params;
this.rowData = params.data; // Assign the row data to the variable

this.dataService.FITypeData.subscribe((data) => {
  // Check if data is not null
  if (data) {
    this.fiTypeData = data;

    const updatedObj = this?.rowData?.productDetail?.map(detail => {
      console.log(detail);
      // Check if fiTypes is not null or empty before using [0]
      if (detail.fiTypes && detail.fiTypes.length > 0) {
        const matchingFiType = this.fiTypeData.find(item => item.value === detail.fiTypes[0]);
        if (matchingFiType) {
          detail.image_url = matchingFiType.image_url;
        }
      }
      return detail;
    });

    this.rowData.productDetail = updatedObj;
    console.log("this.rowData", this.rowData);
  }
});
  }
}
