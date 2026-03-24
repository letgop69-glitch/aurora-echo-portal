export const API_BASE_URL = "";

export const API_ENDPOINTS = {
  GET_V1_DASHBOARD: () => API_BASE_URL + "/api/v1/dashboard",
  GET_V1_PROGRAMS: () => API_BASE_URL + "/api/v1/programs",
  GET_V1_PROGRAMS_ID: (id) => API_BASE_URL + "/api/v1/programs/" + id + "",
  GET_V1_EXERCISES: () => API_BASE_URL + "/api/v1/exercises",
  GET_V1_EXERCISES_ID: (id) => API_BASE_URL + "/api/v1/exercises/" + id + "",
  POST_V1_WORKOUT_ACTIVE: () => API_BASE_URL + "/api/v1/workout/active",
  GET_V1_WORKOUT_PROGRESS: () => API_BASE_URL + "/api/v1/workout/progress",
  GET_V1_PROFILE: () => API_BASE_URL + "/api/v1/profile",
  GET_V1_SKILLS: () => API_BASE_URL + "/api/v1/skills"
};
