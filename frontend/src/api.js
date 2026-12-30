const API_URL = 'http://localhost:5000/api/v1/notes';

// Every call carries the signed-in user's access token
export async function callApi(getToken, path = '', options = {}) {
  const token = await getToken();
  const res = await fetch(API_URL + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}
