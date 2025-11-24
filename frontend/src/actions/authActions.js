// Action creators return plain action objects

export const loginRequest = () => ({
  type: 'LOGIN_REQUEST'
});

export const loginSuccess = (token) => ({
  type: 'LOGIN_SUCCESS',
  payload: token
});

export const loginFailure = (errorMessage) => ({
  type: 'LOGIN_FAILURE',
  payload: errorMessage
});

export const logout = () => ({
  type: 'LOGOUT'
});
