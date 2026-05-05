import { API_URL } from "@/constants/index";
import { User } from "@/models/user.model";

type RequestContext = {
  cookies?: string;
};

type AuthResponse = {
  user?: User;
  setCookie?: string | null;
};

export async function getCurrentUser({
  cookies,
}: RequestContext): Promise<User | null> {
  try {
    const response = await fetch(`${API_URL}/api/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(cookies ? { Cookie: cookies } : {}),
      },
    });

    // if fetch response is not ok, return null (user is not authenticated or there was an error)
    // if fetch fails (status code not 200) res.ok will be false, and we can handle it by returning null, which indicates that there is no authenticated user
    if (!response.ok) {
      return null;
    }

    const { data, error } = await response.json();

    if (!response.ok) {
      if (error) {
        throw new Error(error);
      }
    }

    return data as User;
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
}

export async function login(
  email: string,
  password: string,
  { cookies }: RequestContext
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/api/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookies ? { Cookie: cookies } : {}),
    },
    body: JSON.stringify({ email, password }),
  });

  const { data, error } = await response.json();

  if (!response.ok) {
    if (error) {
      throw new Error(error);
    }
  }

  return {
    user: data as User,
    setCookie: response.headers.get("Set-Cookie"),
  };
}

export async function signup(
  email: string,
  password: string,
  confirmPassword: string,
  { cookies }: RequestContext
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/api/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookies ? { Cookie: cookies } : {}),
    },
    body: JSON.stringify({ email, password, confirmPassword: confirmPassword }),
  });

  const { data, error } = await response.json();

  if (!response.ok) {
    if (error) {
      throw new Error(error);
    }
  }

  return {
    user: data as User,
    setCookie: response.headers.get("Set-Cookie"),
  };
}

export async function logout({
  cookies,
}: RequestContext): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_URL}/api/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(cookies ? { Cookie: cookies } : {}),
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message);
    }
    return {
      setCookie: response.headers.get("Set-Cookie"),
    };
  } catch (error) {
    console.error("Error when logging out:", error);
    throw error;
  }
}
