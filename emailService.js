const API_URL = "http://127.0.0.1:5000/predict";

export const checkEmail = async (emailText) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email: emailText }),
  });

  return await response.json();
};
