import { useCallback, useState } from "react";

export const usePostData = (service, onSuccess) => {
  const [isLoading, setLoading] = useState(false);
  const [isError, setError] = useState(false);

  const addData = useCallback(
    (formData) => {
      setLoading(true);

      service(formData)
        .then((response) => {
          if (response.ok) {
            alert("Pedido efetuado com sucesso");
            if (onSuccess) onSuccess();
          } else {
            alert("Erro ao adicionar");
          }
        })
        .catch((error) => {
          console.error("Error:", error);
          setError(error);
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [service, onSuccess]
  );

  return { isLoading, isError, addData };
};