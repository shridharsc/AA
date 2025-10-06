export const environment = {
  production: true,

  //Dev
  // apiUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:3003',
  // fipApiUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:3006',
  // default_page_size: 40,
  // authServerUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:3004',
  // keycloakUrl: 'https://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:8443',
  // redirectUrl: 'http://tps-ui.s3-website.ap-south1.amazonaws.com.s3-website.ap-south-1.amazonaws.com',
  // consentGenerationRedirectUrl: 'http://test-2060.s3-website.ap-south-1.amazonaws.com',
  // orgName: 'sandbox',
  // realm: 'sandbox',
  // clientId:'angular',
  // tokenRefreshTime: 60,
  // subscriberId: '64ad29fdaa8e0db361fb78b0',
  // applicationIdentifier: 'CdpfhSbyJTcE',
  // cubeUrl: 'http://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:5003/cubejs-api/v1/load',
  // cubeAuthorizationToken : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78',
  // enterpriseUser: true,
  // serviceManagement: 'http://localhost:3000'


  //UAT
  // apiUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:9021',
  // fipApiUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:6300',
  // default_page_size: 40,
  // authServerUrl: 'http://sandbox-exp-uat-alb-1724447245.ap-south-1.elb.amazonaws.com:9031',
  // keycloakUrl: 'https://kc-std-alb-1286372239.ap-south-1.elb.amazonaws.com:8443',
  // redirectUrl: 'http://fiu-tsp-uat.s3-website.ap-south-1.amazonaws.com',
  // consentGenerationRedirectUrl: 'http://fiu-uat-consent.s3-website.ap-south-1.amazonaws.com',
  // orgName: 'sandbox',
  // realm: 'sandbox',
  // clientId:'angular',
  // tokenRefreshTime: 60,
  // subscriberId: '64ad29fdaa8e0db361fb78b0',
  // applicationIdentifier: 'CdpfhSbyJTcE',
  // cubeUrl: 'https://uncertain-duran.aws-us-east-1.cubecloudapp.dev/cubejs-api/v1/load',
  // cubeAuthorizationToken : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2OTIxNjc3NjF9.wTI9BSNdoiX42o5UOaCrqSSw0uLcG-NSU5Gjk9_fk78',
  // enterpriseUser: true,
  // serviceManagement: 'http://localhost:3000'

  //VD UAT
  apiUrl: 'https://api-vdcap-uat-fiu.electronicpay.in:3303',
  // apiUrl: 'https://apisix-vdcap-uat-fiu.electronicpay.in:3303',
  fipApiUrl: 'http://localhost:3005',
  default_page_size: 20,
  authServerUrl: 'https://api-vdcap-uat-fiu.electronicpay.in:3040',
  keycloakUrl: 'https://api-uat-fiu.electronicpay.in',
  redirectUrl: 'https://vdcap-uat-fiu.electronicpay.in/',
  orgName: 'vdcap-uat-fiu',
  realm: 'vdcap-uat-fiu',
  clientId:'angular',
  tokenRefreshTime: 60,
  // cubeUrl: 'https://api-vdcap-uat-fiu.electronicpay.in:5002/cubejs-api/v1/load',
  cubeUrl: 'https://beige-cockroach.aws-us-east-1.cubecloudapp.dev/cubejs-api/v1/load',
  cubeAuthorizationToken : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTE5Mjk1OTksImlzcyI6ImN1YmVjbG91ZCJ9.DMxxwDHR_qQqPL3u2MbHIvR-od_JzK81Kt8OpRN0nNI',
  enterpriseUser: true,
  serviceManagement: 'http://localhost:3000',
  POSTHOG_KEY:'phc_Tpn0TmPskcn87Vc8RfJnEPE9acXMO0salkY2blGIfCI',
  POSTHOG_HOST:'https://posthog.cateina.com',
  apiSixUrl : 'https://aa-api-uat.electronicpay.in',  //apiSixUrl change
  commonUrl : '/api/fiu/v1/vdcap-uat-fiu',  //apiSixUrl change realm name
  resourceClientId: 'd9dc8d01-51ac-4b70-8244-62805b8c73e9'

  //VD PROD
  // apiUrl: 'https://api-vdcap-fiu.electronicpay.in:3303',
  // fipApiUrl: 'http://localhost:3005',
  // default_page_size: 40,
  // authServerUrl: 'https://api-vdcap-fiu.electronicpay.in:4030',
  // keycloakUrl: 'https://api-vdcap-fiu.electronicpay.in',
  // redirectUrl: 'https://vdcap.electronicpay.in/',
  // orgName: 'vdcap',
  // realm: 'vdcap',
  // clientId:'angular',
  // tokenRefreshTime: 60,
  // // cubeUrl: 'https://api-vdcap-uat-fiu.electronicpay.in:4005/cubejs-api/v1/load',
  // cubeUrl: 'https://amateur-condor.aws-us-east-1.cubecloudapp.dev/cubejs-api/v1/load',
  // cubeAuthorizationToken : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MDY3NDU1OTksImlzcyI6ImN1YmVjbG91ZCJ9.wCfOLZY23J4WI3x1gncjlNS2MSC5VYkN45v3q9beILw',
  // enterpriseUser: true,
  // serviceManagement: 'http://localhost:3000',
  // POSTHOG_KEY:'phc_Tpn0TmPskcn87Vc8RfJnEPE9acXMO0salkY2blGIfCI',
  // POSTHOG_HOST:'https://posthog.cateina.com',
  // apiSixUrl : 'https://aa-api.electronicpay.in',  //apiSixUrl change
  // commonUrl : '/api/fiu/v1/vdcap',  //apiSixUrl change realm name
  // resourceClientId: 'e0f9bb3b-e8c1-4e40-88a6-e0d1b18bfdb0'
};