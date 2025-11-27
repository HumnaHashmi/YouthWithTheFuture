// src/api/mainApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_IMAGE_URL = 'http://132.148.165.22:1597/';

export const mainApi = createApi({
  reducerPath: 'mainApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://132.148.165.22:1597/api/',
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token;
      if (token) headers.set('Authorization', ` bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ['Book', 'Event', 'Common', 'Mentor','Opportunity','Story','Setup'],
  endpoints: (builder) => ({
    // 🟢 Get All Books (Paginated)
    getBookPageList: builder.mutation({
      query: (body) => ({
        url: 'Book/GetBookPageList',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => ({
        ...response,
        data: {
          ...response.data,
          list:
            response?.data?.list?.map((book) => {
              // Handle both possible keys: bookPicturePath and bookPircturePath
              const path = book.bookPicturePath || book.bookPircturePath;

              return {
                ...book,
                bookPicturePath: path
                  ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                  : null,
                bookPircturePath: path
                  ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                  : null,
              };
            }) || [],
        },
      }),
    }),

    // 🟣 Get Fresh Read Books (Paginated)
    getFreshReadBookPageList: builder.mutation({
      query: (body) => ({
        url: 'Book/GetFreshReadBookPageList',
        method: 'POST',
        body,
      }),
       transformResponse: (response) => ({
  ...response,
  data: {
    ...response.data,
    list:
      response?.data?.list?.map((book) => {
        const path = book.bookPicturePath || book.bookPircturePath;
        const fullPath = path?.startsWith('http')
          ? path
          : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;

        return {
          ...book,
          bookPicturePath: fullPath,
          bookPircturePath: fullPath,
        };
      }) || [],
  },
}),

    }),

getEventPageList: builder.mutation({
  query: (body) => ({
    url: 'Event/GetEventPageList',
    method: 'POST',
    body,
  }),
  transformResponse: (response) => ({
    ...response,
    data: {
      ...response.data,
      list:
        response?.data?.list?.map((event) => {
          const path = event.eventPicture;
          const fullPath = path?.startsWith('http')
            ? path
            : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;
          return {
            ...event,
            eventPicture: fullPath,
          };
        }) || [],
    },
  }),
}),

myBookPageList: builder.mutation({
  query: (body) => ({
    url: 'Book/MyBookPageList',
    method: 'POST',
    body,
  }),
  transformResponse: (response) => ({
    ...response,
    data: {
      ...response.data,
      list:
        response?.data?.list?.map((book) => {
          const path = book.bookPicturePath || book.bookPircturePath;
          const fullPath = path?.startsWith('http')
            ? path
            : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;

          return {
            ...book,
            bookPicturePath: fullPath,
            bookPircturePath: fullPath,
          };
        }) || [],
    },
  }),
}),

updateUserBookStatus: builder.mutation({
  query: (body) => ({
    url: 'Book/UpdateUserBookStatus',
    method: 'POST',
    body,
  }),
}),

addBookReview:builder.mutation({
query: (body) => ({
    url: 'Book/AddBookReview',
    method: 'POST',
    body,
  }),
}),

getUserBookReview: builder.query({
  query: ({ bookId, userId }) => ({
    url: `Book/GetUserBookReview?BookId=${bookId}&UserId=${userId}`,
    method: 'GET',
  }),
}),

getMentorPageList: builder.mutation({
      query: (body) => ({
        url: 'Mentor/GetMentorPageList',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => ({
        ...response,
        data: {
          ...response.data,
          list:
            response?.data?.list?.map((mentor) => {
              // Handle both possible keys: mentorPicture
              const path = mentor.mentorPicture || mentor.mentorPircture;

              return {
                ...mentor,
                mentorPicture: path
                  ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                  : null,
                  mentorPircture: path
                    ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                    : null,
              };
            }) || [],
        },
      }),
    }),

    AddUserMentorRequest: builder.mutation({
      query: (body) => ({
        url: 'Mentor/AddUserMentorRequest',
        method: 'POST',
        body,
      }),
    }),


  getUserMentorPageList: builder.mutation({
      query: (body) => ({
        url: 'Mentor/GetUserMentorPageList',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => ({
        ...response,
        data: {
          ...response.data,
          list:
            response?.data?.list?.map((mentor) => {
              // Handle both possible keys: mentorPicture
              const path = mentor.mentorPicture;

              return {
                ...mentor,
                mentorPicture: path
                  ? `${BASE_IMAGE_URL}${path.replace(/\\/g, '/')}`
                  : null
              };
            }) || [],
        },
      }),

    }),



    getUserMentorByIdentifier: builder.query({
  query: (identifier) => ({
    url: `Mentor/GetUserMentorByIdentifier/${identifier}`,
    method: 'GET',
  }),
    transformResponse: (response) => ({
      ...response,
      data: {
        ...response.data,
        mentorPicture: response?.data?.mentorPicture
          ? `${BASE_IMAGE_URL}${response.data.mentorPicture.replace(/\\/g, '/')}`
          : null,
      },
    }),
}),

getUserEventReservation: builder.mutation({
  query: (body) => ({
    url: 'Event/GetUserEventReservation',
    method: 'POST',
    body,
  }),
  transformResponse: (response) => ({
    ...response,
    data: {
      ...response.data,
      list: response?.data?.list?.map(event => ({
        ...event,
        eventPicture: event.eventPicture
          ? `${BASE_IMAGE_URL}${event.eventPicture.replace(/\\/g, '/')}`
          : null,
      })) || [],
    },
  }),
}),

getOpportunityPageList: builder.mutation({
      query: (body) => ({
        url: 'Opportunity/GetOpportunityPageList',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => ({
        ...response,
        data: {
          ...response.data,
          list:
            response?.data?.list?.map((opportunity) => {
              const path = opportunity.opportunityPicture;
              const fullPath = path?.startsWith('http')
                ? path
                : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;
              return {
                ...opportunity,
                opportunityPicture: fullPath,
              };
            }) || [],
        },
      }),
    }),

getUserFeedStoriesPageList: builder.mutation({
  query: (body) => ({
    url: 'Story/GetUserFeedStoriesPageList',
    method: 'POST',
    body,
  }),
  transformResponse: (response) => {
    const BASE_IMAGE_URL = 'http://132.148.165.22:1597/';
    return {
      ...response,
      list:
        response?.list?.map((story) => {
          const storyPath = story.storyPicture;
          const fullStoryPath = storyPath?.startsWith('http')
            ? storyPath
            : `${BASE_IMAGE_URL}${storyPath?.replace(/\\/g, '/')}`;
         
         const profilePicturePath=story.user?.profilePicture;
         const fullProfilePicturePath=profilePicturePath?.startsWith('http')
         ? profilePicturePath
         :`${BASE_IMAGE_URL}${profilePicturePath?.replace(/\\/g, '/')}`;
            return {
            ...story,
            storyPicture: fullStoryPath,
            user:{
              ...story.user,
              profilePicture:fullProfilePicturePath
            }
          };
        }) || [],
    };
  },
}),

 AddStoryLike: builder.mutation({
      query: (body) => ({
        url: 'Story/AddStoryLike',
        method: 'POST',
        body,
      }),
    }),

deleteStory: builder.query({
    query:(storyId)=>(
      {
         url: `Story/DeleteStory/${storyId}`,
      method:"POST"
      }
    )
}),
AddContactUs: builder.mutation({
      query: (body) => ({
        url: 'Setup/AddContactUs',
        method: 'POST',
        body,
      }),
    }),

getCountryList: builder.mutation({
      query: (body) => ({
        url: 'Setup/GetCountry',
        method: 'GET',
        body,
      }),
    }),
getStateList:builder.query({
      query:(countryId)=>(
        {
        url:`Setup/GetState/${countryId}`,
        method:'GET',
      }
      )
}),
 
getCityList:builder.query({
  query:(stateId)=>{
    return {
      url:`Setup/GetCity/${stateId}`,
      method:'GET'
    }
  }
}),
AddOpportunityUserSignUp: builder.mutation({
      query: (body) => ({
        url: 'Opportunity/AddOpportunityUserSignUp',
        method: 'POST',
        body,
      }),
    }),

getOpportunityUserPageList: builder.mutation({
      query: (body) => ({
        url: 'Opportunity/GetUserOpportunityPageList',
        method: 'POST',
        body,
      }),
      transformResponse: (response) => ({
        ...response,
        data: {
          ...response.data,
          list:
            response?.data?.list?.map((opportunity) => {
              const path = opportunity.opportunityPicture;
              const fullPath = path?.startsWith('http')
                ? path
                : `${BASE_IMAGE_URL}${path?.replace(/\\/g, '/')}`;
              return {
                ...opportunity,
                opportunityPicture: fullPath,
              };
            }) || [],
        },
      }),
    }),



uploadStoryPicture: builder.mutation({
  query: (file) => {
    const formData = new FormData();
    formData.append("fIile", {
      uri: file.uri,
      type: file.type || "image/jpeg",
      name: file.fileName || `story_${Date.now()}.jpg`,
    });

    return {
      url: "Common/UploadStoryPicture",
      method: "POST",
      body: formData,
      formData: true,
    };
  },
  transformResponse: (response) => {
    const BASE_IMAGE_URL = 'http://132.148.165.22:1597/';
    const finalUrl = response?.data
      ? `${BASE_IMAGE_URL}${response.data.replace(/\\/g, "/")}`
      : null;

    return {
      ...response,
      imageUrl: finalUrl,
    };
  }
}),


uploadProfilePicture: builder.mutation({
      query: (formData) => ({
        url: 'Common/UploadProfilePicture',
        method: 'POST',
        body: formData,
        formData: true,
      }),
      transformResponse: (response) => {
        // API returns: { statusCode: 200, message: "image uploaded successfully", data: "Upload\\ProfilePicture\\20251125052625030.jpg" }
        console.log('Upload profile picture response:', response);
        return response;
      }
    }),


addStory : builder.mutation({
  query:(formData)=>({
    url:`Story/AddStory`,
    method:"POST",
    body:    formData,
    formData: true,

  })
}),
// Add this endpoint inside your endpoints builder
addUserEventReservation: builder.mutation({
  query: (body) => ({
    url: 'Event/AddUserEventReservation',
    method: 'POST',
    body,
  }),
}),

UpdateUserProfile: builder.mutation({
  query: (body) => ({
    url: 'Setup/UpdateUserProfile',
    method: 'POST',
    body,
  }),
}),

getSetup: builder.query({
  query: (setupTypeId) => ({
    url: `/Setup/GetSetup?SetupTypeId=${setupTypeId}`,
    method: 'GET',
  }),
}),

  }),

});

export const {
  useGetBookPageListMutation,
  useGetFreshReadBookPageListMutation,
  useGetEventPageListMutation,
  useMyBookPageListMutation,
  useUpdateUserBookStatusMutation,
  useAddBookReviewMutation,
  useGetUserBookReviewQuery,
  useGetMentorPageListMutation,
  useAddUserMentorRequestMutation,
  useGetUserMentorPageListMutation,
  useGetUserMentorByIdentifierQuery,
  useGetUserEventReservationMutation,
  useGetOpportunityPageListMutation,
  useGetUserFeedStoriesPageListMutation,
  useAddStoryLikeMutation,
  useLazyDeleteStoryQuery,
  useAddContactUsMutation,
  useGetCountryListMutation,
  useGetStateListQuery,
  useLazyGetStateListQuery,
  useLazyGetCityListQuery,
  useAddOpportunityUserSignUpMutation,
  useGetOpportunityUserPageListMutation,
  useAddStoryMutation,
  useUploadStoryPictureMutation,
  useUploadProfilePictureMutation,
  useAddUserEventReservationMutation,
  useUpdateUserProfileMutation,
  useGetSetupQuery,
} = mainApi;
