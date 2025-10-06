// const version='v1';
export const apiVersion = 'v1';

export const consents = `/consents`;
export const fiRequest = `/fi/request`;
export const fiRequests = `/fi/requests`;
export const fiFetch = `/fi/decrypt/`;
export const fiDownloads = `/download`;
export const fiDownloadsPdf = `/downloadPDF`;
export const consentsCount = `/consents/count`;
export const requestCount = `/fi/requests/count`;
export const consentTypes = `/consentTypes`;
export const consentModes = `/consentModes`;
export const purposeCodes = `/purposeCodes`;
export const fiTypes = `/fiTypes`;
export const operators = `/operators`;
export const aggregators = `/aggregators`;
export const activeAggregators = '/activeAggregators'
export const addUser = `/registerKeycloakUser`;
export const getAllUser = `/api/fiu/${apiVersion}/realmUsers`;
export const addRole = `/createClientRole`;
export const getAllRoles = `/api/fiu/${apiVersion}/realmRoles`;
export const addProduct = `/product`;
export const getAllProductDetails = `/products`;
export const getProductDetailsById = `/api/fiu/${apiVersion}/products`;
export const updateProduct = `/products`;
export const deleteProduct = `/products`;
export const consentStatus = `/consentStatus`;
export const configuration = `/configurations`;
export const branding = `/branding/configuration`;
export const draftProduct = `/draft/product`;
export const aggregator = `/aggregator`;
export const group = `/groups`;

// export const getAllGroups = '/api/fiu/v1/groups';
// export const getGroupDataById = '/api/fiu/v1/groups';
// export const deleteGroup = '/api/fiu/v1/groups';
// export const addUserToGroup = '/api/fiu/v1/group/users';
// export const getGroupMembers = '/api/fiu/v1/group/users';

export const users = '/users'

export const GetGroupData = '/account/groups' ; //chnages not done

export const UserToGroup = `/group/users`;
export const postRaiseTikcet = '/createIssue';
export const createChildGroup = `/group/child`;
export const getRealmRoles = `/api/fiu/${apiVersion}/realm/roles`;
export const rolesToGroup = `/group/roles`;
export const addComments = '/comment';
export const getComments = '/comments';
export const getIssue = '/issue';
export const getAllIssue = '/issues';
export const deleteIssue = '/issue';
export const attachment = '/attachment';
export const attachments = '/attachments'

export const defaultAggregators = `/default/aggregator`;
export const createConsent = `/consents`;
export const masterTables = `/masterTables`;
export const getPolicy = `/roleMapping`;
export const postAddRole = `/role`;
export const getRoleName = `/role/name`;
export const postRolePolicy = `/role/policy`;
export const getFiDataRequest = `/fi/request`;

export const downloadExcel = `/bsa/report`;
export const requestExcel = `/analytics`;

export const postRoleMapping = `/roleMapping`;
export const consentTrail = `/consentTrail`;
export const getRoles = `/roles`;

// DASHBOARD API
export const DashconsentStatus = `/consentStatus/count`;
export const DashconsentBYFiType = `/fiTypes/count`;
export const DashCustomerCount = `/customer/count`;

export const DashFiRequestByFiType = `/fi/requests/fiType/count`;
export const DashConsentExpiry = `/consentExpiry/count`;
export const DashAggFiRequest = `/fi/requests/aggregators`;
export const DashAggConsent = `/aggregators/consent`;
export const DashFiRequestCount = `/fi/requests/count`;


//appearance
export const getAllApperance= `/configurations`;

// SMS
export const sendSMS = `/consent/sms`;

// Realm Config
export const RealmConfig = `/realmConfig`;

// schedular 
export const SchedulerCreate = `/schedule`;
export const SchedulerGetList = `/scheduleList`;
export const SchedulerPuase = `/schedulePause`;
export const SchedulerResume = `/scheduleResume`;

export const AnalyticalReports = '/analyticalReports';
export const tokenlessProductByID ='/product'
