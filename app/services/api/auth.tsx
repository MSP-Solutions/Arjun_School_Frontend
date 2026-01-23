
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export interface LoginResponse {
  token?: string;
  message?: string;
}

const AuthService = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    return res.json();
  },

  logout: () => {
    localStorage.removeItem('token');
  },
};

export default AuthService;
