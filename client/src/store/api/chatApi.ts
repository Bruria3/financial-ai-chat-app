import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ChatRequest, ChatResponse } from '../../types'

export const chatApi = createApi({
  reducerPath: 'chatApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  endpoints: (builder) => ({
    sendMessage: builder.mutation<ChatResponse, ChatRequest>({
      query: (body) => ({
        url: '/chat',
        method: 'POST',
        body,
      }),
    }),
  }),
})

export const { useSendMessageMutation } = chatApi
