import { BOOKS } from "./getBooks";

export const postBooks = async (body) => {
  const response = await fetch(BOOKS, {
    method: "POST",
    mode: "cors",
    body: JSON.stringify(body),
  });
  console.log(response);
  return response;
};
