import { motion } from "motion/react";
import { GraceFooter } from "../components/GraceFooter";
import { GraceHeader } from "../components/GraceHeader";
import { Reveal } from "../components/Reveal";
import { SmoothImage } from "../components/SmoothImage";
import { useSiteData } from "../context/SiteDataContext";

const WEEK_HOURS = [
  { dayIndex: 1, name: "Monday", hours: "1:00–1:00 LT" },
  { dayIndex: 2, name: "Tuesday", hours: "1:00–1:00 LT" },
  { dayIndex: 3, name: "Wednesday", hours: "1:00–1:00 LT" },
  { dayIndex: 4, name: "Thursday", hours: "1:00–1:00 LT" },
  { dayIndex: 5, name: "Friday", hours: "1:00–1:00 LT" },
  { dayIndex: 6, name: "Saturday", hours: "2:00–12:00 LT" },
  { dayIndex: 0, name: "Sunday", hours: "2:00–12:00 LT" },
];

export function VisitUsPage() {
  const { data } = useSiteData();
  const info = data.info;
  const telHref = `tel:${info.phone.replace(/\s+/g, "")}`;
  const now = new Date();
  const todayIndex = now.getDay(); // 0 = Sun, 6 = Sat
  const isWeekend = todayIndex === 0 || todayIndex === 6;
  const openHour = isWeekend ? 8 : 7;
  const closeHour = isWeekend ? 18 : 19;
  const toEthiopianHour = (h: number) => (h + 6) % 12 || 12;
  const currentHour = now.getHours() + now.getMinutes() / 60;
  const isOpenNow = currentHour >= openHour && currentHour < closeHour;

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-[#e5dccb]">
      <section className="flex w-full flex-col items-center bg-[#1a3530] pb-20 mobile:pb-12">
        <GraceHeader />

        <div className="flex w-full max-w-[1280px] items-center gap-14 px-10 pt-10 mobile:flex-col mobile:items-start mobile:gap-8 mobile:px-5 mobile:pt-6">
          <div className="flex grow shrink-0 basis-0 flex-col items-start gap-7 mobile:basis-auto">
            <span className="rise font-['Poppins'] text-[13px] font-[600] leading-[20px] tracking-[0.35em] text-[#e3c38e] mobile:text-[11px] mobile:leading-[16.5px] mobile:tracking-[0.2em]">
              VISIT US
            </span>
            <h1 className="rise rise-2 font-['Poppins'] text-[64px] font-[700] leading-[68px] tracking-[-0.02em] text-[#f3ede2] mobile:text-[40px] mobile:leading-[44px]">
              Come in, sit down, stay a while.
            </h1>
            <span className="rise rise-2 max-w-[480px] font-['Poppins'] text-[17px] font-[400] leading-[28px] text-[#d9d1c0]">
              Fresh coffee from first light, cakes out of the oven every
              morning, and a table with your name on it in Addis Ababa.
            </span>
            <div className="rise rise-3 flex items-center gap-2 rounded-full bg-[#244a43] px-4 py-2">
              <div
                className={`flex h-2 w-2 flex-none items-start rounded-full ${
                  isOpenNow ? "bg-[#7fd18b]" : "bg-[#e3c38e]"
                }`}
              />
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[20px] text-[#f3ede2]">
                {isOpenNow
                  ? `Open now · closes ${toEthiopianHour(closeHour)}:00 LT`
                  : `Closed now · opens ${toEthiopianHour(openHour)}:00 LT`}
              </span>
            </div>
            <div className="rise rise-4 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                href="https://maps.google.com/?q=Addis+Ababa+Ethiopia"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-full bg-[#e3c38e] px-7 py-4 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.25)]"
              >
                <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530]">
                  Get directions
                </span>
                <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                href={telHref}
                className="flex items-center rounded-full border border-solid border-[#e3c38e] px-7 py-4 hover:bg-[#e3c38e] hover:text-[#1a3530] transition-colors duration-200 group"
              >
                <span className="whitespace-nowrap font-['Poppins'] text-[15px] font-[500] leading-[22px] text-[#f3ede2] group-hover:text-[#1a3530] transition-colors">
                  Call {info.phone}
                </span>
              </motion.a>
            </div>
          </div>
          <div className="rise rise-2 h-[480px] w-[540px] flex-none overflow-hidden bg-[#24453f] rounded-tl-[72px] rounded-br-[72px] rounded-tr-[20px] rounded-bl-[20px] shadow-[0px_24px_48px_0px_#00000040] mobile:h-[280px] mobile:w-full mobile:rounded-tl-[40px] mobile:rounded-br-[40px]">
            <SmoothImage
              alt={`${info.cafeName} interior`}
              className="h-full w-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              src="/images/unsplash/photo-1501339847302-ac426a4a7cbb.jpg"
            />
          </div>
        </div>
      </section>

      <section className="flex w-full max-w-[1280px] gap-5 px-10 pt-20 pb-10 items-stretch mobile:flex-col mobile:px-5 mobile:pt-12">
        <Reveal className="w-[520px] flex-none mobile:w-full">
          <div className="flex h-full w-full flex-col items-start gap-5 bg-[#f3ede2] px-8 py-8 rounded-tl-[16px] rounded-br-[56px] rounded-tr-[16px] rounded-bl-[16px] mobile:px-5 mobile:py-6">
            <div className="flex flex-col items-start gap-1">
              <span className="font-['Poppins'] text-[12px] font-[700] leading-[18px] tracking-[0.25em] text-[#7a521a]">
                WHEN WE&#39;RE OPEN
              </span>
              <h2 className="font-['Poppins'] text-[32px] font-[700] leading-[38px] text-[#1a3530] mobile:text-[26px] mobile:leading-[32px] mobile:tracking-normal">
                Opening hours
              </h2>
            </div>

            <div className="flex w-full flex-col items-start gap-1">
              {WEEK_HOURS.map((row) => {
                const isToday = row.dayIndex === todayIndex;
                if (isToday) {
                  return (
                    <div
                      key={row.name}
                      className="flex w-full items-center gap-2 bg-[#1a3530] px-3 py-2.5 rounded-tl-[12px] rounded-br-[20px] rounded-tr-[4px] rounded-bl-[4px]"
                    >
                      <span className="font-['Poppins'] text-[15px] font-[700] leading-[22px] text-[#f3ede2]">
                        {row.name}
                      </span>
                      <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] text-[#1a3530] rounded-full bg-[#e3c38e] px-2 py-0.5">
                        TODAY
                      </span>
                      <div className="flex items-start grow" />
                      <span className="whitespace-nowrap font-['Poppins'] text-[15px] font-[700] leading-[22px] text-[#e3c38e]">
                        {row.hours}
                      </span>
                    </div>
                  );
                }
                return (
                  <div
                    key={row.name}
                    className="flex w-full items-end gap-2 px-3 py-2"
                  >
                    <span className="font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530]">
                      {row.name}
                    </span>
                    <div className="flex items-start grow mb-1.5 border-b-2 border-dotted border-[#b9ae99]" />
                    <span className="whitespace-nowrap font-['Poppins'] text-[15px] font-[600] leading-[22px] text-[#1a3530]">
                      {row.hours}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex w-full items-start gap-3 border-t border-solid border-[#d9d1c0] pt-4">
              <span className="font-['Poppins'] text-[11px] font-[700] leading-[16px] text-[#1a3530] rounded-full bg-[#e3c38e] px-2 py-0.5">
                LT
              </span>
              <span className="font-['Poppins'] text-[13px] font-[400] leading-[20px] text-[#3a4a45]">
                LT = local Ethiopian time. 1:00 LT is 7:00 AM.
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100} className="grow shrink-0 basis-0 mobile:basis-auto">
          <div className="flex h-full min-h-[520px] w-full flex-col items-start overflow-hidden bg-[#cfd8c9] relative rounded-tl-[56px] rounded-br-[16px] rounded-tr-[16px] rounded-bl-[16px] mobile:min-h-[340px]">
            <div className="flex h-5 flex-none items-start bg-[#f3ede2] w-[140%] absolute left-[-20%] top-[38%] rotate-[-8deg]" />
            <div className="flex h-3 flex-none items-start bg-[#e5dccb] w-[140%] absolute left-[-20%] top-[72%] rotate-[4deg]" />
            <div className="flex w-5 items-start bg-[#f3ede2] h-[140%] absolute top-[-20%] left-[30%] rotate-[10deg]" />
            <div className="flex w-3 items-start bg-[#e5dccb] h-[140%] absolute top-[-20%] left-[74%] rotate-[-6deg]" />
            <div className="flex h-24 w-32 flex-none items-start rounded-3xl bg-[#b7c6ae] absolute left-[8%] top-[8%]" />
            <div className="flex h-28 w-40 flex-none items-start rounded-[28px] bg-[#b7c6ae] absolute right-[6%] bottom-[6%]" />
            <div className="flex flex-col items-center gap-2 absolute left-[44%] top-[22%]">
              <div className="relative flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[#1a3530] shadow-[0px_8px_20px_0px_#1a353059] text-[30px] text-[#e3c38e]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e3c38e] opacity-30" />
                <svg
                  aria-hidden="true"
                  className="relative font-['Inter'] text-[30px] font-[400] leading-[45px] text-[#e3c38e]"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7m0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </div>
            <div className="flex flex-col items-start gap-2 bg-[#f3ede2] px-6 py-5 shadow-[0px_10px_30px_0px_#1a35302e] absolute left-6 bottom-6 rounded-tl-[20px] rounded-br-[20px] rounded-tr-[6px] rounded-bl-[6px] mobile:left-4 mobile:right-4 mobile:bottom-4">
              <span className="font-['Poppins'] text-[18px] font-[700] leading-[24px] text-[#1a3530]">
                {info.cafeName} · {info.city}
              </span>
              <span className="font-['Poppins'] text-[14px] font-[400] leading-[20px] text-[#3a4a45]">
                {info.city}
              </span>
              <a
                href="https://maps.google.com/?q=Addis+Ababa+Ethiopia"
                target="_blank"
                rel="noreferrer"
                className="font-['Poppins'] text-[14px] font-[600] leading-[20px] text-[#7a521a] hover:underline"
              >
                Open in Maps →
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal className="w-full max-w-[1280px]">
        <section className="flex w-full items-start gap-12 px-10 pt-10 pb-20 mobile:flex-col mobile:gap-6 mobile:px-5 mobile:pb-14">
          <div className="flex w-80 flex-none flex-col items-start gap-1 mobile:w-full mobile:flex-none">
            <h2 className="font-['Poppins'] text-[32px] font-[700] leading-[38px] text-[#1a3530] mobile:text-[26px] mobile:leading-[32px] mobile:tracking-normal">
              Good to know
            </h2>
          </div>
          <div className="flex grow shrink-0 basis-0 flex-col items-start mobile:basis-auto w-full">
            <div className="flex w-full items-center justify-between border-t-2 border-solid border-[#1a3530] py-4 gap-4 hover:px-2 transition-all duration-200">
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#1a3530]">
                Free Wi-Fi
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[20px] text-[#3a4a45] text-right">
                Ask the counter for the password
              </span>
            </div>
            <div className="flex w-full items-center justify-between border-t border-solid border-[#c9bfa9] py-4 gap-4 hover:px-2 transition-all duration-200">
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#1a3530]">
                Vegan &amp; gluten-free
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[20px] text-[#3a4a45] text-right">
                Marked on the menu
              </span>
            </div>
            <div className="flex w-full items-center justify-between border-t border-solid border-[#c9bfa9] py-4 gap-4 hover:px-2 transition-all duration-200">
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#1a3530]">
                Card &amp; mobile payments
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[20px] text-[#3a4a45] text-right">
                Telebirr, CBE Birr &amp; cards
              </span>
            </div>
            <div className="flex w-full items-center justify-between border-y border-solid border-[#c9bfa9] py-4 gap-4 hover:px-2 transition-all duration-200">
              <span className="font-['Poppins'] text-[16px] font-[600] leading-[24px] text-[#1a3530]">
                Takeaway
              </span>
              <span className="font-['Poppins'] text-[13px] font-[500] leading-[20px] text-[#3a4a45] text-right">
                Every drink and slice, to go
              </span>
            </div>
          </div>
        </section>
      </Reveal>

      <GraceFooter />
    </div>
  );
}
