export function getApiErrorMessage(apiError, fallbackMessage) {
  if (apiError.response?.data?.message) {
    return apiError.response.data.message;
  }

  if (apiError.code === 'ERR_NETWORK') {
    return 'Cannot connect to the backend API at http://localhost:8080. Start the Spring Boot server and try again.';
  }

  return fallbackMessage;
}
