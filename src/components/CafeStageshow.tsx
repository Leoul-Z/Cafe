import { Pause, Play } from "lucide-react";
import { useState } from "react";
import {
  Badge,
  Bar,
  Button,
  Collapse,
  Phone,
  Row,
  Stage,
  Toast,
  Window,
  type Act,
} from "../stageshow/kit";
import "../stageshow/kit/stageshow.css";
import "./CafeStageshow.css";

type DemoState = {
  selected: boolean;
  ordered: boolean;
};

const INITIAL: DemoState = {
  selected: false,
  ordered: false,
};

const script = async (a: Act<DemoState>) => {
  await a.wait(900);
  await a.click("oat-latte");
  a.put({ selected: true });
  await a.wait(700);
  await a.click("send-order");
  a.put({ ordered: true });
  await a.wait(2400);
  await a.snap(INITIAL);
  await a.wait(500);
};

export function CafeStageshow() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Interactive QR table menu preview"
      className="flex w-full max-w-[1280px] items-center justify-between gap-12 px-10 py-14 mobile:flex-col mobile:items-start mobile:gap-8 mobile:px-5 mobile:py-10"
    >
      <div className="flex max-w-[440px] flex-col items-start gap-4 mobile:max-w-full">
        <span className="font-sans text-[11px] font-[700] tracking-[0.28em] text-ochre">
          AT THE TABLE · QR MENU
        </span>
        <h2 className="font-sans text-[40px] font-[700] leading-[46px] tracking-[-0.02em] text-forest mobile:text-[30px] mobile:leading-[36px]">
          Scan, pick your cup, and relax.
        </h2>
        <p className="font-sans text-[15px] leading-[25px] text-ink-body">
          Every table at Grace Cafe has a quick QR menu. Browse fresh pours
          and morning bakes from your phone, send your pick straight to the
          bar, and we’ll bring it warm.
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-cream px-4 py-2 font-sans text-[12px] font-[600] text-forest hover:border-forest transition-colors"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play walkthrough</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause walkthrough</span>
            </>
          )}
        </button>
      </div>

      <div className="w-full max-w-[640px] flex-none mobile:max-w-full">
        <Stage<DemoState>
          width={640}
          height={420}
          compact={{ below: 560, width: 358, height: 420 }}
          initial={INITIAL}
          poster={{ selected: true, ordered: true }}
          play={paused ? "hover" : "loop"}
          script={script}
          cursor={{ at: { x: 470, y: 180 }, style: "circle" }}
          className="grace-stage"
        >
          {(s, _rect, layout) => (
            <>
              {layout !== "compact" && (
                <Window url="bar.gracecafe.et" className="gs-window">
                  <div className="gs-win-body">
                    <div className="gs-win-head">
                      <span className="gs-win-title">Live Bar Queue</span>
                      <Badge tone={s.ordered ? "success" : "neutral"}>
                        {s.ordered ? "1 new order" : "Ready"}
                      </Badge>
                    </div>

                    <div className="gs-win-list">
                      <Collapse open={s.ordered}>
                        <Row
                          title="Table 4 · Oat Latte"
                          subtitle="Single origin · Warm"
                          meta={<Badge tone="accent">ETB 260</Badge>}
                        />
                      </Collapse>
                      <Row
                        title="Table 2 · Ethiopian Buna"
                        subtitle="Fresh jebena pour"
                        meta={<Badge tone="neutral">Preparing</Badge>}
                      />
                      <Row
                        title={<Bar w={130} h={10} r={4} />}
                        subtitle={<Bar w={84} h={7} r={3} tone={3} />}
                        meta={<Bar w={46} h={18} r={9} tone={3} />}
                      />
                      <Row
                        title={<Bar w={112} h={10} r={4} />}
                        subtitle={<Bar w={72} h={7} r={3} tone={3} />}
                        meta={<Bar w={46} h={18} r={9} tone={3} />}
                      />
                    </div>
                  </div>
                </Window>
              )}

              <div
                className={
                  layout === "compact"
                    ? "gs-phone-wrap--compact"
                    : "gs-phone-wrap"
                }
              >
                <Phone width={layout === "compact" ? 290 : 268}>
                  <div className="gs-phone-screen">
                    <div className="gs-phone-top">
                      <span className="gs-phone-brand">Grace Cafe</span>
                      <Badge tone="accent">Table 4</Badge>
                    </div>

                    <div className="gs-tabs">
                      <span className="gs-tab gs-tab--active">Lattes</span>
                      <span className="gs-tab">Shai</span>
                      <span className="gs-tab">Cakes</span>
                    </div>

                    <div className="gs-menu-list">
                      <div
                        data-target="oat-latte"
                        data-selected={s.selected}
                        className="gs-item"
                      >
                        <div className="gs-item-info">
                          <span className="gs-item-name">Oat Latte</span>
                          <Bar w={92} h={6} r={3} tone={3} />
                        </div>
                        <span className="gs-item-price">ETB 260</span>
                      </div>

                      <div className="gs-item">
                        <div className="gs-item-info">
                          <span className="gs-item-name">Ethiopian Buna</span>
                          <Bar w={78} h={6} r={3} tone={3} />
                        </div>
                        <span className="gs-item-price">ETB 90</span>
                      </div>

                      <div className="gs-item">
                        <div className="gs-item-info">
                          <Bar w={84} h={9} r={4} />
                          <Bar w={64} h={6} r={3} tone={3} />
                        </div>
                        <Bar w={42} h={10} r={4} tone={3} />
                      </div>
                    </div>

                    <div className="gs-footer-cta">
                      <Button
                        data-target="send-order"
                        data-sent={s.ordered || undefined}
                        variant={s.ordered ? "secondary" : "primary"}
                        className="gs-cta-btn"
                      >
                        {s.ordered ? "Sent to bar · Table 4 ✓" : "Send to Table 4"}
                      </Button>
                      <Toast show={s.ordered}>
                        Barista received · ~4 min
                      </Toast>
                    </div>
                  </div>
                </Phone>
              </div>
            </>
          )}
        </Stage>
      </div>
    </section>
  );
}
