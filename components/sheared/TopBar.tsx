import { useContactInfo } from "@/hooks/useContactInfo";
import Image from "next/image";
import Link from "next/link";
import { AiFillTikTok, AiOutlineFacebook } from "react-icons/ai";
import { FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { IoMailOpenOutline } from "react-icons/io5";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

const TopBar = () => {
  const { data, loading } = useContactInfo();
  // const [data, setData] = useState<Info >();
  // useEffect(() => {
  //   const fetchData = () => {
  //     axiosInstance
  //       .get("/contact/")
  //       .then(res => {
  //         setData(res.data[0]);
  //       })
  //       .catch(err => {
  //         console.log(err);
  //       });
  //   };
  //   fetchData();
  // }, []);

  return (
    <div className="flex justify-between items-center  px-4  text-sm bg-gray-200">
      <div className="flex gap-4">
        <div className="flex items-center gap-2">
          <IoMailOpenOutline size={20} />{" "}
          <div>
            {loading ? <Skeleton className="bg-gray-300 w-32 h-4" /> : data?.email}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <FaPhoneAlt size={20} />{" "}
          <div>
            {loading ? (
              <Skeleton className="bg-gray-300 w-32 h-4" />
            ) : (
              data?.phoneNumber
            )}
          </div>
        </div>
      </div>
      <div>
        <Image src="/logo.png" alt="School Logo" width={100} height={100} />
      </div>
      <div className="sm:flex items-center gap-4 hidden">
        <Link
          href={`${data?.facebookLink}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-600 transition"
        >
          <AiOutlineFacebook size={20} />
        </Link>

        <Link
          href={`${data?.instaLink}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-pink-600 transition"
        >
          <FaInstagram size={20} />
        </Link>

        <Link
          href={`${data?.tiktokLink}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-800 transition"
        >
          <AiFillTikTok size={20} />
        </Link>

        {/* <Link
          href="https://www.twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sky-500 transition"
        >
          <CiTwitter size={20} />
        </Link> */}

        <Button className="md:flex hidden" variant="secondary">
          <Link href="/contact-us">Contact Us</Link>
        </Button>
      </div>
    </div>
  );
};

export default TopBar;
