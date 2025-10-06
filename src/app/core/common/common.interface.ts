

export interface User {
  id: string;
  createdTimestamp: number;
  username: string;
  enabled: boolean;
  totp: boolean;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
  email: string;
  disableableCredentialTypes: [];
  requiredActions: [];
  notBefore: number;
  access: object;
}

export interface realmRoles {
  id: string;
  name: string;
  description: string;
  composite: boolean;
  clientRole: boolean;
  containerId: string;
}


export interface SessionDetails {
  redirectURL: string;
}

export interface tocken  {
  email:string
}

export interface getAttachmentsResult  {
  fields: {
    attachment: string
  }
}

export interface getAccountsByIdResult  {
  result: {
    data
  }
}

export interface getAnalyticalReportByIdResult  {
    data: []
}
