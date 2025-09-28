import type { GraphQLClient, RequestOptions } from 'graphql-request';

import gql from 'graphql-tag';

export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never;
    };
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  DateTime: { input: any; output: any };
  JSON: { input: any; output: any };
  Limit: { input: any; output: any };
};

export enum AdminSortOnEnum {
  CreatedAt = 'createdAt',
  FirstName = 'firstName',
}

export type AdminUserResponse = {
  message?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};

export enum AdminUserRoleEnum {
  Admin = 'ADMIN',
  SuperAdmin = 'SUPER_ADMIN',
}

export type AdminsFilterInput = {
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  roles?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type AdminsResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<User>>>;
};

export type AdminsSortInput = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn?: InputMaybe<AdminSortOnEnum>;
};

export type BulkUpdateDataInput = {
  isActive: Scalars['Boolean']['input'];
};

export type BulkUpdateInput = {
  ids: Array<InputMaybe<Scalars['ID']['input']>>;
};

export type ChangePasswordInput = {
  newPassword: Scalars['String']['input'];
  oldPassword: Scalars['String']['input'];
};

export type CommonMessageResponse = {
  message?: Maybe<Scalars['String']['output']>;
};

export type Config = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  dataType?: Maybe<ConfigDataType>;
  id?: Maybe<Scalars['ID']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  type?: Maybe<ConfigTypeEnum>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export enum ConfigDataType {
  Boolean = 'BOOLEAN',
  Integer = 'INTEGER',
  String = 'STRING',
}

export type ConfigFilterInput = {
  dataType?: InputMaybe<ConfigDataType>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Limit']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  type?: InputMaybe<ConfigTypeEnum>;
};

export type ConfigResponse = {
  data?: Maybe<Config>;
  message?: Maybe<Scalars['String']['output']>;
};

export enum ConfigSortField {
  CreatedAt = 'createdAt',
  Key = 'key',
  Type = 'type',
  UpdatedAt = 'updatedAt',
}

export type ConfigSortInput = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn: ConfigSortField;
};

export enum ConfigTypeEnum {
  Private = 'PRIVATE',
  Protected = 'PROTECTED',
  Public = 'PUBLIC',
}

export type ConfigUniqueInput = {
  id: Scalars['ID']['input'];
};

export type ConfigsResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<Config>>>;
};

export type CreateAdminUserDataInput = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  profileImage?: InputMaybe<Scalars['String']['input']>;
  roles: Array<InputMaybe<Scalars['String']['input']>>;
};

export type CreateConfigInput = {
  dataType: ConfigDataType;
  key: Scalars['String']['input'];
  type: ConfigTypeEnum;
  value: Scalars['String']['input'];
};

export type CreateConfigResponse = {
  data?: Maybe<Config>;
  message?: Maybe<Scalars['String']['output']>;
};

export type CreateEventInput = {
  description: Scalars['String']['input'];
  eventDate: Scalars['DateTime']['input'];
  title: Scalars['String']['input'];
};

export type CreateEventResponse = {
  data?: Maybe<Event>;
  message?: Maybe<Scalars['String']['output']>;
};

export type CreateRoleInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  permissions: Array<PermissionInput>;
  type: UserTypeEnum;
};

export type CreateRoleResponse = {
  data?: Maybe<Role>;
  message?: Maybe<Scalars['String']['output']>;
};

export type CreateUiLabelInput = {
  description: Scalars['String']['input'];
  key: Scalars['String']['input'];
  labelType: UiLabelType;
  type: Scalars['String']['input'];
  value: Array<ValuesData>;
};

export type CreateUiLabelResponse = {
  data?: Maybe<Array<Maybe<UiLabel>>>;
  message?: Maybe<Scalars['String']['output']>;
};

export type CreateUserInput = {
  address1?: InputMaybe<Scalars['String']['input']>;
  address2?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  mobileNo?: InputMaybe<Scalars['String']['input']>;
  profileImage?: InputMaybe<Scalars['String']['input']>;
  roles?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  state?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  zipcode?: InputMaybe<Scalars['String']['input']>;
};

export type DateRange = {
  fromDate: Scalars['DateTime']['input'];
  toDate: Scalars['DateTime']['input'];
};

export type DateRangeInputFilter = {
  from?: InputMaybe<Scalars['DateTime']['input']>;
  to?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeleteEventUniqueInput = {
  ids?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
};

export type DeleteNotificationUniqueInput = {
  ids?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
};

export type DisableUserData = {
  isActive: Scalars['Boolean']['input'];
};

export type EmailOtpVerificationInput = {
  email: Scalars['String']['input'];
  otp: Scalars['String']['input'];
};

export type EmailVerificationAdminInput = {
  password?: InputMaybe<Scalars['String']['input']>;
  token: Scalars['String']['input'];
  uid: Scalars['ID']['input'];
};

export type EmailVerificationUserInput = {
  password?: InputMaybe<Scalars['String']['input']>;
  token: Scalars['String']['input'];
  uid: Scalars['ID']['input'];
};

export type Event = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  eventDate?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  inviteeStatus?: Maybe<InviteeStatus>;
  isOwnerEvent?: Maybe<Scalars['Boolean']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user?: Maybe<User>;
  userId?: Maybe<Scalars['String']['output']>;
};

export type EventFilters = {
  dateRange?: InputMaybe<DateRangeInputFilter>;
  limit?: InputMaybe<Scalars['Limit']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  type?: InputMaybe<EventType>;
};

export type EventJoinRequest = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  creator?: Maybe<User>;
  event?: Maybe<Event>;
  id?: Maybe<Scalars['ID']['output']>;
  status?: Maybe<EventJoinRequestStatus>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  user?: Maybe<User>;
};

export enum EventJoinRequestStatus {
  Accepted = 'ACCEPTED',
  Pending = 'PENDING',
  Rejected = 'REJECTED',
}

export type EventResponse = {
  data?: Maybe<Event>;
};

export type EventSort = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn: EventSortField;
};

export enum EventSortField {
  CreatedAt = 'createdAt',
  EventDate = 'eventDate',
  Title = 'title',
}

export enum EventType {
  All = 'ALL',
  Past = 'PAST',
  Upcoming = 'UPCOMING',
}

export type EventUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type EventsResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<Event>>>;
};

export type ExportRequestInput = {
  dateRange?: InputMaybe<DateRange>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  type: Scalars['String']['input'];
  userIds?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type FirebaseLoginDataInput = {
  token: Scalars['String']['input'];
};

export type ForgotPasswordInput = {
  email: Scalars['String']['input'];
};

export type GetJobData = {
  createdAt?: Maybe<Scalars['String']['output']>;
  filePath?: Maybe<Scalars['String']['output']>;
  fileUrl?: Maybe<Scalars['String']['output']>;
  filter?: Maybe<Scalars['JSON']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  jobType?: Maybe<Scalars['String']['output']>;
  requestedById?: Maybe<Scalars['ID']['output']>;
  resultFileUrl?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type GetJobDataFilter = {
  jobType: JobtypeEnum;
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  type: Scalars['String']['input'];
};

export type GetJobDataResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<GetJobData>>>;
};

export type GetJobDataSort = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn?: InputMaybe<GetJobDataSortOnEnum>;
};

export enum GetJobDataSortOnEnum {
  CreatedAt = 'createdAt',
  Type = 'type',
}

export type GetProfileImageUploadSignedUrlInput = {
  fileName: Scalars['String']['input'];
};

export type ImportExportJobData = {
  key: Scalars['String']['input'];
  type: Scalars['String']['input'];
  uid: Scalars['String']['input'];
};

export type ImportExportJobResponse = {
  jobId?: Maybe<Scalars['ID']['output']>;
  message?: Maybe<Scalars['String']['output']>;
};

export type ImportSignedUrlResponse = {
  key?: Maybe<Scalars['String']['output']>;
  signedUrl?: Maybe<Scalars['String']['output']>;
  uid?: Maybe<Scalars['String']['output']>;
};

export enum InviteeStatus {
  Accepted = 'ACCEPTED',
  Invited = 'INVITED',
  Join = 'JOIN',
  Owner = 'OWNER',
  Pending = 'PENDING',
  Rejected = 'REJECTED',
}

export enum JobtypeEnum {
  Export = 'EXPORT',
  Import = 'IMPORT',
}

export type LoginResponse = {
  accessToken?: Maybe<Scalars['String']['output']>;
  data?: Maybe<User>;
  message?: Maybe<Scalars['String']['output']>;
  refreshToken?: Maybe<Scalars['String']['output']>;
};

export type LoginUserInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type LogoutResponse = {
  message?: Maybe<Scalars['String']['output']>;
};

export type MobileOtpVerificationInput = {
  otp: Scalars['String']['input'];
};

export type Mutation = {
  bulkDeleteAdminUserAdmin?: Maybe<CommonMessageResponse>;
  bulkDeleteUserAdmin?: Maybe<CommonMessageResponse>;
  bulkUpdateAdminUserAdmin?: Maybe<CommonMessageResponse>;
  bulkUpdateUserAdmin?: Maybe<CommonMessageResponse>;
  changePassword?: Maybe<CommonMessageResponse>;
  changePasswordAdmin?: Maybe<CommonMessageResponse>;
  createAdminUserAdmin?: Maybe<CommonMessageResponse>;
  createConfig?: Maybe<CreateConfigResponse>;
  createEvent?: Maybe<CreateEventResponse>;
  createEventJoinRequest?: Maybe<CommonMessageResponse>;
  createImportJobAdmin?: Maybe<ImportExportJobResponse>;
  createRole?: Maybe<CreateRoleResponse>;
  createUiLabel?: Maybe<CreateUiLabelResponse>;
  createUserAdmin?: Maybe<CommonMessageResponse>;
  deleteConfig?: Maybe<CommonMessageResponse>;
  deleteEvent?: Maybe<CommonMessageResponse>;
  deleteNotification?: Maybe<CommonMessageResponse>;
  deleteRole?: Maybe<CommonMessageResponse>;
  deleteUiLabel?: Maybe<CommonMessageResponse>;
  deleteUser?: Maybe<CommonMessageResponse>;
  deleteUserAdmin?: Maybe<CommonMessageResponse>;
  disableAdminUserAdmin?: Maybe<CommonMessageResponse>;
  disableUser?: Maybe<CommonMessageResponse>;
  emailOTPVerification?: Maybe<CommonMessageResponse>;
  emailVerificationAdmin?: Maybe<CommonMessageResponse>;
  emailVerificationUser?: Maybe<CommonMessageResponse>;
  firebaseLogin?: Maybe<LoginResponse>;
  forgotPassword?: Maybe<CommonMessageResponse>;
  forgotPasswordAdmin?: Maybe<CommonMessageResponse>;
  invalidateUiLabelCache?: Maybe<CommonMessageResponse>;
  loginAdminUser?: Maybe<LoginResponse>;
  loginUser?: Maybe<LoginResponse>;
  logoutAdminUser?: Maybe<LogoutResponse>;
  logoutUser?: Maybe<LogoutResponse>;
  mobileOtpVerification?: Maybe<CommonMessageResponse>;
  refreshAdminToken?: Maybe<RefreshTokenResponse>;
  refreshToken?: Maybe<RefreshTokenResponse>;
  requestExportData?: Maybe<CommonMessageResponse>;
  resendOTPVerificationEmail?: Maybe<CommonMessageResponse>;
  resendVerificationEmailAdmin?: Maybe<CommonMessageResponse>;
  resendVerificationEmailUser?: Maybe<CommonMessageResponse>;
  sendDeleteUserAdminOtp?: Maybe<CommonMessageResponse>;
  sendDeleteUserOtp?: Maybe<CommonMessageResponse>;
  sendEventInvitation?: Maybe<CommonMessageResponse>;
  sendMobileVerifyOtp?: Maybe<CommonMessageResponse>;
  signUp?: Maybe<CommonMessageResponse>;
  syncSearchIndex?: Maybe<SyncSearchIndexResponse>;
  updateAdminUserAdmin?: Maybe<UpdateUserAdminResponse>;
  updateConfig?: Maybe<UpdateConfigResponse>;
  updateEvent?: Maybe<CreateEventResponse>;
  updateEventJoinRequest?: Maybe<CommonMessageResponse>;
  updatePassword?: Maybe<CommonMessageResponse>;
  updatePasswordAdmin?: Maybe<CommonMessageResponse>;
  updateRole?: Maybe<UpdateRoleResponse>;
  updateUiLabel?: Maybe<UpdateUiLabelResponse>;
  updateUser?: Maybe<UpdateUserResponse>;
  updateUserAdmin?: Maybe<CommonMessageResponse>;
  upsertUserAdminPreference?: Maybe<UpsertUserPreferenceResponse>;
  upsertUserPreference?: Maybe<UpsertUserPreferenceResponse>;
  verifyDeleteUserAdminOtp?: Maybe<CommonMessageResponse>;
  verifyDeleteUserOtp?: Maybe<CommonMessageResponse>;
  verifyEmailVerificationToken?: Maybe<CommonMessageResponse>;
  verifyEmailVerificationTokenAdmin?: Maybe<CommonMessageResponse>;
  verifyResetToken?: Maybe<CommonMessageResponse>;
  verifyResetTokenAdmin?: Maybe<CommonMessageResponse>;
};

export type MutationBulkDeleteAdminUserAdminArgs = {
  where: BulkUpdateInput;
};

export type MutationBulkDeleteUserAdminArgs = {
  where: BulkUpdateInput;
};

export type MutationBulkUpdateAdminUserAdminArgs = {
  data: BulkUpdateDataInput;
  where: BulkUpdateInput;
};

export type MutationBulkUpdateUserAdminArgs = {
  data: BulkUpdateDataInput;
  where: BulkUpdateInput;
};

export type MutationChangePasswordArgs = {
  data: ChangePasswordInput;
};

export type MutationChangePasswordAdminArgs = {
  data: ChangePasswordInput;
};

export type MutationCreateAdminUserAdminArgs = {
  data: CreateAdminUserDataInput;
};

export type MutationCreateConfigArgs = {
  data: CreateConfigInput;
};

export type MutationCreateEventArgs = {
  data: CreateEventInput;
};

export type MutationCreateEventJoinRequestArgs = {
  where: EventUniqueInput;
};

export type MutationCreateImportJobAdminArgs = {
  data: ImportExportJobData;
};

export type MutationCreateRoleArgs = {
  data: CreateRoleInput;
};

export type MutationCreateUiLabelArgs = {
  data: CreateUiLabelInput;
};

export type MutationCreateUserAdminArgs = {
  data: CreateUserInput;
};

export type MutationDeleteConfigArgs = {
  where: ConfigUniqueInput;
};

export type MutationDeleteEventArgs = {
  where: DeleteEventUniqueInput;
};

export type MutationDeleteNotificationArgs = {
  where: DeleteNotificationUniqueInput;
};

export type MutationDeleteRoleArgs = {
  where: RoleUniqueInput;
};

export type MutationDeleteUiLabelArgs = {
  where: UiLabelUniqueInput;
};

export type MutationDisableAdminUserAdminArgs = {
  data: DisableUserData;
  where: UserWhereUniqueInput;
};

export type MutationDisableUserArgs = {
  data: DisableUserData;
  where: UserWhereUniqueInput;
};

export type MutationEmailOtpVerificationArgs = {
  data: EmailOtpVerificationInput;
};

export type MutationEmailVerificationAdminArgs = {
  data: EmailVerificationAdminInput;
};

export type MutationEmailVerificationUserArgs = {
  data: EmailVerificationUserInput;
};

export type MutationFirebaseLoginArgs = {
  data: FirebaseLoginDataInput;
};

export type MutationForgotPasswordArgs = {
  data: ForgotPasswordInput;
};

export type MutationForgotPasswordAdminArgs = {
  data: ForgotPasswordInput;
};

export type MutationLoginAdminUserArgs = {
  data: LoginUserInput;
};

export type MutationLoginUserArgs = {
  data: LoginUserInput;
};

export type MutationMobileOtpVerificationArgs = {
  data: MobileOtpVerificationInput;
};

export type MutationRefreshAdminTokenArgs = {
  data: RefreshTokenInput;
};

export type MutationRefreshTokenArgs = {
  data: RefreshTokenInput;
};

export type MutationRequestExportDataArgs = {
  where: ExportRequestInput;
};

export type MutationResendOtpVerificationEmailArgs = {
  data: ResendOtpInput;
};

export type MutationResendVerificationEmailAdminArgs = {
  where: ResendVerificationEmailAdminWhereInput;
};

export type MutationResendVerificationEmailUserArgs = {
  where: ResendVerificationEmailUserWhereInput;
};

export type MutationSendEventInvitationArgs = {
  data?: InputMaybe<UserWhereUniqueInput>;
  where: EventUniqueInput;
};

export type MutationSignUpArgs = {
  data: SignUpInput;
};

export type MutationSyncSearchIndexArgs = {
  data: SyncSearchIndexInput;
};

export type MutationUpdateAdminUserAdminArgs = {
  data: UpdateUserAdminInput;
  where: UpdateUserUniqueInput;
};

export type MutationUpdateConfigArgs = {
  data: UpdateConfigInput;
  where: ConfigUniqueInput;
};

export type MutationUpdateEventArgs = {
  data: UpdateEventInput;
  where: EventUniqueInput;
};

export type MutationUpdateEventJoinRequestArgs = {
  data?: InputMaybe<UpdateEventJoinRequestInput>;
  where: EventUniqueInput;
};

export type MutationUpdatePasswordArgs = {
  data: UpdatePasswordInput;
};

export type MutationUpdatePasswordAdminArgs = {
  data: UpdatePasswordInput;
};

export type MutationUpdateRoleArgs = {
  data: UpdateRoleInput;
  where: RoleUniqueInput;
};

export type MutationUpdateUiLabelArgs = {
  data: UpdateUiLabelInput;
  where: UiLabelUniqueInput;
};

export type MutationUpdateUserArgs = {
  data: UpdateUserInput;
};

export type MutationUpdateUserAdminArgs = {
  data: UpdateUserInput;
  where: UpdateUserUniqueInput;
};

export type MutationUpsertUserAdminPreferenceArgs = {
  data: UpsertUserPreferenceInput;
};

export type MutationUpsertUserPreferenceArgs = {
  data: UpsertUserPreferenceInput;
};

export type MutationVerifyDeleteUserAdminOtpArgs = {
  data: VerifyDeleteUserOtpAdminData;
};

export type MutationVerifyDeleteUserOtpArgs = {
  data: VerifyDeleteUserOtpData;
};

export type MutationVerifyEmailVerificationTokenArgs = {
  data: VerifyEmailVerificationTokenInput;
};

export type MutationVerifyEmailVerificationTokenAdminArgs = {
  data: VerifyEmailVerificationTokenInput;
};

export type MutationVerifyResetTokenArgs = {
  data: VerifyResetTokenInput;
};

export type MutationVerifyResetTokenAdminArgs = {
  data: VerifyResetTokenInput;
};

export type Notification = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  hasRead?: Maybe<Scalars['Boolean']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  receiverId?: Maybe<Scalars['ID']['output']>;
  refData?: Maybe<Scalars['JSON']['output']>;
  refType?: Maybe<Scalars['String']['output']>;
  senderId?: Maybe<Scalars['ID']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type NotificationFilterInput = {
  hasRead?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type NotificationPreferenceItem = {
  email?: Maybe<Scalars['Boolean']['output']>;
  inApp?: Maybe<Scalars['Boolean']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  push?: Maybe<Scalars['Boolean']['output']>;
  sms?: Maybe<Scalars['Boolean']['output']>;
};

export type NotificationPreferenceItemInput = {
  email: Scalars['Boolean']['input'];
  inApp: Scalars['Boolean']['input'];
  key: Scalars['String']['input'];
  push: Scalars['Boolean']['input'];
  sms: Scalars['Boolean']['input'];
};

export type NotificationResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<Notification>>>;
};

export type NotificationSortInput = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn?: InputMaybe<NotificationSortOnEnum>;
};

export enum NotificationSortOnEnum {
  CreatedAt = 'createdAt',
}

export type PermissionInput = {
  key?: InputMaybe<Scalars['String']['input']>;
  level?: InputMaybe<Scalars['String']['input']>;
};

export type PublicConfigFilterInput = {
  dataType?: InputMaybe<ConfigDataType>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Limit']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type PublicConfigsResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<Config>>>;
};

export type Query = {
  admin?: Maybe<AdminUserResponse>;
  admins?: Maybe<AdminsResponse>;
  config?: Maybe<ConfigResponse>;
  configs?: Maybe<ConfigsResponse>;
  dynamicMessage?: Maybe<CommonMessageResponse>;
  event?: Maybe<EventResponse>;
  events?: Maybe<EventsResponse>;
  getImportUsersUploadSignedUrlAdmin?: Maybe<ImportSignedUrlResponse>;
  getJobDataAdmin?: Maybe<GetJobDataResponse>;
  getProfileImageUploadSignedUrl?: Maybe<SignedUrlResponse>;
  me?: Maybe<User>;
  notifications?: Maybe<NotificationResponse>;
  publicConfigs?: Maybe<PublicConfigsResponse>;
  role?: Maybe<Role>;
  rolePermissions?: Maybe<Array<Maybe<RolePermission>>>;
  roles?: Maybe<RolesRes>;
  uiLabel?: Maybe<UiLabel>;
  uiLabels?: Maybe<UiLabelsRes>;
  user?: Maybe<UserResponse>;
  userAdminPreference?: Maybe<UserPreference>;
  userKpiData?: Maybe<UserKpiData>;
  userPreference?: Maybe<UserPreference>;
  users?: Maybe<UsersResponse>;
};

export type QueryAdminArgs = {
  where: WhereAdminInput;
};

export type QueryAdminsArgs = {
  filter?: InputMaybe<AdminsFilterInput>;
  sort?: InputMaybe<Array<InputMaybe<AdminsSortInput>>>;
};

export type QueryConfigArgs = {
  where: ConfigUniqueInput;
};

export type QueryConfigsArgs = {
  filter?: InputMaybe<ConfigFilterInput>;
  sort?: InputMaybe<Array<InputMaybe<ConfigSortInput>>>;
};

export type QueryDynamicMessageArgs = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type QueryEventArgs = {
  where: EventUniqueInput;
};

export type QueryEventsArgs = {
  filter?: InputMaybe<EventFilters>;
  sort?: InputMaybe<Array<InputMaybe<EventSort>>>;
};

export type QueryGetJobDataAdminArgs = {
  filter: GetJobDataFilter;
  sort?: InputMaybe<Array<InputMaybe<GetJobDataSort>>>;
};

export type QueryGetProfileImageUploadSignedUrlArgs = {
  data: GetProfileImageUploadSignedUrlInput;
};

export type QueryNotificationsArgs = {
  filter?: InputMaybe<NotificationFilterInput>;
  sort?: InputMaybe<NotificationSortInput>;
};

export type QueryPublicConfigsArgs = {
  filter?: InputMaybe<PublicConfigFilterInput>;
  sort?: InputMaybe<Array<InputMaybe<ConfigSortInput>>>;
};

export type QueryRoleArgs = {
  where: RoleUniqueInput;
};

export type QueryRolePermissionsArgs = {
  filter: RolePermissionsFilterInput;
};

export type QueryRolesArgs = {
  filter: RolesFilters;
  sort?: InputMaybe<Array<RolesSort>>;
};

export type QueryUiLabelArgs = {
  where: UiLabelUniqueInput;
};

export type QueryUiLabelsArgs = {
  filter: UiLabelsFilters;
  sort?: InputMaybe<Array<UiLabelsSort>>;
};

export type QueryUserArgs = {
  where: WhereUserInput;
};

export type QueryUserAdminPreferenceArgs = {
  filter: UserAdminPreferenceFilterInput;
};

export type QueryUserPreferenceArgs = {
  filter: UserPreferenceFilterInput;
};

export type QueryUsersArgs = {
  filter?: InputMaybe<UserFilterInput>;
  sort?: InputMaybe<Array<InputMaybe<UsersSortInput>>>;
};

export type RefreshTokenInput = {
  refreshToken: Scalars['String']['input'];
};

export type RefreshTokenResponse = {
  accessToken?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};

export type ResendOtpInput = {
  email: Scalars['String']['input'];
};

export type ResendVerificationEmailAdminWhereInput = {
  email: Scalars['String']['input'];
};

export type ResendVerificationEmailUserWhereInput = {
  email: Scalars['String']['input'];
};

export type Role = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  permissions?: Maybe<Array<Maybe<Scalars['JSON']['output']>>>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type RolePermission = {
  config?: Maybe<Scalars['JSON']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type RolePermissionsFilterInput = {
  type: UserTypeEnum;
};

export type RoleUniqueInput = {
  id: Scalars['ID']['input'];
};

export type RolesFilters = {
  limit?: InputMaybe<Scalars['Limit']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  type: UserTypeEnum;
};

export type RolesRes = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<Role>>>;
};

export type RolesSort = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn: RolesSortField;
};

export enum RolesSortField {
  CreatedAt = 'createdAt',
  Name = 'name',
}

export type SignUpInput = {
  address1?: InputMaybe<Scalars['String']['input']>;
  address2?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  email: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  mobileNo?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  state?: InputMaybe<Scalars['String']['input']>;
  timezone?: InputMaybe<Scalars['String']['input']>;
  zipcode?: InputMaybe<Scalars['String']['input']>;
};

export type SignedUrlResponse = {
  key?: Maybe<Scalars['String']['output']>;
  signedUrl?: Maybe<Scalars['String']['output']>;
};

export enum SortOrder {
  Asc = 'ASC',
  Desc = 'DESC',
}

export type SyncSearchIndexInput = {
  fields?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  index: Scalars['String']['input'];
  maxLimit?: InputMaybe<Scalars['Int']['input']>;
  reSyncIndex?: InputMaybe<Scalars['Boolean']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type SyncSearchIndexResponse = {
  message?: Maybe<Scalars['String']['output']>;
};

export type UiLabel = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  key?: Maybe<Scalars['String']['output']>;
  labelType?: Maybe<UiLabelType>;
  languageCode?: Maybe<Scalars['String']['output']>;
  referenceImageId?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export enum UiLabelType {
  Message = 'MESSAGE',
  Ui = 'UI',
}

export type UiLabelUniqueInput = {
  id: Scalars['ID']['input'];
};

export type UiLabelsFilters = {
  limit?: InputMaybe<Scalars['Limit']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type UiLabelsRes = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<UiLabel>>>;
};

export type UiLabelsSort = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn: UiLabelsSortField;
};

export enum UiLabelsSortField {
  CreatedAt = 'createdAt',
  Key = 'key',
}

export type UpdateAdminProfileInput = {
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  mobileNo?: InputMaybe<Scalars['String']['input']>;
  profileImage?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateConfigInput = {
  dataType?: InputMaybe<ConfigDataType>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  key?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<ConfigTypeEnum>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateConfigResponse = {
  data?: Maybe<Config>;
  message?: Maybe<Scalars['String']['output']>;
};

export type UpdateEventInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  eventDate?: InputMaybe<Scalars['DateTime']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateEventJoinRequestInput = {
  status?: InputMaybe<EventJoinRequestStatus>;
};

export type UpdatePasswordInput = {
  password: Scalars['String']['input'];
  token: Scalars['String']['input'];
  uid: Scalars['ID']['input'];
};

export type UpdateRoleInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  permissions: Array<PermissionInput>;
};

export type UpdateRoleResponse = {
  data?: Maybe<Role>;
  message?: Maybe<Scalars['String']['output']>;
};

export type UpdateUiLabelInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  referenceImageId?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUiLabelResponse = {
  data?: Maybe<UiLabel>;
  message?: Maybe<Scalars['String']['output']>;
};

export type UpdateUserAdminInput = {
  firstName?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  profileImage?: InputMaybe<Scalars['String']['input']>;
  roles?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type UpdateUserAdminResponse = {
  message?: Maybe<Scalars['String']['output']>;
};

export type UpdateUserInput = {
  address1?: InputMaybe<Scalars['String']['input']>;
  address2?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  mobileNo?: InputMaybe<Scalars['String']['input']>;
  profileImage?: InputMaybe<Scalars['String']['input']>;
  roles?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  state?: InputMaybe<Scalars['String']['input']>;
  zipcode?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserResponse = {
  data?: Maybe<User>;
  message?: Maybe<Scalars['String']['output']>;
};

export type UpdateUserUniqueInput = {
  id: Scalars['ID']['input'];
};

export type UpsertUserPreferenceInput = {
  type: UserPreferenceType;
  value: Array<NotificationPreferenceItemInput>;
};

export type UpsertUserPreferenceResponse = {
  data?: Maybe<UserPreference>;
  message?: Maybe<Scalars['String']['output']>;
};

export type User = {
  address1?: Maybe<Scalars['String']['output']>;
  address2?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  disabledAt?: Maybe<Scalars['DateTime']['output']>;
  disabledBy?: Maybe<Scalars['ID']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  lastActiveOn?: Maybe<Scalars['DateTime']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  mobileNo?: Maybe<Scalars['String']['output']>;
  profileImage?: Maybe<Scalars['String']['output']>;
  roles?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  state?: Maybe<Scalars['String']['output']>;
  unReadCount?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  zipcode?: Maybe<Scalars['String']['output']>;
};

export type UserAdminPreferenceFilterInput = {
  type: UserPreferenceType;
};

export type UserFilterInput = {
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  roles?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  search?: InputMaybe<Scalars['String']['input']>;
  skip?: InputMaybe<Scalars['Int']['input']>;
};

export type UserKpiData = {
  activeUsers?: Maybe<Scalars['Int']['output']>;
  deactivatedUsers?: Maybe<Scalars['Int']['output']>;
  idleUsers?: Maybe<Scalars['Int']['output']>;
  totalUsers?: Maybe<Scalars['Int']['output']>;
};

export type UserPreference = {
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id?: Maybe<Scalars['ID']['output']>;
  type?: Maybe<UserPreferenceType>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  userId?: Maybe<Scalars['ID']['output']>;
  userType?: Maybe<UserTypeEnum>;
  value?: Maybe<Array<Maybe<NotificationPreferenceItem>>>;
};

export type UserPreferenceFilterInput = {
  type: UserPreferenceType;
};

export enum UserPreferenceType {
  Notification = 'NOTIFICATION',
}

export type UserResponse = {
  message?: Maybe<Scalars['String']['output']>;
  user?: Maybe<User>;
};

export enum UserTypeEnum {
  Admin = 'ADMIN',
  User = 'USER',
}

export type UserWhereUniqueInput = {
  id: Scalars['ID']['input'];
};

export type UsersResponse = {
  count?: Maybe<Scalars['Int']['output']>;
  data?: Maybe<Array<Maybe<User>>>;
};

export type UsersSortInput = {
  sortBy?: InputMaybe<SortOrder>;
  sortOn?: InputMaybe<UsersSortOnEnum>;
};

export enum UsersSortOnEnum {
  CreatedAt = 'createdAt',
  Email = 'email',
  FirstName = 'firstName',
}

export type ValuesData = {
  languageCode: Scalars['String']['input'];
  value: Scalars['String']['input'];
};

export type VerifyDeleteUserOtpAdminData = {
  otp?: InputMaybe<Scalars['String']['input']>;
};

export type VerifyDeleteUserOtpData = {
  otp?: InputMaybe<Scalars['String']['input']>;
};

export type VerifyEmailVerificationTokenInput = {
  token: Scalars['String']['input'];
  uid: Scalars['ID']['input'];
};

export type VerifyResetTokenInput = {
  token: Scalars['String']['input'];
  uid: Scalars['ID']['input'];
};

export type WhereAdminInput = {
  id: Scalars['ID']['input'];
};

export type WhereUserInput = {
  id: Scalars['ID']['input'];
};

export type UserFragmentFragment = {
  id?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  profileImage?: string | null;
  roles?: Array<string | null> | null;
};

export type LoginAdminUserMutationVariables = Exact<{
  data: LoginUserInput;
}>;

export type LoginAdminUserMutation = {
  loginAdminUser?: {
    message?: string | null;
    accessToken?: string | null;
    refreshToken?: string | null;
    data?: UserFragmentFragment | null;
  } | null;
};

export type LogoutAdminUserMutationVariables = Exact<{ [key: string]: never }>;

export type LogoutAdminUserMutation = {
  logoutAdminUser?: { message?: string | null } | null;
};

export type RefreshTokenMutationVariables = Exact<{
  data: RefreshTokenInput;
}>;

export type RefreshTokenMutation = {
  refreshToken?: { accessToken?: string | null } | null;
};

export type ForgotPasswordAdminMutationVariables = Exact<{
  data: ForgotPasswordInput;
}>;

export type ForgotPasswordAdminMutation = {
  forgotPasswordAdmin?: { message?: string | null } | null;
};

export type MeQueryVariables = Exact<{ [key: string]: never }>;

export type MeQuery = { me?: UserFragmentFragment | null };

export type AdminsQueryVariables = Exact<{
  filter?: InputMaybe<AdminsFilterInput>;
  sort?: InputMaybe<
    Array<InputMaybe<AdminsSortInput>> | InputMaybe<AdminsSortInput>
  >;
}>;

export type AdminsQuery = {
  admins?: {
    count?: number | null;
    data?: Array<{
      id?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      email?: string | null;
      profileImage?: string | null;
    } | null> | null;
  } | null;
};

export const UserFragmentFragmentDoc = gql`
  fragment UserFragment on User {
    id
    firstName
    lastName
    email
    profileImage
    roles
  }
`;
export const LoginAdminUserDocument = gql`
  mutation LoginAdminUser($data: LoginUserInput!) {
    loginAdminUser(data: $data) {
      data {
        ...UserFragment
      }
      message
      accessToken
      refreshToken
    }
  }
  ${UserFragmentFragmentDoc}
`;
export const LogoutAdminUserDocument = gql`
  mutation LogoutAdminUser {
    logoutAdminUser {
      message
    }
  }
`;
export const RefreshTokenDocument = gql`
  mutation RefreshToken($data: RefreshTokenInput!) {
    refreshToken(data: $data) {
      accessToken
    }
  }
`;
export const ForgotPasswordAdminDocument = gql`
  mutation ForgotPasswordAdmin($data: ForgotPasswordInput!) {
    forgotPasswordAdmin(data: $data) {
      message
    }
  }
`;
export const MeDocument = gql`
  query Me {
    me {
      ...UserFragment
    }
  }
  ${UserFragmentFragmentDoc}
`;
export const AdminsDocument = gql`
  query Admins($filter: AdminsFilterInput, $sort: [AdminsSortInput]) {
    admins(filter: $filter, sort: $sort) {
      count
      data {
        id
        firstName
        lastName
        email
        profileImage
      }
    }
  }
`;

export type SdkFunctionWrapper = <T>(
  action: (requestHeaders?: Record<string, string>) => Promise<T>,
  operationName: string,
  operationType?: string,
  variables?: any,
) => Promise<T>;

const defaultWrapper: SdkFunctionWrapper = (
  action,
  _operationName,
  _operationType,
  _variables,
) => action();

export function getSdk(
  client: GraphQLClient,
  withWrapper: SdkFunctionWrapper = defaultWrapper,
) {
  return {
    LoginAdminUser(
      variables: LoginAdminUserMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<LoginAdminUserMutation> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<LoginAdminUserMutation>({
            document: LoginAdminUserDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'LoginAdminUser',
        'mutation',
        variables,
      );
    },
    LogoutAdminUser(
      variables?: LogoutAdminUserMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<LogoutAdminUserMutation> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<LogoutAdminUserMutation>({
            document: LogoutAdminUserDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'LogoutAdminUser',
        'mutation',
        variables,
      );
    },
    RefreshToken(
      variables: RefreshTokenMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<RefreshTokenMutation> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<RefreshTokenMutation>({
            document: RefreshTokenDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'RefreshToken',
        'mutation',
        variables,
      );
    },
    ForgotPasswordAdmin(
      variables: ForgotPasswordAdminMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<ForgotPasswordAdminMutation> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<ForgotPasswordAdminMutation>({
            document: ForgotPasswordAdminDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'ForgotPasswordAdmin',
        'mutation',
        variables,
      );
    },
    Me(
      variables?: MeQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<MeQuery> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<MeQuery>({
            document: MeDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'Me',
        'query',
        variables,
      );
    },
    Admins(
      variables?: AdminsQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
      signal?: RequestInit['signal'],
    ): Promise<AdminsQuery> {
      return withWrapper(
        wrappedRequestHeaders =>
          client.request<AdminsQuery>({
            document: AdminsDocument,
            variables,
            requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders },
            signal,
          }),
        'Admins',
        'query',
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
