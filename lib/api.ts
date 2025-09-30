const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem("token")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  async login(email: string, password: string, role: string) {
    const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    })
    return response.json()
  }

  async register(userData: any) {
    const response = await fetch(`${API_BASE_URL}/api/auth/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    })
    return response.json()
  }

  async getEvidenceContent(params?: { theme?: string; search?: string }) {
    const queryParams = new URLSearchParams()
    if (params?.theme) queryParams.append("theme", params.theme)
    if (params?.search) queryParams.append("search", params.search)

    const response = await fetch(`${API_BASE_URL}/api/evidence-content/?${queryParams}`, {
      headers: this.getAuthHeaders(),
    })
    return response.json()
  }

  async getThematicAreas() {
    const response = await fetch(`${API_BASE_URL}/api/thematic-areas/`, {
      headers: this.getAuthHeaders(),
    })
    return response.json()
  }

  async generateSpeech(data: {
    content_id: number
    speech_type: string
    language: string
    audience: string
  }) {
    const response = await fetch(`${API_BASE_URL}/api/generate-speech/`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    })
    return response.json()
  }

  async getUserDashboard() {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/`, {
      headers: this.getAuthHeaders(),
    })
    return response.json()
  }
}

export const apiService = new ApiService()
