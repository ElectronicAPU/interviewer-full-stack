import Cookies from "js-cookie";

export function getIsAuth() {
  const token = Cookies.get("interview_auth_token");
  return token === null || token === undefined ? false : true;
}
