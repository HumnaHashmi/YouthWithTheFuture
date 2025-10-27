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
export var HttpStatusCode;
(function (HttpStatusCode) {
  HttpStatusCode[(HttpStatusCode["Value100"] = 100)] = "Value100";
  HttpStatusCode[(HttpStatusCode["Value101"] = 101)] = "Value101";
  HttpStatusCode[(HttpStatusCode["Value102"] = 102)] = "Value102";
  HttpStatusCode[(HttpStatusCode["Value103"] = 103)] = "Value103";
  HttpStatusCode[(HttpStatusCode["Value200"] = 200)] = "Value200";
  HttpStatusCode[(HttpStatusCode["Value201"] = 201)] = "Value201";
  HttpStatusCode[(HttpStatusCode["Value202"] = 202)] = "Value202";
  HttpStatusCode[(HttpStatusCode["Value203"] = 203)] = "Value203";
  HttpStatusCode[(HttpStatusCode["Value204"] = 204)] = "Value204";
  HttpStatusCode[(HttpStatusCode["Value205"] = 205)] = "Value205";
  HttpStatusCode[(HttpStatusCode["Value206"] = 206)] = "Value206";
  HttpStatusCode[(HttpStatusCode["Value207"] = 207)] = "Value207";
  HttpStatusCode[(HttpStatusCode["Value208"] = 208)] = "Value208";
  HttpStatusCode[(HttpStatusCode["Value226"] = 226)] = "Value226";
  HttpStatusCode[(HttpStatusCode["Value300"] = 300)] = "Value300";
  HttpStatusCode[(HttpStatusCode["Value301"] = 301)] = "Value301";
  HttpStatusCode[(HttpStatusCode["Value302"] = 302)] = "Value302";
  HttpStatusCode[(HttpStatusCode["Value303"] = 303)] = "Value303";
  HttpStatusCode[(HttpStatusCode["Value304"] = 304)] = "Value304";
  HttpStatusCode[(HttpStatusCode["Value305"] = 305)] = "Value305";
  HttpStatusCode[(HttpStatusCode["Value306"] = 306)] = "Value306";
  HttpStatusCode[(HttpStatusCode["Value307"] = 307)] = "Value307";
  HttpStatusCode[(HttpStatusCode["Value308"] = 308)] = "Value308";
  HttpStatusCode[(HttpStatusCode["Value400"] = 400)] = "Value400";
  HttpStatusCode[(HttpStatusCode["Value401"] = 401)] = "Value401";
  HttpStatusCode[(HttpStatusCode["Value402"] = 402)] = "Value402";
  HttpStatusCode[(HttpStatusCode["Value403"] = 403)] = "Value403";
  HttpStatusCode[(HttpStatusCode["Value404"] = 404)] = "Value404";
  HttpStatusCode[(HttpStatusCode["Value405"] = 405)] = "Value405";
  HttpStatusCode[(HttpStatusCode["Value406"] = 406)] = "Value406";
  HttpStatusCode[(HttpStatusCode["Value407"] = 407)] = "Value407";
  HttpStatusCode[(HttpStatusCode["Value408"] = 408)] = "Value408";
  HttpStatusCode[(HttpStatusCode["Value409"] = 409)] = "Value409";
  HttpStatusCode[(HttpStatusCode["Value410"] = 410)] = "Value410";
  HttpStatusCode[(HttpStatusCode["Value411"] = 411)] = "Value411";
  HttpStatusCode[(HttpStatusCode["Value412"] = 412)] = "Value412";
  HttpStatusCode[(HttpStatusCode["Value413"] = 413)] = "Value413";
  HttpStatusCode[(HttpStatusCode["Value414"] = 414)] = "Value414";
  HttpStatusCode[(HttpStatusCode["Value415"] = 415)] = "Value415";
  HttpStatusCode[(HttpStatusCode["Value416"] = 416)] = "Value416";
  HttpStatusCode[(HttpStatusCode["Value417"] = 417)] = "Value417";
  HttpStatusCode[(HttpStatusCode["Value421"] = 421)] = "Value421";
  HttpStatusCode[(HttpStatusCode["Value422"] = 422)] = "Value422";
  HttpStatusCode[(HttpStatusCode["Value423"] = 423)] = "Value423";
  HttpStatusCode[(HttpStatusCode["Value424"] = 424)] = "Value424";
  HttpStatusCode[(HttpStatusCode["Value426"] = 426)] = "Value426";
  HttpStatusCode[(HttpStatusCode["Value428"] = 428)] = "Value428";
  HttpStatusCode[(HttpStatusCode["Value429"] = 429)] = "Value429";
  HttpStatusCode[(HttpStatusCode["Value431"] = 431)] = "Value431";
  HttpStatusCode[(HttpStatusCode["Value451"] = 451)] = "Value451";
  HttpStatusCode[(HttpStatusCode["Value500"] = 500)] = "Value500";
  HttpStatusCode[(HttpStatusCode["Value501"] = 501)] = "Value501";
  HttpStatusCode[(HttpStatusCode["Value502"] = 502)] = "Value502";
  HttpStatusCode[(HttpStatusCode["Value503"] = 503)] = "Value503";
  HttpStatusCode[(HttpStatusCode["Value504"] = 504)] = "Value504";
  HttpStatusCode[(HttpStatusCode["Value505"] = 505)] = "Value505";
  HttpStatusCode[(HttpStatusCode["Value506"] = 506)] = "Value506";
  HttpStatusCode[(HttpStatusCode["Value507"] = 507)] = "Value507";
  HttpStatusCode[(HttpStatusCode["Value508"] = 508)] = "Value508";
  HttpStatusCode[(HttpStatusCode["Value510"] = 510)] = "Value510";
  HttpStatusCode[(HttpStatusCode["Value511"] = 511)] = "Value511";
})(HttpStatusCode || (HttpStatusCode = {}));
export var ContentType;
(function (ContentType) {
  ContentType["Json"] = "application/json";
  ContentType["JsonApi"] = "application/vnd.api+json";
  ContentType["FormData"] = "multipart/form-data";
  ContentType["UrlEncoded"] = "application/x-www-form-urlencoded";
  ContentType["Text"] = "text/plain";
})(ContentType || (ContentType = {}));
export class HttpClient {
  baseUrl = "";
  securityData = null;
  securityWorker;
  abortControllers = new Map();
  customFetch = (...fetchParams) => fetch(...fetchParams);
  baseApiParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };
  constructor(apiConfig = {}) {
    Object.assign(this, apiConfig);
  }
  setSecurityData = (data) => {
    this.securityData = data;
  };
  encodeQueryParam(key, value) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }
  addQueryParam(query, key) {
    return this.encodeQueryParam(key, query[key]);
  }
  addArrayQueryParam(query, key) {
    const value = query[key];
    return value.map((v) => this.encodeQueryParam(key, v)).join("&");
  }
  toQueryString(rawQuery) {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter(
      (key) => "undefined" !== typeof query[key],
    );
    return keys
      .map((key) =>
        Array.isArray(query[key])
          ? this.addArrayQueryParam(query, key)
          : this.addQueryParam(query, key),
      )
      .join("&");
  }
  addQueryParams(rawQuery) {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }
  contentFormatters = {
    [ContentType.Json]: (input) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.JsonApi]: (input) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.Text]: (input) =>
      input !== null && typeof input !== "string"
        ? JSON.stringify(input)
        : input,
    [ContentType.FormData]: (input) => {
      if (input instanceof FormData) {
        return input;
      }
      return Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
              ? JSON.stringify(property)
              : `${property}`,
        );
        return formData;
      }, new FormData());
    },
    [ContentType.UrlEncoded]: (input) => this.toQueryString(input),
  };
  mergeRequestParams(params1, params2) {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }
  createAbortSignal = (cancelToken) => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }
    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };
  abortRequest = (cancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);
    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };
  request = async ({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }) => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || ContentType.Json];
    const responseFormat = format || requestParams.format;
    return this.customFetch(
      `${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`,
      {
        ...requestParams,
        headers: {
          ...(requestParams.headers || {}),
          ...(type && type !== ContentType.FormData
            ? { "Content-Type": type }
            : {}),
        },
        signal:
          (cancelToken
            ? this.createAbortSignal(cancelToken)
            : requestParams.signal) || null,
        body:
          typeof body === "undefined" || body === null
            ? null
            : payloadFormatter(body),
      },
    ).then(async (response) => {
      const r = response;
      r.data = null;
      r.error = null;
      const responseToParse = responseFormat ? response.clone() : response;
      const data = !responseFormat
        ? r
        : await responseToParse[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });
      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }
      if (!response.ok) throw data;
      return data;
    });
  };
}
/**
 * @title API
 * @version v1
 */
export class Api extends HttpClient {
  api = {
    /**
     * No description
     *
     * @tags Auth
     * @name AuthRegisterCreate
     * @request POST:/api/Auth/Register
     * @secure
     */
    authRegisterCreate: (data, params = {}) =>
      this.request({
        path: `/api/Auth/Register`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Auth
     * @name AuthLoginCreate
     * @request POST:/api/Auth/Login
     * @secure
     */
    authLoginCreate: (data, params = {}) =>
      this.request({
        path: `/api/Auth/Login`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Auth
     * @name AuthForgotPasswordCreate
     * @request POST:/api/Auth/ForgotPassword
     * @secure
     */
    authForgotPasswordCreate: (data, params = {}) =>
      this.request({
        path: `/api/Auth/ForgotPassword`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Auth
     * @name AuthChangePasswordCreate
     * @request POST:/api/Auth/ChangePassword
     * @secure
     */
    authChangePasswordCreate: (data, params = {}) =>
      this.request({
        path: `/api/Auth/ChangePassword`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Auth
     * @name AuthVerifyAuthCodeCreate
     * @request POST:/api/Auth/VerifyAuthCode
     * @secure
     */
    authVerifyAuthCodeCreate: (data, params = {}) =>
      this.request({
        path: `/api/Auth/VerifyAuthCode`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Auth
     * @name AuthResendAuthCodeCreate
     * @request POST:/api/Auth/ResendAuthCode
     * @secure
     */
    authResendAuthCodeCreate: (query, params = {}) =>
      this.request({
        path: `/api/Auth/ResendAuthCode`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Auth
     * @name AuthLogoutCreate
     * @request POST:/api/Auth/Logout
     * @secure
     */
    authLogoutCreate: (params = {}) =>
      this.request({
        path: `/api/Auth/Logout`,
        method: "POST",
        secure: true,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookGetBookPageListCreate
     * @request POST:/api/Book/GetBookPageList
     * @secure
     */
    bookGetBookPageListCreate: (data, params = {}) =>
      this.request({
        path: `/api/Book/GetBookPageList`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookGetFreshReadBookPageListCreate
     * @request POST:/api/Book/GetFreshReadBookPageList
     * @secure
     */
    bookGetFreshReadBookPageListCreate: (data, params = {}) =>
      this.request({
        path: `/api/Book/GetFreshReadBookPageList`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookMyBookPageListCreate
     * @request POST:/api/Book/MyBookPageList
     * @secure
     */
    bookMyBookPageListCreate: (data, params = {}) =>
      this.request({
        path: `/api/Book/MyBookPageList`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookUpdateUserBookStatusCreate
     * @request POST:/api/Book/UpdateUserBookStatus
     * @secure
     */
    bookUpdateUserBookStatusCreate: (data, params = {}) =>
      this.request({
        path: `/api/Book/UpdateUserBookStatus`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookGetUserBookReviewList
     * @request GET:/api/Book/GetUserBookReview
     * @secure
     */
    bookGetUserBookReviewList: (query, params = {}) =>
      this.request({
        path: `/api/Book/GetUserBookReview`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookAddBookReviewCreate
     * @request POST:/api/Book/AddBookReview
     * @secure
     */
    bookAddBookReviewCreate: (data, params = {}) =>
      this.request({
        path: `/api/Book/AddBookReview`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Book
     * @name BookAddBookCreate
     * @request POST:/api/Book/AddBook
     * @secure
     */
    bookAddBookCreate: (data, params = {}) =>
      this.request({
        path: `/api/Book/AddBook`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
    /**
     * No description
     *
     * @tags Common
     * @name CommonUploadProfilePictureCreate
     * @request POST:/api/Common/UploadProfilePicture
     * @secure
     */
    commonUploadProfilePictureCreate: (data, params = {}) =>
      this.request({
        path: `/api/Common/UploadProfilePicture`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Common
     * @name CommonUploadBookPictureCreate
     * @request POST:/api/Common/UploadBookPicture
     * @secure
     */
    commonUploadBookPictureCreate: (data, params = {}) =>
      this.request({
        path: `/api/Common/UploadBookPicture`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Common
     * @name CommonUploadBookFileCreate
     * @request POST:/api/Common/UploadBookFile
     * @secure
     */
    commonUploadBookFileCreate: (data, params = {}) =>
      this.request({
        path: `/api/Common/UploadBookFile`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Event
     * @name EventGetEventPageListCreate
     * @request POST:/api/Event/GetEventPageList
     * @secure
     */
    eventGetEventPageListCreate: (data, params = {}) =>
      this.request({
        path: `/api/Event/GetEventPageList`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Event
     * @name EventGetEventDetailByIdentifierDetail
     * @request GET:/api/Event/GetEventDetailByIdentifier/{identifier}
     * @secure
     */
    eventGetEventDetailByIdentifierDetail: (identifier, params = {}) =>
      this.request({
        path: `/api/Event/GetEventDetailByIdentifier/${identifier}`,
        method: "GET",
        secure: true,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Event
     * @name EventAddEventReservationCreate
     * @request POST:/api/Event/AddEventReservation
     * @secure
     */
    eventAddEventReservationCreate: (data, params = {}) =>
      this.request({
        path: `/api/Event/AddEventReservation`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Event
     * @name EventGetUserEventReservationCreate
     * @request POST:/api/Event/GetUserEventReservation
     * @secure
     */
    eventGetUserEventReservationCreate: (data, params = {}) =>
      this.request({
        path: `/api/Event/GetUserEventReservation`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
    /**
     * No description
     *
     * @tags Event
     * @name EventAddEventCreate
     * @request POST:/api/Event/AddEvent
     * @secure
     */
    eventAddEventCreate: (data, params = {}) =>
      this.request({
        path: `/api/Event/AddEvent`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
  };
}
