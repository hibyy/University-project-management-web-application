import axios from "axios";

export const sendSujetRequest = async (sujetId) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/demandes/send", 
      { sujetId },
      {
        withCredentials: true, 
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: "Échec de l'envoi de la demande." };
  }
};
