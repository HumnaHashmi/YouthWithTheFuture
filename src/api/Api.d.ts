/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** @format int32 */
export declare enum HttpStatusCode {
  Value100 = 100,
  Value101 = 101,
  Value102 = 102,
  Value103 = 103,
  Value200 = 200,
  Value201 = 201,
  Value202 = 202,
  Value203 = 203,
  Value204 = 204,
  Value205 = 205,
  Value206 = 206,
  Value207 = 207,
  Value208 = 208,
  Value226 = 226,
  Value300 = 300,
  Value301 = 301,
  Value302 = 302,
  Value303 = 303,
  Value304 = 304,
  Value305 = 305,
  Value306 = 306,
  Value307 = 307,
  Value308 = 308,
  Value400 = 400,
  Value401 = 401,
  Value402 = 402,
  Value403 = 403,
  Value404 = 404,
  Value405 = 405,
  Value406 = 406,
  Value407 = 407,
  Value408 = 408,
  Value409 = 409,
  Value410 = 410,
  Value411 = 411,
  Value412 = 412,
  Value413 = 413,
  Value414 = 414,
  Value415 = 415,
  Value416 = 416,
  Value417 = 417,
  Value421 = 421,
  Value422 = 422,
  Value423 = 423,
  Value424 = 424,
  Value426 = 426,
  Value428 = 428,
  Value429 = 429,
  Value431 = 431,
  Value451 = 451,
  Value500 = 500,
  Value501 = 501,
  Value502 = 502,
  Value503 = 503,
  Value504 = 504,
  Value505 = 505,
  Value506 = 506,
  Value507 = 507,
  Value508 = 508,
  Value510 = 510,
  Value511 = 511,
}
export interface BOLAddBook {
  title?: string | null;
  author?: string | null;
  descrption?: string | null;
  /**
   * @format int32
   * @default 1
   */
  bookingTypeId?: number;
  bookPircturePath?: string | null;
  bookLink?: string | null;
  bookFile?: string | null;
  isFreshRead?: boolean;
  freshReadContent?: string | null;
}
export interface BOLAddBookReview {
  /** @format int32 */
  bookId?: number;
  /** @format int32 */
  userId?: number;
  review?: string | null;
  isCommunityShared?: boolean;
}
export interface BOLAddEventReservation {
  /** @format int32 */
  userId?: number;
  /** @format int32 */
  eventId?: number;
  isReservation?: boolean;
}
export interface BOLAuthCodeRequest {
  authCode?: string | null;
  /**
   * @format int32
   * @default 1
   */
  authCodeTypeId?: number;
  userEmail?: string | null;
}
export interface BOLBook {
  /** @format int32 */
  id?: number;
  identifier?: string | null;
  /** @format date-time */
  createdOn?: string;
  /** @format date-time */
  updatedOn?: string;
  isActive?: boolean;
  title?: string | null;
  author?: string | null;
  descrption?: string | null;
  /**
   * @format int32
   * @default 1
   */
  bookingTypeId?: number;
  bookPircturePath?: string | null;
  bookLink?: string | null;
  bookFile?: string | null;
  isFreshRead?: boolean;
  freshReadContent?: string | null;
  /** @format int32 */
  status?: number;
}
export interface BOLBookBOLPagedListResponse {
  list?: BOLBook[] | null;
  /** @format double */
  recordCount?: number;
  statusCode?: HttpStatusCode;
}
export interface BOLBookBOLPagedListResponseBOLApiResponse {
  statusCode?: HttpStatusCode;
  message?: string | null;
  data?: BOLBookBOLPagedListResponse;
}
export interface BOLBookReview {
  /** @format int32 */
  id?: number;
  identifier?: string | null;
  /** @format date-time */
  createdOn?: string;
  /** @format date-time */
  updatedOn?: string;
  isActive?: boolean;
  /** @format int32 */
  bookId?: number;
  /** @format int32 */
  userId?: number;
  review?: string | null;
  isCommunityShared?: boolean;
}
export interface BOLBookReviewBOLApiResponse {
  statusCode?: HttpStatusCode;
  message?: string | null;
  data?: BOLBookReview;
}
export interface BOLForgetPassword {
  emailAddress?: string | null;
}
export interface BOLLogin {
  email?: string | null;
  password?: string | null;
}
export interface BOLPageList {
  /**
   * @format int32
   * @default 1
   */
  pageNumber?: number;
  /**
   * @format int32
   * @default 10
   */
  pageSize?: number;
  /** @format int32 */
  recordCount?: number;
  searchTerm?: string | null;
  /**
   * @format int32
   * @default 0
   */
  bookTypeId?: number;
  /**
   * @format int32
   * @default 0
   */
  eventTypeId?: number;
  /** @format int32 */
  userId?: number;
}
export interface BOLRegister {
  /**
   * @format int32
   * @default 1
   */
  userTypeId?: number;
  email?: string | null;
  password?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phonenumber?: string | null;
}
export interface BOLResetPassword {
  /**
   * @format int32
   * @default 2
   */
  emailTypeId?: number;
  userEmail?: string | null;
  newPassword?: string | null;
  confirmPassword?: string | null;
}
export interface BOLUpdateUserBook {
  /** @format int32 */
  bookId?: number;
  /** @format int32 */
  userId?: number;
  /**
   * @format int32
   * @default 1
   */
  status?: number;
}
export interface BOLUser {
  /** @format int32 */
  id?: number;
  identifier?: string | null;
  /** @format date-time */
  createdOn?: string;
  /** @format date-time */
  updatedOn?: string;
  isActive?: boolean;
  email?: string | null;
  password?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;
  phonenumber?: string | null;
  /** @format int32 */
  userTypeId?: number;
  profession?: string | null;
  mentor?: string | null;
  location?: string | null;
  isVerified?: boolean;
  proileProfilePictureURL?: string | null;
}
export interface BOLUserBOLApiResponse {
  statusCode?: HttpStatusCode;
  message?: string | null;
  data?: BOLUser;
}
export interface BOLUserInfoResponse {
  user?: BOLUser;
  authToken?: string | null;
}
export interface BOLUserInfoResponseBOLApiResponse {
  statusCode?: HttpStatusCode;
  message?: string | null;
  data?: BOLUserInfoResponse;
}
export interface BolUserBook {
  /** @format int32 */
  id?: number;
  identifier?: string | null;
  /** @format date-time */
  createdOn?: string;
  /** @format date-time */
  updatedOn?: string;
  isActive?: boolean;
  /** @format int32 */
  bookId?: number;
  /** @format int32 */
  userId?: number;
  /**
   * @format int32
   * @default 1
   */
  status?: number;
}
export interface BolUserBookBOLApiResponse {
  statusCode?: HttpStatusCode;
  message?: string | null;
  data?: BolUserBook;
}
export interface BooleanBOLApiResponse {
  statusCode?: HttpStatusCode;
  message?: string | null;
  data?: boolean;
}
export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;
export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}
export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;
export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}
export interface HttpResponse<D extends unknown, E extends unknown = unknown>
  extends Response {
  data: D;
  error: E;
}
type CancelToken = Symbol | string | number;
export declare enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}
export declare class HttpClient<SecurityDataType = unknown> {
  baseUrl: string;
  private securityData;
  private securityWorker?;
  private abortControllers;
  private customFetch;
  private baseApiParams;
  constructor(apiConfig?: ApiConfig<SecurityDataType>);
  setSecurityData: (data: SecurityDataType | null) => void;
  protected encodeQueryParam(key: string, value: any): string;
  protected addQueryParam(query: QueryParamsType, key: string): string;
  protected addArrayQueryParam(query: QueryParamsType, key: string): any;
  protected toQueryString(rawQuery?: QueryParamsType): string;
  protected addQueryParams(rawQuery?: QueryParamsType): string;
  private contentFormatters;
  protected mergeRequestParams(
    params1: RequestParams,
    params2?: RequestParams,
  ): RequestParams;
  protected createAbortSignal: (
    cancelToken: CancelToken,
  ) => AbortSignal | undefined;
  abortRequest: (cancelToken: CancelToken) => void;
  request: <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams) => Promise<HttpResponse<T, E>>;
}
/**
 * @title API
 * @version v1
 */
export declare class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api: {
    /**
     * No description
     *
     * @tags Auth
     * @name AuthRegisterCreate
     * @request POST:/api/Auth/Register
     * @secure
     */
    authRegisterCreate: (
      data: BOLRegister,
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLUserBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Auth
     * @name AuthLoginCreate
     * @request POST:/api/Auth/Login
     * @secure
     */
    authLoginCreate: (
      data: BOLLogin,
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLUserInfoResponseBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Auth
     * @name AuthForgotPasswordCreate
     * @request POST:/api/Auth/ForgotPassword
     * @secure
     */
    authForgotPasswordCreate: (
      data: BOLForgetPassword,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Auth
     * @name AuthChangePasswordCreate
     * @request POST:/api/Auth/ChangePassword
     * @secure
     */
    authChangePasswordCreate: (
      data: BOLResetPassword,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Auth
     * @name AuthVerifyAuthCodeCreate
     * @request POST:/api/Auth/VerifyAuthCode
     * @secure
     */
    authVerifyAuthCodeCreate: (
      data: BOLAuthCodeRequest,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Auth
     * @name AuthResendAuthCodeCreate
     * @request POST:/api/Auth/ResendAuthCode
     * @secure
     */
    authResendAuthCodeCreate: (
      query?: {
        emailAddress?: string;
        /**
         * @format int32
         * @default 1
         */
        AuthCodeTypeId?: number;
      },
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Auth
     * @name AuthLogoutCreate
     * @request POST:/api/Auth/Logout
     * @secure
     */
    authLogoutCreate: (
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookGetBookPageListCreate
     * @request POST:/api/Book/GetBookPageList
     * @secure
     */
    bookGetBookPageListCreate: (
      data: BOLPageList,
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLBookBOLPagedListResponseBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookGetFreshReadBookPageListCreate
     * @request POST:/api/Book/GetFreshReadBookPageList
     * @secure
     */
    bookGetFreshReadBookPageListCreate: (
      data: BOLPageList,
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLBookBOLPagedListResponseBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookMyBookPageListCreate
     * @request POST:/api/Book/MyBookPageList
     * @secure
     */
    bookMyBookPageListCreate: (
      data: BOLPageList,
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLBookBOLPagedListResponseBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookUpdateUserBookStatusCreate
     * @request POST:/api/Book/UpdateUserBookStatus
     * @secure
     */
    bookUpdateUserBookStatusCreate: (
      data: BOLUpdateUserBook,
      params?: RequestParams,
    ) => Promise<HttpResponse<BolUserBookBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookGetUserBookReviewList
     * @request GET:/api/Book/GetUserBookReview
     * @secure
     */
    bookGetUserBookReviewList: (
      query?: {
        /** @format int32 */
        BookId?: number;
        /**
         * @format int32
         * @default 0
         */
        UserId?: number;
      },
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLBookReviewBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookAddBookReviewCreate
     * @request POST:/api/Book/AddBookReview
     * @secure
     */
    bookAddBookReviewCreate: (
      data: BOLAddBookReview,
      params?: RequestParams,
    ) => Promise<HttpResponse<BOLBookReviewBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Book
     * @name BookAddBookCreate
     * @request POST:/api/Book/AddBook
     * @secure
     */
    bookAddBookCreate: (
      data: BOLAddBook,
      params?: RequestParams,
    ) => Promise<HttpResponse<BooleanBOLApiResponse, any>>;
    /**
     * No description
     *
     * @tags Common
     * @name CommonUploadProfilePictureCreate
     * @request POST:/api/Common/UploadProfilePicture
     * @secure
     */
    commonUploadProfilePictureCreate: (
      data: {
        /** @format binary */
        fIile?: File;
      },
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Common
     * @name CommonUploadBookPictureCreate
     * @request POST:/api/Common/UploadBookPicture
     * @secure
     */
    commonUploadBookPictureCreate: (
      data: {
        /** @format binary */
        fIile?: File;
      },
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Common
     * @name CommonUploadBookFileCreate
     * @request POST:/api/Common/UploadBookFile
     * @secure
     */
    commonUploadBookFileCreate: (
      data: {
        /** @format binary */
        fIile?: File;
      },
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Event
     * @name EventGetEventPageListCreate
     * @request POST:/api/Event/GetEventPageList
     * @secure
     */
    eventGetEventPageListCreate: (
      data: BOLPageList,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Event
     * @name EventGetEventDetailByIdentifierDetail
     * @request GET:/api/Event/GetEventDetailByIdentifier/{identifier}
     * @secure
     */
    eventGetEventDetailByIdentifierDetail: (
      identifier: string,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Event
     * @name EventAddEventReservationCreate
     * @request POST:/api/Event/AddEventReservation
     * @secure
     */
    eventAddEventReservationCreate: (
      data: BOLAddEventReservation,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Event
     * @name EventGetUserEventReservationCreate
     * @request POST:/api/Event/GetUserEventReservation
     * @secure
     */
    eventGetUserEventReservationCreate: (
      data: BOLPageList,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
    /**
     * No description
     *
     * @tags Event
     * @name EventAddEventCreate
     * @request POST:/api/Event/AddEvent
     * @secure
     */
    eventAddEventCreate: (
      data: BOLAddEventReservation,
      params?: RequestParams,
    ) => Promise<HttpResponse<void, any>>;
  };
}
export {};
