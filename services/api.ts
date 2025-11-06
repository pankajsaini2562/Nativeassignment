export const getnews = async () => {
  const response = await fetch(
    "https://dev.pehlapanna.com/api/website/news-content/get"
  );
  const json = await response.json();
  return json.data || [];
};
