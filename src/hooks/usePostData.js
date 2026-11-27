import { useState } from "react";

export const usePostData = (service) => {
  const [isError, setError] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState({});

  const addData = (payload) => {
    setLoading(true);
    return service(payload)
      .then((response) => {
        if (response.ok) {
          alert("Pedido Efetuado com sucesso");
          // o backend pode responder sem corpo, por isso não rebenta se vier vazio
          return response.json().catch(() => ({}));
        }
        alert("Erro ao adicionar");
        return Promise.reject(response.status);
      })
      .then((result) => {
        setData(result);
        return result;
      })
      .catch((error) => {
        console.error("Error:", error);
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    data,
    isError,
    isLoading,
    addData,
  };
};
