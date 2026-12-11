import { fetchBaseQuery} from "@reduxjs/toolkit/query";
import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import { toast } from "sonner";

// "/api/" means "same site as this page". Vercel (vercel.json) and the Vite
// dev server (vite.config.ts) forward those requests to the backend.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/";

export const createBaseQuery = (path: string): BaseQueryFn => {
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: `${API_BASE_URL}${path}`,
    credentials: "include",
  });

  return async (args, api, extraOptions) => {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error?.status === 429) {
      toast.error(
        "You're making requests too quickly. Please wait and try again later."
      );
    }

    return result;
  };
};
