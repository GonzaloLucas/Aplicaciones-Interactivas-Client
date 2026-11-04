import { useDispatch, useSelector } from "react-redux";
import {
  fetchUser,
  login as authenticate,
  register as createAccount,
  clearUser,
  logout as clearSession,
} from "../redux/authSlice";

export default function useAuth() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const login = async (email, password) => {
    const token = await dispatch(authenticate({ email, password })).unwrap();
    return dispatch(fetchUser(token)).unwrap();
  };

  const logout = () => {
    clearSession();
    dispatch(clearUser());
  };

  const register = async (form) => {
    const token = await dispatch(createAccount(form)).unwrap();
    return dispatch(fetchUser(token)).unwrap();
  };

  return {
    user,
    authenticated: user !== null,
    login,
    register,
    logout,
  };
}
