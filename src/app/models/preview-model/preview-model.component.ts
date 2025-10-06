import { Component, Input, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-preview-model',
  templateUrl: './preview-model.component.html',
  styleUrls: ['./preview-model.component.scss']
})
export class PreviewModelComponent implements OnInit {
  @Input() productData;
  @Input() apperanceData;
  @Input() appearance;
  showhide = true;
  constructor(private datePipe: DatePipe) { }
  ngOnInit(): void {
    console.log("apperanceData",this.apperanceData)
    // console.log("productData",this.productData)
  }

  showdetails(data) {
    data.hidden = !data.hidden;
  }
}
