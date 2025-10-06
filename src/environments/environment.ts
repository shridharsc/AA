// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// export const environment = {
//   production: false,
//   apiUrl: 'http://13.127.206.181',
//   default_page_size: 20,
//   keycloakUrl: 'https://tsptest.co.in',
//   redirectUrl: 'http://localhost:4201/',
//   orgName: 'vdfinance',
//   realm: 'vdfinance',
//   clientId:'angular'
// };

export const environment = {
  production: false,
  // apiUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:9021',
  // apiUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:3003',
  // apiUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:9021',
  apiUrl: 'http://localhost:3003',
  // fipApiUrl: 'http://localhost:3006',
  fipApiUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:6300',
  default_page_size: 20,
  // authServerUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:9031',
  authServerUrl: 'https://api-vdcap-uat-fiu.electronicpay.in:3040',
  // authServerUrl: 'http://localhost:3004',
  keycloakUrl: 'https://api-uat-fiu.electronicpay.in',  //before https://api-vdcap-uat-fiu.electronicpay.in
  // keycloakUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:8080',
  redirectUrl: 'http://localhost:4200/',
  consentGenerationRedirectUrl: 'http://localhost:4201',
  serviceManagement: 'http://localhost:3000',
  orgName: 'vdcap-uat-fiu',
  realm: 'vdcap-uat-fiu',
  clientId: 'angular',
  tokenRefreshTime: 60,
  subscriberId: '64ad29fdaa8e0db361fb78b0',
  applicationIdentifier: 'CdpfhSbyJTcE',
  cubeUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:5003/cubejs-api/v1/load',
  cubeAuthorizationToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78',
  enterpriseUser: true,
  POSTHOG_KEY:'phc_Tpn0TmPskcn87Vc8RfJnEPE9acXMO0salkY2blGIfCI',
  POSTHOG_HOST:'https://posthog.cateina.com',
  apiSixUrl : 'https://aa-api-uat.electronicpay.in',  //apiSixUrl change
  commonUrl : '/api/fiu/v1/vdcap-uat-fiu',  //apiSixUrl change realm name
  resourceClientId: 'd9dc8d01-51ac-4b70-8244-62805b8c73e9'
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.