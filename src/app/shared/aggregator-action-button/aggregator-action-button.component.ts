import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { UserService } from 'src/app/core/services/user.service';

@Component({
  selector: 'app-aggregator-action-button',
  templateUrl: './aggregator-action-button.component.html',
  styleUrls: ['./aggregator-action-button.component.scss']
})
export class AggregatorActionButtonComponent {
  params;
  toggle:boolean = false;
  isChecked: boolean;
  rowData;
  data;
  constructor(private snackbar: MatSnackBar,private userService: UserService, private router: Router) {}
  ngOnInit(): void {
    // console.log("actionbutton----")
  }

  agInit(params): void {
    this.params = params;
    this.rowData = params.data; // Assign the row data to the variable

  }


  onButtonClick(aggregator,status) {
    const body = {
      "status" : status
    }
   
    this.userService.aggregator_deactivate(aggregator.aggregator_id, body).subscribe((res) => {
      const data = JSON.parse(JSON.stringify(res));
      this.params.context(this.params);
      this.snackbar.open(data?.message, 'Dismiss', {
        duration: 5000
      });
    }, (error) => {
      console.log("Error:", error);
      this.snackbar.open(error.errorMessage.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }

  setDefaultAggregator(aggregator) {
    const selectedUser = aggregator;
    selectedUser['default_aggregator'] = false;
    this.userService.aggregator_setDefault(aggregator.aggregator_id, selectedUser).subscribe((res) => {
      this.params.context(this.params);
      const data = JSON.parse(JSON.stringify(res));
      this.snackbar.open(data?.message, 'Dismiss', {
        duration: 5000
      });
    }, (error) => {
      console.log("Error:", error);
      this.snackbar.open(error?.errorMessage?.errorMessage, 'Dismiss', {
        duration: 5000
      });
    })
  }

  detailsView(details) {
    this.router.navigateByUrl('fiu/aggregators/'+`${details.aggregator_id}`)
  }

  toggleLinkDelink(rowData: any, isChecked: boolean): void {
    console.log("isChecked--->",isChecked)
    if (!isChecked) {
        // When checked, update status to 'BLOCKED' (Delink)
        rowData.status = 'ACTIVE';
        this.onButtonClick(rowData, 'ACTIVE');
    } else {
        // When unchecked, update status to 'ACTIVE' (Link)
        rowData.status = 'BLOCKED';
        this.onButtonClick(rowData, 'BLOCKED');
    }
}   
}

export type CellAction = (params) => void;