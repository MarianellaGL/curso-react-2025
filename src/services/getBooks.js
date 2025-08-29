export const getBooks = async () => {
  const response = await fetch("https://api-libros-bm.vercel.app/api/libros");
  const result = await response.json();

  return result;
};
