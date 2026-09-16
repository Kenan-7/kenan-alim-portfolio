"use client";

import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type PointerEvent } from "react";
import { Braces, Cpu, Database, Workflow } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import { SiMongodb, SiNextdotjs, SiPython, SiReact } from "react-icons/si";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

type NodeId = "code" | "ai" | "data" | "product";
type ActiveId = NodeId | "core" | null;
type OrbitIcon = ComponentType<{ "aria-hidden"?: boolean | "true" | "false" }>;

const nodes = [
  {
    id: "code",
    index: "01",
    title: "Code",
    description: "Clean interfaces",
    technologies: ["React", "Next.js", "Java", "JavaScript"],
    Icon: Braces,
  },
  {
    id: "ai",
    index: "02",
    title: "AI Focus",
    description: "Currently learning intelligent workflows",
    technologies: ["Python", "Applied AI · Learning"],
    Icon: Cpu,
  },
  {
    id: "data",
    index: "03",
    title: "Data",
    description: "Structured systems",
    technologies: ["SQL", "MongoDB · Learning"],
    Icon: Database,
  },
  {
    id: "product",
    index: "04",
    title: "Product",
    description: "Real-world solutions",
    technologies: ["Family Barber Shop", "Real business product"],
    Icon: Workflow,
  },
] as const;

const innerOrbit = [
  { key: "react", label: "React", Icon: SiReact as OrbitIcon, angle: "0deg", counterAngle: "0deg", color: "#61dafb" },
  { key: "python", label: "Python", Icon: SiPython as OrbitIcon, angle: "120deg", counterAngle: "-120deg", color: "#ffd343" },
  { key: "sql", label: "SQL", Icon: Database as OrbitIcon, angle: "240deg", counterAngle: "-240deg", color: "#70a4d7" },
] as const;

const outerOrbit = [
  { key: "next", label: "Next.js", status: undefined, Icon: SiNextdotjs as OrbitIcon, angle: "60deg", counterAngle: "-60deg", color: "#f1efe9" },
  { key: "java", label: "Java", status: undefined, Icon: FaJava as OrbitIcon, angle: "180deg", counterAngle: "-180deg", color: "#f89820" },
  { key: "mongo", label: "MongoDB", status: "Learning", Icon: SiMongodb as OrbitIcon, angle: "300deg", counterAngle: "-300deg", color: "#47a248" },
] as const;

type MapStyle = CSSProperties & {
  "--map-x": string;
  "--map-y": string;
};

type OrbitStyle = CSSProperties & {
  "--orbit-angle": string;
  "--orbit-counter-angle": string;
  "--brand-color": string;
};

const initialMapStyle: MapStyle = {
  "--map-x": "0px",
  "--map-y": "0px",
};

export function InteractiveSystemMap() {
  const [active, setActive] = useState<ActiveId>(null);
  const [inView, setInView] = useState(true);
  const mapRef = useRef<HTMLDivElement>(null);
  const signalRef = useRef<SVGSVGElement>(null);
  const reducedMotion = useHydratedReducedMotion();

  useEffect(() => {
    const signalLayer = signalRef.current;
    if (!signalLayer) return;

    if (active || reducedMotion || !inView) signalLayer.pauseAnimations();
    else signalLayer.unpauseAnimations();
  }, [active, inView, reducedMotion]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(map);
    return () => observer.disconnect();
  }, []);

  function updateParallax(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 5;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 5;
    event.currentTarget.style.setProperty("--map-x", `${x.toFixed(2)}px`);
    event.currentTarget.style.setProperty("--map-y", `${y.toFixed(2)}px`);
  }

  function resetMap(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--map-x", "0px");
    event.currentTarget.style.setProperty("--map-y", "0px");
    if (event.pointerType !== "touch") setActive(null);
  }

  function activate(id: ActiveId, event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "touch") setActive(id);
  }

  function deactivate(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "touch" && event.currentTarget !== document.activeElement) setActive(null);
  }

  function selectNode(id: NodeId) {
    if (id === "product") {
      document.querySelector("#family-barber-shop")?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      setActive("product");
      return;
    }

    setActive(id);
  }

  const mapClass = `system-map${active ? ` is-interacting is-${active}` : ""}${inView ? "" : " is-map-out-of-view"}`;

  return (
    <div
      ref={mapRef}
      className={mapClass}
      style={initialMapStyle}
      onPointerMove={updateParallax}
      onPointerLeave={resetMap}
      onPointerDown={(event) => {
        if (event.pointerType === "touch" && !(event.target as Element).closest("button")) setActive(null);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
      aria-label="Interactive map of Kenan Alim's software-building system"
    >
      <div className="system-map-stage">
        <div className="map-grid" aria-hidden="true" />
        <div className="tech-orbits" aria-hidden="true">
          <div className="orbit-track orbit-track-inner">
            {innerOrbit.map(({ key, label, Icon, angle, counterAngle, color }) => (
              <div
                className={`orbit-position tech-${key}`}
                style={{
                  "--orbit-angle": angle,
                  "--orbit-counter-angle": counterAngle,
                  "--brand-color": color,
                } as OrbitStyle}
                key={key}
              >
                <div className="orbit-tech">
                  <div className="orbit-tech-content">
                    <Icon aria-hidden="true" />
                    <span className="orbit-tech-label">{label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="orbit-track orbit-track-outer">
            {outerOrbit.map(({ key, label, status, Icon, angle, counterAngle, color }) => (
              <div
                className={`orbit-position tech-${key}`}
                style={{
                  "--orbit-angle": angle,
                  "--orbit-counter-angle": counterAngle,
                  "--brand-color": color,
                } as OrbitStyle}
                key={key}
              >
                <div className="orbit-tech">
                  <div className="orbit-tech-content">
                    <Icon aria-hidden="true" />
                    <span className="orbit-tech-label">{label}{status && <small>{status}</small>}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <svg
          ref={signalRef}
          className="map-connections"
          viewBox="0 0 700 620"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <filter id="map-signal-glow" x="-200%" y="-200%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <path id="map-code-path" className="map-connection connection-code" d="M140 150 C208 185 265 245 350 310" />
          <path id="map-ai-path" className="map-connection connection-ai" d="M560 150 C492 185 435 245 350 310" />
          <path id="map-data-path" className="map-connection connection-data" d="M140 455 C210 425 274 370 350 310" />
          <path id="map-product-path" className="map-connection connection-product" d="M560 455 C490 425 426 370 350 310" />

          <g className="map-signals" filter="url(#map-signal-glow)">
              <circle className="map-signal" cx="0" cy="0" r="3">
                <animateMotion dur="10s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.01;0.13;1" calcMode="linear">
                  <mpath href="#map-code-path" />
                </animateMotion>
                <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;.01;.12;.14;1" />
              </circle>
              <circle className="map-signal" cx="0" cy="0" r="3">
                <animateMotion dur="10s" repeatCount="indefinite" keyPoints="1;1;0;0" keyTimes="0;.16;.28;1" calcMode="linear">
                  <mpath href="#map-data-path" />
                </animateMotion>
                <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;.15;.16;.27;.29;1" />
              </circle>
              <circle className="map-signal" cx="0" cy="0" r="3">
                <animateMotion dur="10s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;.31;.43;1" calcMode="linear">
                  <mpath href="#map-data-path" />
                </animateMotion>
                <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;.3;.31;.42;.44;1" />
              </circle>
              <circle className="map-signal" cx="0" cy="0" r="3">
                <animateMotion dur="10s" repeatCount="indefinite" keyPoints="1;1;0;0" keyTimes="0;.47;.59;1" calcMode="linear">
                  <mpath href="#map-ai-path" />
                </animateMotion>
                <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;.46;.47;.58;.6;1" />
              </circle>
              <circle className="map-signal" cx="0" cy="0" r="3">
                <animateMotion dur="10s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;.61;.71;1" calcMode="linear">
                  <mpath href="#map-ai-path" />
                </animateMotion>
                <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;.6;.61;.7;.72;1" />
              </circle>
              <circle className="map-signal map-signal-final" cx="0" cy="0" r="3.5">
                <animateMotion dur="10s" repeatCount="indefinite" keyPoints="1;1;0;0" keyTimes="0;.73;.87;1" calcMode="linear">
                  <mpath href="#map-product-path" />
                </animateMotion>
                <animate attributeName="opacity" dur="10s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;.72;.73;.86;.88;1" />
              </circle>
          </g>
        </svg>

        <button
          type="button"
          className="system-core"
          aria-label="KA, software builder. Activate the complete system map."
          aria-pressed={active === "core"}
          onPointerEnter={(event) => activate("core", event)}
          onPointerLeave={deactivate}
          onFocus={() => setActive("core")}
          onClick={() => setActive("core")}
        >
          <span className="core-status"><i />System online</span>
          <strong>KA</strong>
          <span className="core-role">Software builder</span>
          <span className="core-message">Building useful systems</span>
        </button>

        {nodes.map(({ id, index, title, description, technologies, Icon }) => (
          <button
            type="button"
            className={`system-node system-node-${id}`}
            aria-label={`${title}: ${description}. ${technologies.join(", ")}${id === "product" ? ". Scroll to the Family Barber Shop project." : ""}`}
            aria-pressed={active === id}
            onPointerEnter={(event) => activate(id, event)}
            onPointerLeave={deactivate}
            onFocus={() => setActive(id)}
            onClick={() => selectNode(id)}
            key={id}
          >
            <span className="system-node-index">{index} / {title}</span>
            <Icon aria-hidden="true" />
            <span className="system-node-copy">
              <strong>{title}</strong>
              <span>{description}</span>
            </span>
            <span className="system-node-tools">
              {technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </span>
          </button>
        ))}

      </div>

      <div className="system-map-caption" aria-hidden="true">
        <span>System / 001</span>
        <span>Interactive build map</span>
      </div>
    </div>
  );
}
