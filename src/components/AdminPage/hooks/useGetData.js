import { useCallback, useEffect, useState } from "react";

export const useGetData = (service, pageSize, current) => {
  const [isError, setError] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState({ data: [], pagination: {} });

  const fetchingData = useCallback(() => {
    setLoading(true);

    service({ pageSize, current })
      .then((response) => {
        setData({
          data: response.data || [],
          pagination: response.pagination || {},
        });
      })
      .catch((error) => {
        console.error("Error:", error);
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [service, pageSize, current]);

  useEffect(() => {
    fetchingData();
  }, [fetchingData]);

  return {
    data,
    isError,
    isLoading,
    load: fetchingData,
  };
};
