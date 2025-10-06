import { Component, OnInit } from '@angular/core';
import {  AgChartInstance, AgChartOptions, AgTreemapSeriesOptions, } from 'ag-charts-community';
import { Subscription } from 'rxjs';
import { ConsentService } from 'src/app/service/consent.service';
import { DataSharingService } from 'src/app/service/data-sharing.service';
import { DeviceDetectorService } from 'ngx-device-detector';
import { UserService } from 'src/app/core/services/user.service';
import { GetTokenDataService } from 'src/app/service/get-token-data.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  public options: AgChartOptions;
  public optionsForPie: AgChartOptions;
  public optionsForAgg: AgChartOptions;
  public optionsForAggDataReq: AgChartOptions;
  public optionsForFiTypesByDataReq: AgChartOptions;
  public optionsFortreeMap: AgChartOptions;
  public optionsForLine: AgChartOptions;
  public
  isLoaded: boolean = false;
  isLoadedTree: boolean = false;
  isLoadedFi: boolean = false;
  isLoadedAgg: boolean = false;
  isLoadedAggDataReq: boolean = false;
  isLineLoaded: boolean = false;
  areaChartForFiTypeByDataReq: boolean = false;
  consentCount;
  dataReqCount;
  finalConsentCount;
  consentExpData = [];
  fiTypesByConsentCount = [];
  FIRequestData = [];
  aggregatorBasedOnConsent = [];
  aggregatorBasedOnDataReq = [];
  FiTypeByDataReq = [];
  consentByStatusSubscription: Subscription;
  FIByStatusSubscription: Subscription;
  consentsRequestCount: Subscription;
  dataRequestCount: Subscription;
  aggregatorBasedOnConsentSub: Subscription
  aggregatorBasedOnDataReqSub: Subscription
  fiTypesByConsent: Subscription
  consentExpirySub: Subscription
  userCountSub: Subscription
  FiTypesByDataReqSub: Subscription
  chart: AgChartInstance;
  responseType: [{ consent_status: string, count: number }]
  resultArrayForAggBasedOnConsent = [];
  resultArrayForAggBasedOnDataReq = [];
  resultArrayForFiRangeDataReq = [];
  finalDataReqCount;
  dataForTreeMap: { name: string; children: []; };
  numberOfUniqueCustomerIDs: number;
  activeCount: number = 0;
  totalCount: number = 0;
  pendingCount: number = 0;
  rejectCount: number = 0;
  expiryCount: number = 0;
  pausedCount: number = 0;
  revokeCount: number = 0;
  TotalUserFlag: boolean = false;
  consentReqCountFlag: boolean = false;
  dataReqCountFlag: boolean = false;
  finalFlag: boolean = false;
  isMobile: boolean = false;
  isTablet: boolean = false;
  isDesktopDevice: boolean = false;
  isPortrait: boolean = false;
  customization: { fontsFamily: string; primaryColor: string; accentColor: string; textColor: string; navbarColor: string; navbarSubmenuColor: string; BackgroundColorOne: string; BackgroundColorTwo: string; };
  constentStyleData;
  isOpenNavbar: boolean = false;
  selectedOption = '';
  // role = localStorage.getItem('roles');
  role ;
  data = [];
  GroupData = [];
  isAdmin  ;
  tokenData ;
  portrait: import("ngx-device-detector").DeviceInfo;
  constructor(
    private consentService: ConsentService,
    private dataService: DataSharingService,
    private deviceService: DeviceDetectorService,
    private userService: UserService,
    private tokenService : GetTokenDataService,

  ) { }
  ngOnInit(): void {
    this.role = this.tokenService.getRole();
    console.log("roles on dashboard --->",this.role);
    
    this.tokenData = this.tokenService.getTokenData()
    this.isDesktopDevice = this.deviceService.isDesktop();
    this.isMobile = this.deviceService.isMobile();
    this.isTablet = this.deviceService.isTablet();
    this.portrait = this.deviceService.getDeviceInfo()
    if(this.role.includes('realm-admin')){
    this.isAdmin = true;
    }else{
      this.isAdmin = false;
    }
    console.log("this.portrait", this.portrait);
    if (this.portrait) {
      if (this.portrait.orientation === 'portrait' && this.portrait.deviceType === "tablet") {
        this.isPortrait = true;
      }
    }
    // this.dataService.showHeader(true, localStorage.getItem('username')) //<---
    this.dataService.showHeader(true, this.tokenData?.username)

    this.consentService.appTheme.subscribe((res) => {
      this.constentStyleData = res

    })
    this.consentService.branding.subscribe((res) => {
      console.log("res---->", res)
      if (res === 'open') {
        this.isOpenNavbar = true;
      } else {
        this.isOpenNavbar = false;
      }
    })
    this.getGroupData();
    this.consentStatus();
    this.ConsentByFiType();
    this.FiRequestByFiType();
    this.CustomerCount();
    this.AggBasedOnConsent();
    this.FiRequestCount();
    this.ConsentExpiry();
    this.AggBasedOnFIRequest();
  }
  
  // generic function for area stacked series starts
  generateSeriesForArea(dataItem) {
    const generateShade = this.createShadeGenerator('#585bf6');
    const series = [];
    for (const key in dataItem) {
      if (key !== 'fi_data_range_from') {
        series.push({
          type: 'area',
          xKey: 'fi_data_range_from',
          yKey: key,
          yName: key,
          fill: generateShade(),
          stroke: '#f1f4ff',
          stacked: true,
        });
      }
    }
    return series;
  }
  // generic function for stacked series starts
  generateSeries(dataItem) {
    console.log("dataItem : ", dataItem);
    const colorRange = ['#663399', '#6A5ACD', '#4169E1', '#4682B4', '#87CEEB'];
    const series = [];
    let colorIndex = 0; // Index to cycle through the color range
    for (const key in dataItem) {
      if (key !== 'aggregator_id') {
        series.push({
          type: 'column',
          xKey: 'aggregator_id',
          yKey: key,
          yName: key,
          stacked: true,
          fill: colorRange[colorIndex % colorRange.length],
          stroke: '#f1f4ff',
        });
        colorIndex = (colorIndex + 1) % colorRange.length;
      }
    }
    return series;
  }
  generateSeriesfireq(dataItem) {
    console.log("dataItem : ", dataItem);
    const colorRange = ['#663399', '#6A5ACD', '#4169E1', '#4682B4', '#87CEEB'];
    const series = [];
    let colorIndex = 0; // Index to cycle through the color range
    for (const key in dataItem) {
      if (key !== 'aggregator_id') {
        series.push({
          type: 'column',
          xKey: 'aggregator_id',
          yKey: key,
          yName: key,
          stacked: true,
          fill: colorRange[colorIndex % colorRange.length],
          stroke: '#f1f4ff',
        });
        colorIndex = (colorIndex + 1) % colorRange.length;
      }
    }
    return series;
  }
  
  createShadeGenerator(hexColor) {
    if (!hexColor) {
      return null;
    }
    const color = hexColor.slice(1); // Remove the '#' character
    const r = parseInt(color.slice(0, 2), 16);
    const g = parseInt(color.slice(2, 4), 16);
    const b = parseInt(color.slice(4, 6), 16);

    const stepSize = 10; // You can adjust this value to control the shade intervals
    let currentShadeIndex = 0;

    return function getNextShade() {
      if (currentShadeIndex >= 19) {
        currentShadeIndex = 0;
      }

      const shadeIndex = currentShadeIndex < 10 ? currentShadeIndex : 19 - currentShadeIndex;
      const lightenR = Math.min(255, r + shadeIndex * stepSize);
      const lightenG = Math.min(255, g + shadeIndex * stepSize);
      const lightenB = Math.min(255, b + shadeIndex * stepSize);

      const darkenR = Math.max(0, r - shadeIndex * stepSize);
      const darkenG = Math.max(0, g - shadeIndex * stepSize);
      const darkenB = Math.max(0, b - shadeIndex * stepSize);

      const lighterHex = `#${(1 << 24 | lightenR << 16 | lightenG << 8 | lightenB).toString(16).slice(1)}`;
      const darkerHex = `#${(1 << 24 | darkenR << 16 | darkenG << 8 | darkenB).toString(16).slice(1)}`;

      currentShadeIndex++;

      return currentShadeIndex % 2 === 0 ? lighterHex : darkerHex;
    };
  }
  getGroupData() {
      this.userService.getAllGroups().subscribe((res) => {
        if (res) {
          this.GroupData = res?.result?.data;
          console.log("<--- this.data getAllGroups --->", this.data)
        }
      }, (error) => {
        console.error("Error occured while fetching all users", error);
      })
  }
  onSelectionChange(event): void {
    this.selectedOption = event.value.name;
    console.log('--- Selected Option:', this.selectedOption);
    this.ConsentExpiry();
    this.AggBasedOnFIRequest();
    this.AggBasedOnConsent();
    this.ConsentByFiType();
    this.FiRequestByFiType();
    this.CustomerCount();
    this.FiRequestCount();
    this.consentStatus();
  }
  // <-- CONSENT STATUS & CONSENT TOTAL COUNT -->
  consentStatus() {
    this.consentService.getConsentStatus(this.selectedOption).subscribe((res) => {
      if (res) {
          this.activeCount = 0;
          this.pendingCount = 0;
          this.rejectCount = 0;
          this.expiryCount = 0;
          this.revokeCount = 0;
          this.pausedCount = 0;
        this.consentReqCountFlag = true;
        this.finalConsentCount = res?.data?.totalCount;
        this.data = res?.data?.statusDetail;
        console.log("<--- consentStatus.data --->", this.data)
        if (res.data.statusDetail && res.data.statusDetail.length > 0) {
          for (const item of this.data) {
            switch (item.consent_status) {
              case "ACTIVE":
                this.activeCount = item?.status_count ;
                break;
              case "PENDING":
                this.pendingCount = item?.status_count ;
                break;
              case "REJECT":
                this.rejectCount = item?.status_count;
                break;
              case "EXPIRED":
                this.expiryCount = item?.status_count;
                break;
              case "REVOKED":
                this.revokeCount = item?.status_count;
                break;
              case "PAUSED":
                this.pausedCount = item?.status_count;
                break;
            }
          }
        } else {
          this.finalConsentCount = 0;
          this.data = [];
          this.activeCount = 0;
          this.pendingCount = 0;
          this.rejectCount = 0;
          this.expiryCount = 0;
          this.revokeCount = 0;
          this.pausedCount = 0;
        }

        this.isLoaded = true;
        const CssColor = ["#95E38F", "#E7E48F", "#848391", "#FFD19A", "#DBBFED", "#FF8787"];
        const highlightStyle = {
          item: {
            fill: undefined,
          }
        };
        this.optionsForPie = {
          data: this.data,
          title: {
            text: 'Consent status',
            spacing: 20
          },
          background: {
            fill: '#f1f4ff',
          },
          series: [
            {
              type: 'pie',
              angleKey: 'status_count',

              innerRadiusOffset: -20,
              fills: CssColor,
              strokes: CssColor,
              highlightStyle
            },
          ],
        };

      }
    }, (error) => {
      console.error("Error occured while fetching consent status", error);
    })
  }
  //  <-- FI RQUEST  TOTAL COUNT -->
  FiRequestCount() {
    this.consentService.getFiRequestCount(this.selectedOption).subscribe((res) => {
      if (res) {
        this.dataReqCountFlag = true;
        console.log("getFiRequestCount : ", res);
        const fiRequestCount = res?.data?.totalCount
        this.finalDataReqCount = fiRequestCount;
      }
    }, (error) => {
      console.error("Error occured while fetching getFiRequestCount", error);
    })
  }
  //  <-- CUSTOMER TOTAL COUNT -->
  CustomerCount() {
    this.consentService.getCustomerCount(this.selectedOption).subscribe((res) => {
      if (res) {
        console.log("getCustomerCount : ", res);
        const custCount = res?.data?.totalCount;
        this.TotalUserFlag = true;
        this.numberOfUniqueCustomerIDs = custCount;
      }
    }, (error) => {
      console.error("Error occured while fetching getCustomerCount()", error);
    })
  }
  // <-- FI REQUEST BY FI TYPES -->
  FiRequestByFiType() {
    let fiRequestByFiType;
    this.consentService.getFiRequestByFiType(this.selectedOption).subscribe((res) => {
      if (res) {
        console.log("FiRequestByFiType : ", res);
        this.areaChartForFiTypeByDataReq = true;
        if(res?.data?.statusDetail){
          fiRequestByFiType = res?.data?.statusDetail
        }else{
          fiRequestByFiType = [];
        }
        const series = this.generateSeriesForArea(fiRequestByFiType[0]);
        this.optionsForFiTypesByDataReq = {
          title: {
            text: "FI request by FI types",
          },
          background: {
            fill: '#f1f4ff',
          },
          padding: {
            right: 40
          },
          height: 518,
          // <-- SAMPLE DATA FOR GRAPH -->
          // data :[
          //    {
          //      "fi_data_range_from": "2023-06-01",
          //      "DEPOSIT": 26,
          //      "SIP" : 25
          //    },
          //    {
          //        "fi_data_range_from": "2023-10-01",
          //        "DEPOSIT": 1,
          //        "SIP" : 10
          //    },
          //    {
          //         "fi_data_range_from": "2024-02-22",
          //         "DEPOSIT": 1,
          //         "SIP" : 11
          //     }
          //  ]
          data: fiRequestByFiType,
          series: series,

        };
      }
    }, (error) => {
      console.error("Error occured while fetching getFiRequestByFiType", error);
    })
  }
  //  <-- CONSENTS BY FI TYPES -->
  ConsentByFiType() {
    let graphData;
    let colorRange;
    let consentByFiTypeData;
    this.consentService.getConsentByFiType(this.selectedOption).subscribe((res) => {
      if (res) {
        this.isLoadedTree = true;
        console.log("ConsentByFiType :", res?.data?.statusDetail);
        if(res?.data?.statusDetail){
          consentByFiTypeData = res?.data?.statusDetail;
        }else{
          consentByFiTypeData = [];
        }
        if(res?.data?.statusDetail.length > 0){
           graphData = {
            "name" : "consentByFiTypeData",
            "children": consentByFiTypeData
          }
          colorRange = ['#663399', '#6A5ACD'];
        }else{
          graphData=[];
          colorRange = ['#f1f4ff' ,'#f1f4ff'] ;
        }
      
        this.optionsFortreeMap = {
          // <-- SAMPLE DATA FOR GRAPH -->
          // "data": {
          //   "statusDetail": [
          //     {
          //         "fi_types": "AIF",
          //         "fi_types_count": 1
          //     },
          //     {
          //         "fi_types": "DEPOSIT",
          //         "fi_types_count": 95
          //     }
          // ],
          data: graphData,
          height: 450,

          title: {
            text: 'Consents by FI types',
          },
          series: [
            {
              type: 'treemap',
              labelKey: 'fi_types',
              sizeKey: 'fi_types_count',
              tileStroke: 'white',
              gradient: false,
              colorKey: 'fi_types_count',
              colorName: 'fi_types_count',
              colorRange: colorRange,
              groupStrokeWidth: 0,
              labels: {
                value: {
                  name: 'Count',
                  formatter: (params) => `${params.datum.fi_types_count}`,
                },
              },

              highlightStyle: {
                item: {
                  fill: undefined
                }
              }
            } as AgTreemapSeriesOptions
          ],
          background: {
            fill: '#f1f4ff',
          }

        }
      }
    }, (error) => {
      console.error("Error occured while fetching getFiRequestByFiType", error);
    })
  }
  //  <-- CONSENT EXPIRY -->
  ConsentExpiry() {
    let consentExpiry;
    this.consentService.getConsentExpirey(this.selectedOption).subscribe((res) => {
      if (res) {
        this.isLineLoaded = true;
        console.log("getConsentExpirey : ", res);
        if(res?.data?.statusDetail){
          consentExpiry = res?.data?.statusDetail;
        }else{
          consentExpiry = [];
        }
        this.optionsForLine = {
          title: {
            text: 'Consent Expiry',
            spacing: 10
          },
          background: {
            fill: '#f1f4ff',
          },
          padding: {
            right: 40,
            left: 40
          },
          // <-- SAMPLE DATA FOR GRAPH -->
          //  data : [
          //    {
          //        "consent_expiry_date": "2024-02-12",
          //        "consent_expiry_count": 6
          //    },
          //    {
          //        "consent_expiry_date": "2024-02-13",
          //        "consent_expiry_count": 2
          //    },
          //    {
          //        "consent_expiry_date": "2024-02-15",
          //        "consent_expiry_count": 1
          //    },
          // ]
          data: consentExpiry,
          series: [
            {
              xKey: 'consent_expiry_date',
              yKey: 'consent_expiry_count',
              stroke: '#585bf6',
              marker: {
                fill: '#585bf6',
              },

            },
          ]
        }
      }
    }, (error) => {
      console.error("Error occured while fetching getConsentExpirey", error);
    })
  }
  //  <-- AGGREGATOR BASED ON CONSENT -->
  AggBasedOnConsent() {
    let AggByConsent;
    this.consentService.getAggBasedOnConsent(this.selectedOption).subscribe((res) => {
      if (res) {
        console.log("FiRequestByFiType : ", res);
        this.isLoadedAgg = true;
        if(res?.data?.statusDetail){
          AggByConsent = res?.data?.statusDetail;
        }else{
          AggByConsent = [];
        }
        const series = this.generateSeries(AggByConsent[0]);
        this.optionsForAgg = {
          title: {
            text: "Aggregator based on Consent",
          },
          background: {
            fill: '#f1f4ff',
          },
           // <-- SAMPLE DATA FOR GRAPH -->
          //  data: [
          //    {
          //        "aggregator_id": "UNACORES-AA-UAT",
          //        "AIF": 9,
          //        "DEPOSIT": 8
          //    },
          //    {
          //        "aggregator_id": "onemoney-aa",
          //        "AIF": 1,
          //        "DEPOSIT": 86
          //    },
          //    {
          //        "aggregator_id": "UATNSDLAA",
          //       "DEPOSIT": 1
          //     }
          //  ]
          data: AggByConsent,
          theme: {
            overrides: {
              column: {
                series: {
                  highlightStyle: {
                    item: {
                      fill: undefined
                    }
                  }
                }
              }
            }
          },
          series: series,
        }
      }
    }, (error) => {
      console.error("Error occured while fetching getAggBasedOnConsent", error);
    })

    
  }
  //  <-- AGGREGATOR ASED  ON FI REQUEST -->
  AggBasedOnFIRequest() {
    let AggByFiRequest ;
    this.consentService.getAggBasedOnFIRequest(this.selectedOption).subscribe((res) => {
      if (res) {
        console.log("getAggBasedOnFIRequest : ", res);
        this.isLoadedAggDataReq = true;
        if(res?.data?.statusDetail){
          AggByFiRequest = res?.data?.statusDetail;
        }else{
          AggByFiRequest = [];
        }
        const series = this.generateSeriesfireq(AggByFiRequest[0]);
        this.optionsForAggDataReq = {
          title: {
            text: "Aggregator based on FI request",
          },
          background: {
            fill: '#f1f4ff',
          },
          // <-- SAMPLE DATA FOR GRAPH -->
          // data: [
          //   {
          //       "aggregator_id": "UNACORES-AA-UAT",
          //       "AIF": 1,
          //       "DEPOSIT": 8
          //   },
          //   {
          //       "aggregator_id": "onemoney-aa",
          //       "DEPOSIT": 86
          //   },
          //   {
          //        "aggregator_id": "UATNSDLAA",
          //         "DEPOSIT": 1
          //    }
          // ]
          data: AggByFiRequest,
          theme: {
            overrides: {
              column: {
                series: {
                  highlightStyle: {
                    item: {
                      fill: undefined
                    }
                  }
                }
              }
            }
          },
          series: series,
        }
      }
    }, (error) => {
      console.error("Error occured while fetching getAggBasedOnFIRequest", error);
    })
    
  }

}
