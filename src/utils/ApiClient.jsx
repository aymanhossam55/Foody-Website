import axios from "axios";

export const api_url = "https://foody-api-mmiv.onrender.com/api";

// Single-flight token refresh: if several requests hit 401 at once they all
// await the same refresh promise instead of each invalidating the other's token.
let refreshPromise = null;
const refreshAccessToken = () => {
  if (!refreshPromise) {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      refreshPromise = Promise.reject(new Error("No refresh token available"));
    } else {
      refreshPromise = axios
        .post(
          `${api_url}/auth/refresh`,
          { refreshToken },
          { headers: { "Content-Type": "application/json" } }
        )
        .then((res) => {
          const newToken = res.data?.accessToken;
          if (!newToken) throw new Error("No accessToken in refresh response");
          localStorage.setItem("token", newToken);
          if (res.data?.refreshToken) {
            localStorage.setItem("refreshToken", res.data.refreshToken);
          }
          return newToken;
        })
        .finally(() => {
          // allow the next refresh cycle
          setTimeout(() => {
            refreshPromise = null;
          }, 0);
        });
    }
  }
  return refreshPromise;
};

// إنشاء axios instance منفصل مع interceptors
const apiClient = axios.create({
  baseURL: api_url,
});

// Request interceptor - يضيف التوكن تلقائياً
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // التأكد من وجود Content-Type
    if (
      !config.headers["Content-Type"] &&
      config.data &&
      !(config.data instanceof FormData)
    ) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => {
    console.error("❌ Request Error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor - يتعامل مع انتهاء صلاحية التوكن
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config || {};
    const status = error.response?.status;
    const requestUrl = originalRequest.url || "";

    // Never show raw console noise in production builds
    if (import.meta.env.DEV) {
      console.log(
        "❌ ApiClient Error:",
        status,
        "| URL:",
        requestUrl,
        "| Error:",
        error.response?.data?.message || error.message
      );
    }

    // Auth endpoints (login/register/refresh/state) must surface their own
    // errors to the form instead of triggering a session-expired redirect.
    const isAuthEndpoint = /auth\/(login|register|refresh|state|google)/.test(
      requestUrl
    );
    const onLoginPage =
      typeof window !== "undefined" &&
      window.location.pathname.startsWith("/login");

    if (status === 401 && !isAuthEndpoint && !onLoginPage) {
      if (!originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const newToken = await refreshAccessToken();

          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          console.error("❌ Token refresh failed:", refreshError);
          logout();
          return Promise.reject(refreshError);
        }
      }

      // Already retried with a refreshed token and still 401 -> end session.
      logout();
    }

    return Promise.reject(error);
  }
);

// دالة مساعدة لفحص صحة التوكن
export const checkTokenValidity = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    console.log("❌ No token found");
    return false;
  }

  try {
    // فحص بسيط للتوكن (JWT عادة يحتوي على 3 أجزاء مفصولة بنقطة)
    const parts = token.split(".");
    if (parts.length !== 3) {
      console.log("❌ Invalid token format");
      return false;
    }

    // فحص تاريخ انتهاء الصلاحية (JWT base64url يحتاج تحويل - إلى + و _ إلى /)
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const payload = JSON.parse(decodeURIComponent(escape(atob(padded))));
    const currentTime = Math.floor(Date.now() / 1000);

    if (payload.exp && payload.exp < currentTime) {
      console.log("❌ Token expired");
      return false;
    }

    console.log("✅ Token is valid");
    return true;
  } catch (error) {
    console.log("❌ Error checking token:", error);
    return false;
  }
};

// دالة مساعدة لتسجيل الخروج
export const logout = () => {
  // تنظيف Auth data but keep non-auth flags (e.g. tab state in session).
  // Don't reload if we are already on the login page (prevents a loop).
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  if (
    typeof window !== "undefined" &&
    !window.location.pathname.startsWith("/login") &&
    !window.location.pathname.startsWith("/register") &&
    !window.location.pathname.startsWith("/auth/callback") &&
    !window.location.pathname.startsWith("/choose-role")
  ) {
    window.location.href = "/login";
  }
};

export default apiClient;
