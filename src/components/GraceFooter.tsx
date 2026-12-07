import { Link } from "react-router-dom";
import { useSiteData } from "../context/SiteDataContext";

export function GraceFooter() {
  const { data } = useSiteData();
  const telHref = `tel:${data.info.phone.replace(/\s+/g, "")}`;

  return (
    <footer className="flex w-full flex-col items-center bg-[#1a3530] px-12 pt-10 pb-6 mobile:px-5 mt-auto">
      <div className="flex w-full max-w-[1440px] flex-col items-start gap-4">
        <div className="flex w-full items-center justify-between border-b border-solid border-[#3b5c55] pb-4 gap-6 mobile:flex-col mobile:items-start mobile:gap-3">
          <span className="font-['Poppins'] text-[16px] font-[500] leading-[24px] text-[#e5dccb]">
            {data.info.weekdayHours} · {data.info.city}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/menu"
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#f3ede2] hover:text-[#e3c38e] transition-colors"
            >
              Menu
            </Link>
            <Link
              to="/visit"
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#f3ede2] hover:text-[#e3c38e] transition-colors"
            >
              Visit
            </Link>
            <Link
              to="/admin"
              className="font-['Poppins'] text-[14px] font-[500] leading-[21px] text-[#d9d1c0] hover:text-[#e3c38e] transition-colors"
            >
              Admin
            </Link>
            <a
              href={telHref}
              className="font-['Poppins'] text-[14px] font-[600] leading-[21px] text-[#e3c38e] hover:underline"
            >
              {data.info.phone}
            </a>
          </div>
        </div>
        <span className="font-['Poppins'] text-[96px] font-[700] leading-[88px] tracking-tighter text-[#f3ede2] mobile:text-[44px] mobile:leading-[44px]">
          {data.info.cafeName}
        </span>
        <div className="flex w-full items-center justify-between mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-1">
          <span className="font-['Poppins'] text-[12px] font-[600] leading-[18px] tracking-[0.3em] text-[#e3c38e]">
            ADDIS ABABA
          </span>
          <span className="font-['Poppins'] text-[12px] font-[400] leading-[18px] text-[#d9d1c0]">
            © 2026 {data.info.cafeName} · {data.info.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
