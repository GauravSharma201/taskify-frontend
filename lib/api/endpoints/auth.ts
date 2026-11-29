import { apiClient } from "../client";

/*
 * Auth endpoint functions. Contract: docs/api_contracts/auth.md.
 * Each function shapes one HTTP call and returns the response body. Call them only from a
 * component's useMutation / useQuery, never directly in an event handler or useEffect.
 */

/** Body of POST /auth/register. */
export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  organisationName: string;
  termsAccepted: boolean;
};

/** 201 body of POST /auth/register. IDs are strings (64-bit in the DB). */
export type RegisterResponse = {
  message: string;
  user: { id: string; name: string; email: string };
  organisation: { id: string; name: string };
};

/** Creates a user and their organisation. The user is not logged in afterwards; no cookies are set. */
export async function register(body: RegisterRequest): Promise<RegisterResponse> {
  // POST <NEXT_PUBLIC_API_BASE_URL>/auth/register
  const { data } = await apiClient.post<RegisterResponse>("/auth/register", body);
  return data;
}

/** Body of POST /auth/login. */
export type LoginRequest = {
  email: string;
  password: string;
  verificationToken?: string; // only sent when present; "" counts as no token
};

/** 200 body of POST /auth/login. Cookies are set by the browser; no token is in the response body. */
export type LoginResponse = {
  message: string;
};

/** Authenticates a user. On success the browser receives httpOnly accessToken + refreshToken cookies. */
export async function login(body: LoginRequest): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", body);
  return data;
}

/** Body of POST /auth/resendEmailVerifLink. */
export type ResendEmailVerifLinkRequest = {
  email: string;
};

/** 200 body of POST /auth/resendEmailVerifLink. */
export type ResendEmailVerifLinkResponse = {
  message: string;
};

/**
 * Sends a new verification link. Returns 200 for any valid email (unknown, unverified, or
 * already verified) so the endpoint can't be used to enumerate accounts.
 */
export async function resendEmailVerifLink(
  body: ResendEmailVerifLinkRequest
): Promise<ResendEmailVerifLinkResponse> {
  const { data } = await apiClient.post<ResendEmailVerifLinkResponse>(
    "/auth/resendEmailVerifLink",
    body
  );
  return data;
}

/** Body of POST /auth/forgot-password. */
export type ForgotPasswordRequest = { email: string };

/** 200 body of POST /auth/forgot-password. */
export type ForgotPasswordResponse = { message: string };

/** Emails a reset link. Returns 200 for any valid email (can't enumerate accounts). */
export async function forgotPassword(
  body: ForgotPasswordRequest
): Promise<ForgotPasswordResponse> {
  const { data } = await apiClient.post<ForgotPasswordResponse>("/auth/forgot-password", body);
  return data;
}

/** Body of POST /auth/reset-password/verify. */
export type ResetPasswordVerifyRequest = { token: string };

/** 200 body of POST /auth/reset-password/verify. */
export type ResetPasswordVerifyResponse = { valid: boolean };

/** Checks if a reset link is still usable WITHOUT using it up. Call on page load. */
export async function resetPasswordVerify(
  body: ResetPasswordVerifyRequest
): Promise<ResetPasswordVerifyResponse> {
  const { data } = await apiClient.post<ResetPasswordVerifyResponse>(
    "/auth/reset-password/verify",
    body
  );
  return data;
}

/** Body of POST /auth/reset-password. */
export type ResetPasswordRequest = { token: string; newPassword: string };

/** 200 body of POST /auth/reset-password. */
export type ResetPasswordResponse = { message: string };

/** Sets a new password and uses up the reset link. */
export async function resetPassword(body: ResetPasswordRequest): Promise<ResetPasswordResponse> {
  const { data } = await apiClient.post<ResetPasswordResponse>("/auth/reset-password", body);
  return data;
}
