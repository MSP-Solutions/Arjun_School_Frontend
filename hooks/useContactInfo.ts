import { Info } from "@/types/others";
import { publicContactInfo } from "@/lib/publicData";

export const useContactInfo = () => {
  const data: Info = publicContactInfo;
  return { data, loading: false, error: "" };
};
