import { Info } from "@/types/others";
import { axiosInstance } from "@/utils/axiosinstance";
import { useEffect, useState } from "react";

export const useContactInfo = () => {
  const [data, setData] = useState<Info>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    axiosInstance
      .get("/api/contact")
      .then(res => {
        setData(res.data[0]);
      })
      .catch(err => {
        console.error(err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
};
