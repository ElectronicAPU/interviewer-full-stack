import Cookies from "js-cookie";

const LOGGED_IN_COOKIE = "interview_logged_in";

export function getIsAuth() {
  return Cookies.get(LOGGED_IN_COOKIE) === "1";
}

export function clearIsAuth() {
  Cookies.remove(LOGGED_IN_COOKIE);
}
