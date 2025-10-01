import Cookies from "js-cookie";

export function getUserInfo() {
  const userName = Cookies.get("UserInfo")?.replaceAll("+", " ") ?? "user name";
  const imagecode = Cookies.get("UserImages")
    ?.split("/images/logo/")[1]
    ?.split(".")[0];
  const typeAbonne = Cookies.get("TypeAbonne");

  const userImageUrl = `https://images2.fibladi.com/H100/${imagecode ?? "fibladi-derr"}.webp`;

  return { userName, userImageUrl, typeAbonne };
}
