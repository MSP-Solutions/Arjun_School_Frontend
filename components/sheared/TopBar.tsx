import { useContactInfo } from "@/hooks/useContactInfo";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { Button } from "../ui/button";

const TopBar = () => {
  const { data } = useContactInfo();

  return (
    <div className="flex justify-between items-center  px-4  text-sm bg-primary text-white  pb-1 pt-1">
      <div className="flex gap-4">
        <div className="flex items-center gap-2">
          <FaPhoneAlt size={20} />
          <span>Principal:</span>
          <a href={`tel:${data?.phoneNumber}`}>{data?.phoneNumber}</a>
        </div>
      </div>
      
      <div className="sm:flex items-center gap-4 hidden">
        <Button className="md:flex hidden" variant="secondary">
          <Link href="/contact-us">Contact Us</Link>
        </Button>
      </div>
    </div>
  );
};

export default TopBar;
