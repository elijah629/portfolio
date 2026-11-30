import { SiGithub } from "@icons-pack/react-simple-icons";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ChairModel } from "@/components/chair-model";
import { site } from "@/data/site";
import chair from "@/images/the-chair.png";
import vexIdScan from "@/images/vexid-scan.webp";
import vexIdTracking from "@/images/vexid-tracking.webp";
import vexIdUi from "@/images/vexid-ui.webp";

const LinkButton = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link
    className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition hover:border-primary hover:text-primary"
    href={href}
    rel="noopener noreferrer"
    target="_blank"
  >
    {children}
    <ExternalLink className="size-4" />
  </Link>
);

export function FeaturedBuilds() {
  return (
    <section className="w-full px-6 py-20" id="featured-builds">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-4xl text-4xl font-bold md:text-6xl">
          Build logs, measurements, failed parts, and working revisions.
        </h2>

        <article className="mt-10 overflow-hidden rounded-xl border bg-secondary/20">
          <Image
            alt="CAD rendering and build overview for Eli Özcan's motorized VEX chair"
            className="aspect-[2/1] w-full border-b object-cover"
            priority
            src={chair}
          />
          <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="font-mono text-sm text-primary">
                STARDANCE 2026 · SUPER STAR
              </p>
              <h3 className="mt-2 text-4xl font-bold">The Chair</h3>
              <dl className="mt-6 grid grid-cols-2 gap-4 font-mono text-sm">
                <div>
                  <dt className="text-muted-foreground">Public devlogs</dt>
                  <dd className="mt-1 text-2xl">12</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Logged time</dt>
                  <dd className="mt-1 text-2xl">34h</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Drive motors</dt>
                  <dd className="mt-1 text-2xl">8</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Target speed</dt>
                  <dd className="mt-1 text-2xl">3.57 mph</dd>
                </div>
              </dl>
              <ChairModel />
            </div>
            <div className="space-y-5 leading-7 text-muted-foreground">
              <p>
                I turned a rolling classroom chair into a VEX V5 vehicle. I
                started by measuring the angled seat base, replacing an early
                bent-metal mount with a CAD-designed and 3D-printed bracket,
                then building the frame from VEX C-channel. The drivetrain uses
                four 200 RPM motors per side and a 72:48 gear ratio. My initial
                calculation estimated 24.8 lbf of pushing force.
              </p>
              <p>
                The latest logs close out both the hardware and software. Three
                V5 Brains now communicate through a framed serial protocol with
                startup handshakes, left/right assignment, health packets,
                retries, timeouts, and fault recovery. A rotation sensor
                replaced the broken throttle potentiometer; the controls now
                support calibrated forward/reverse input, normal turns, turns in
                place, and tuned steering feedback.
              </p>
              <p>
                The chair now drives reliably with a rider. Its displays report
                motor temperatures, faults, battery and link state, control
                positions, and communication diagnostics without blocking the
                control loop. Startup, parked, armed, and fault states keep the
                system predictable, with a restart-only E-STOP. One intermittent
                power-sharing issue remains under observation after low,
                mismatched batteries caused a Brain to shut down during testing.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <LinkButton href={site.stardanceChair}>
                  Read all devlogs
                </LinkButton>
                <LinkButton href="https://github.com/gmhs-robotics/the-chair">
                  <SiGithub className="size-4" />
                  Source + CAD
                </LinkButton>
                <LinkButton href={site.chairReel}>Build reel</LinkButton>
              </div>
            </div>
          </div>
        </article>

        <article className="mt-8 rounded-xl border bg-secondary/20 p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="font-mono text-sm text-primary">
                STARDANCE 2026 · 4 DEVLOGS · 12H
              </p>
              <h3 className="mt-2 text-4xl font-bold">vexID</h3>
              <div className="mt-5 space-y-4 leading-7 text-muted-foreground">
                <p>
                  I built an ML-assisted VEX V5 parts identification and
                  inventory system. Goal: point a phone at stored parts,
                  identify them, and attach useful inventory tags without
                  entering every variation by hand.
                </p>
                <p>
                  The newest build fuses filtered LiDAR depth with the AR mesh,
                  welds seams, removes bad geometry, preserves corners, repairs
                  small holes, and rejects blurry frames. AprilTags lock after
                  repeated viewpoints and mesh raycasts, while the scanner shows
                  live depth, mapped surfaces, coverage, range, tracking
                  quality, and lock progress.
                </p>
                <p>
                  I also built a Metal backend for AprilTag detection after
                  studying NVIDIA shaders and the C++ implementation. GPU
                  detection raises frame rate and improves tag placement during
                  3D scans, with a CPU fallback. Photo and scan workflows now
                  share an Area model, and the viewer gained highlighting and
                  better camera controls.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <LinkButton href={site.stardanceVexId}>
                  See screenshots + devlogs
                </LinkButton>
                <LinkButton href={site.stardance}>Stardance profile</LinkButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Image
                alt="vexID part tracking screenshot"
                className="col-span-2 rounded-lg border"
                src={vexIdTracking}
              />
              <Image
                alt="vexID iOS interface screenshot"
                className="rounded-lg border"
                src={vexIdUi}
              />
              <Image
                alt="vexID 3D scan and AprilTag screenshot"
                className="rounded-lg border"
                src={vexIdScan}
              />
            </div>
          </div>
        </article>

        <article
          className="mt-8 rounded-xl border bg-secondary/20 p-6 md:p-10"
          id="override"
        >
          <p className="font-mono text-sm text-primary">
            V5RC 28002A · 2026–2027
          </p>
          <h3 className="mt-2 text-4xl font-bold">Override + Ozton</h3>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="text-xl font-semibold">Override: the robot</h4>
              <p className="mt-3 leading-7 text-muted-foreground">
                I do CAD and programming for our competition robot. One of our
                problems was picking up the same game piece off the floor and
                against a wall. I redesigned the top plastic on the intake and
                worked on the pivot so we could do both with the same mechanism.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold">Ozton: the Rust library</h4>
              <p className="mt-3 leading-7 text-muted-foreground">
                I built Ozton so I could change how the robot follows a path
                without rewriting every autonomous routine. Now I can chain
                paths, estimate where the robot is from its sensors, and log
                what actually happened when a run looks better in sim than it
                does on the field.
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href={site.robotEvents}>Competition results</LinkButton>
          </div>
        </article>
      </div>
    </section>
  );
}
