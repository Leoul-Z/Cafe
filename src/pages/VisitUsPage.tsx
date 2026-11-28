import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";

export function VisitUsPage() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 6 = Sat
  const isWeekend = day === 0 || day === 6;
  const openHour = isWeekend ? 8 : 7;
  const closeHour = isWeekend ? 18 : 19;
  const toEthiopianHour = (h: number) => (h + 6) % 12 || 12;
  const currentHour = now.getHours() + now.getMinutes() / 60;
  const isOpenNow = currentHour >= openHour && currentHour < closeHour;

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-paper">
      <Navbar />
      <header className="flex w-full max-w-[1120px] gap-12 px-10 py-16 items-start mobile:flex-col mobile:gap-6 mobile:px-5 mobile:py-10">
        <div className="flex grow shrink-0 basis-0 flex-col items-start gap-6">
          <h1 className="font-['Archivo'] text-[96px] font-[900] leading-[88px] tracking-[-0.04em] text-ink mobile:text-[56px] mobile:leading-[52px]">
            Visit us
          </h1>
          <p className="font-['Archivo'] text-[28px] font-[700] leading-[34px] tracking-[-0.01em] text-ink mobile:text-[22px] mobile:leading-[28px]">
            Addis Ababa, Ethiopia.
          </p>
          <p className="font-body text-muted text-[17px] leading-[26px]">
            No bookings, just walk in. Lattes, jebena buna, hot &amp; soft
            drinks, and fresh cakes baked every morning.
          </p>
        </div>

        <div className="flex w-[400px] flex-none flex-col items-start gap-4 mobile:w-full">
          <div className="flex w-full items-center justify-between rounded-sm bg-ink px-4 py-3.5 gap-4">
            <span className="text-mono font-mono text-[#ffffff]">
              {isOpenNow ? "OPEN NOW" : "CLOSED NOW"}
            </span>
            <span className="text-price font-price text-[#ffffff]">
              {isOpenNow
                ? `Until ${toEthiopianHour(closeHour)}:00 LT today`
                : `Opens ${toEthiopianHour(openHour)}:00 LT`}
            </span>
          </div>
          <div className="flex w-full items-center gap-3">
            <a
              href="https://maps.google.com/?q=Addis+Ababa+Ethiopia"
              target="_blank"
              rel="noreferrer"
              className="flex h-12 grow items-center justify-center rounded-sm bg-cobalt px-5 hover:bg-ink transition-colors"
            >
              <span className="whitespace-nowrap text-mono font-mono text-[#ffffff]">
                GET DIRECTIONS
              </span>
            </a>
            <a
              href="tel:+251116674290"
              className="flex h-12 items-center justify-center rounded-sm border-2 border-solid border-ink px-5 hover:bg-cobalt-soft transition-colors"
            >
              <span className="whitespace-nowrap text-mono font-mono text-ink">
                CALL US
              </span>
            </a>
          </div>
        </div>
      </header>

      <section className="flex w-full max-w-[1120px] items-start gap-12 px-10 pb-20 mobile:flex-col mobile:gap-10 mobile:px-5 mobile:pb-12">
        <div className="flex grow shrink-0 basis-0 flex-col items-start gap-4 w-full">
          <h2 className="w-full text-section font-section text-ink border-b-2 border-solid border-ink pb-2">
            Hours (Ethiopian Time)
          </h2>
          <div className="flex w-full flex-col items-start">
            <div
              className={`flex w-full justify-between border-b border-dashed border-ink py-3 items-baseline gap-4 ${
                day >= 1 && day <= 5 ? "bg-cobalt-soft px-2" : ""
              }`}
            >
              <span
                className={`text-item font-item ${
                  day >= 1 && day <= 5 ? "text-cobalt" : "text-ink"
                }`}
              >
                Monday – Friday{day >= 1 && day <= 5 ? " (today)" : ""}
              </span>
              <span
                className={`text-price font-price ${
                  day >= 1 && day <= 5 ? "text-cobalt" : "text-ink"
                }`}
              >
                1:00–1:00 LT
              </span>
            </div>
            <div
              className={`flex w-full justify-between border-b border-dashed border-ink py-3 items-baseline gap-4 ${
                day === 6 ? "bg-cobalt-soft px-2" : ""
              }`}
            >
              <span
                className={`text-item font-item ${
                  day === 6 ? "text-cobalt" : "text-ink"
                }`}
              >
                Saturday{day === 6 ? " (today)" : ""}
              </span>
              <span
                className={`text-price font-price ${
                  day === 6 ? "text-cobalt" : "text-ink"
                }`}
              >
                2:00–12:00 LT
              </span>
            </div>
            <div
              className={`flex w-full justify-between border-b border-dashed border-ink py-3 items-baseline gap-4 ${
                day === 0 ? "bg-cobalt-soft px-2" : ""
              }`}
            >
              <span
                className={`text-item font-item ${
                  day === 0 ? "text-cobalt" : "text-ink"
                }`}
              >
                Sunday{day === 0 ? " (today)" : ""}
              </span>
              <span
                className={`text-price font-price ${
                  day === 0 ? "text-cobalt" : "text-ink"
                }`}
              >
                2:00–12:00 LT
              </span>
            </div>
            <div className="flex w-full justify-between border-b border-dashed border-ink py-3 items-baseline gap-4">
              <span className="text-item font-item text-ink">
                Public holidays
              </span>
              <span className="text-price font-price text-ink">
                2:00–9:00 LT
              </span>
            </div>
          </div>
          <p className="text-body font-body text-muted">
            All hours in Ethiopian Local Time (LT). Cakes baked fresh before
            opening.
          </p>
        </div>

        <div className="flex grow shrink-0 basis-0 flex-col items-start gap-4 w-full">
          <h2 className="w-full text-section font-section text-ink border-b-2 border-solid border-ink pb-2">
            At the café
          </h2>
          <div className="flex w-full flex-col items-start">
            <div className="flex w-full items-start gap-6 border-b border-dashed border-ink py-3">
              <span className="w-24 flex-none text-mono font-mono text-ink pt-1">
                CEREMONY
              </span>
              <span className="text-body font-body text-muted">
                Traditional clay-pot jebena buna poured twice daily at 4:00 and
                10:00 LT.
              </span>
            </div>
            <div className="flex w-full items-start gap-6 border-b border-dashed border-ink py-3">
              <span className="w-24 flex-none text-mono font-mono text-ink pt-1">
                WALK IN
              </span>
              <span className="text-body font-body text-muted">
                No reservations needed. Call ahead if you are bringing a group
                of six or more.
              </span>
            </div>
            <div className="flex w-full items-start gap-6 border-b border-dashed border-ink py-3">
              <span className="w-24 flex-none text-mono font-mono text-ink pt-1">
                PAYMENT
              </span>
              <span className="text-body font-body text-muted">
                Telebirr, bank cards and Ethiopian Birr all welcome at the
                counter.
              </span>
            </div>
            <div className="flex w-full items-start gap-6 border-b border-dashed border-ink py-3">
              <span className="w-24 flex-none text-mono font-mono text-ink pt-1">
                BEANS
              </span>
              <span className="text-body font-body text-muted">
                250g bags of Yirgacheffe, Sidamo and Guji roasted every Tuesday,
                from ETB 650.
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="flex w-full flex-col items-center bg-ink mt-auto">
        <div className="flex w-full max-w-[1120px] flex-col items-start gap-5 px-10 pt-8 pb-6 mobile:px-5 mobile:pt-6">
          <div className="flex w-full items-center justify-between border-t-2 border-solid border-[#ffffff] pt-4 gap-6 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-3">
            <span className="text-item font-item text-[#ffffff]">
              Mon–Fri 1:00–1:00 LT · Sat–Sun 2:00–12:00 LT · Addis Ababa
            </span>
            <div className="flex items-center gap-6">
              <Link
                to="/menu"
                className="text-mono font-mono text-[#ffffff] hover:underline"
              >
                MENU
              </Link>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-mono font-mono text-[#ffffff] hover:underline"
              >
                INSTAGRAM
              </a>
              <a
                href="tel:+251116674290"
                className="text-mono font-mono text-[#ffffff] hover:underline"
              >
                +251 11 667 4290
              </a>
            </div>
          </div>
          <span className="text-display font-display text-[#ffffff] mobile:text-[72px] mobile:leading-[64px]">
            XLEO CAFE
          </span>
          <span className="text-mono font-mono text-[#ffffff]">
            © 2026 XLEO CAFE · ADDIS ABABA
          </span>
        </div>
      </footer>
    </div>
  );
}
