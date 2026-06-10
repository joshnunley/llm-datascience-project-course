import { useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { solveSequentialRectForceLayout, type RectForcePlacement, type RectForcePath } from '../layout/rectForceLayout';

export type ExhibitFigure = {
  src: string;
  alt: string;
};

export type ExhibitNode = {
  id: string;
  marker: string;
  label: string;
  title: string;
  summary: string;
  caption?: string;
  figure?: ExhibitFigure;
  demo?: ReactNode;
  scale?: 'small' | 'medium' | 'large' | 'full';
  placement?: 'left' | 'right' | 'wide';
};

type ExhibitSequenceProps = {
  nodes: ExhibitNode[];
  textPosition?: 'top' | 'bottom';
  roomTextSide?: 'left' | 'right';
  ariaLabel?: string;
  sequenceId?: string;
};

type SolvedLayout = {
  height: number;
  width: number;
  placements: RectForcePlacement[];
  paths: RectForcePath[];
};

export function ExhibitSequence({
  nodes,
  textPosition = 'top',
  roomTextSide = 'left',
  ariaLabel = 'Connected node sequence',
  sequenceId = 'story',
}: ExhibitSequenceProps) {
  const sequenceRef = useRef<HTMLElement | null>(null);
  const measureNodeRefs = useRef<Array<HTMLElement | null>>([]);
  const layoutSignatureRef = useRef('');
  const [solvedLayout, setSolvedLayout] = useState<SolvedLayout | null>(null);
  const [isDesktopCandidate, setIsDesktopCandidate] = useState(false);
  const [viewportWindow, setViewportWindow] = useState({ y: 0, height: 0 });

  useLayoutEffect(() => {
    const sequence = sequenceRef.current;
    if (!sequence) return;

    let animationFrame = 0;

    const measure = () => {
      const sequenceRect = sequence.getBoundingClientRect();
      const shouldSolve = sequenceRect.width >= 820;
      setIsDesktopCandidate(shouldSolve);

      const measuredNodes = nodes.map((node, index) => {
        const element = measureNodeRefs.current[index];
        if (!element) return null;
        const image = element.querySelector('img');
        if (node.figure && image instanceof HTMLImageElement && image.naturalWidth === 0) {
          // Still loading: wait for the load/error listener to re-measure.
          if (!image.complete) return null;
          // Failed to load: measure with a 4:3 fallback box so the layout still solves.
          const rect = element.getBoundingClientRect();
          const imageRect = image.getBoundingClientRect();
          const fallbackImageHeight = ((imageRect.width || rect.width) * 3) / 4;
          return {
            id: node.id,
            width: Math.round(rect.width),
            height: Math.round(rect.height - imageRect.height + fallbackImageHeight),
            scale: node.scale,
          };
        }
        const rect = element.getBoundingClientRect();
        return {
          id: node.id,
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          scale: node.scale,
        };
      });

      if (!shouldSolve || measuredNodes.some((node) => !node || node.width <= 0 || node.height <= 0)) {
        layoutSignatureRef.current = '';
        setSolvedLayout(null);
        return;
      }

      const concreteNodes = measuredNodes as NonNullable<(typeof measuredNodes)[number]>[];
      const signature = `${Math.round(sequenceRect.width)}:${concreteNodes.map((node) => `${node.id}:${node.width}x${node.height}`).join('|')}`;
      if (signature === layoutSignatureRef.current) return;

      const solved = solveSequentialRectForceLayout(concreteNodes, {
        width: Math.round(sequenceRect.width),
      });

      layoutSignatureRef.current = signature;
      setSolvedLayout({
        width: Math.round(sequenceRect.width),
        ...solved,
      });
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(measure);
    };

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(sequence);
    measureNodeRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    const images = Array.from(sequence.querySelectorAll('.exhibit-measure-layer img'));
    images.forEach((image) => {
      image.addEventListener('load', scheduleMeasure);
      image.addEventListener('error', scheduleMeasure);
    });
    window.addEventListener('resize', scheduleMeasure);
    scheduleMeasure();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      images.forEach((image) => {
        image.removeEventListener('load', scheduleMeasure);
        image.removeEventListener('error', scheduleMeasure);
      });
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [nodes]);

  useLayoutEffect(() => {
    const sequence = sequenceRef.current;
    if (!sequence || !solvedLayout) return;

    const updateViewportWindow = () => {
      const storyTop = sequence.getBoundingClientRect().top + window.scrollY;
      const visibleTop = Math.max(0, window.scrollY - storyTop);
      const visibleBottom = Math.min(solvedLayout.height, visibleTop + window.innerHeight);
      setViewportWindow({
        y: visibleTop,
        height: Math.max(32, visibleBottom - visibleTop),
      });
    };

    updateViewportWindow();
    window.addEventListener('scroll', updateViewportWindow, { passive: true });
    window.addEventListener('resize', updateViewportWindow);

    return () => {
      window.removeEventListener('scroll', updateViewportWindow);
      window.removeEventListener('resize', updateViewportWindow);
    };
  }, [solvedLayout]);

  const placementMap = new Map(solvedLayout?.placements.map((placement) => [placement.id, placement]));
  const nodeMap = new Map(nodes.map((node) => [node.id, node]));
  const solved = Boolean(solvedLayout);
  const pendingSolvedLayout = isDesktopCandidate && !solved;

  const jumpToScrollMapPosition = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!solvedLayout || !sequenceRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientY - rect.top) / Math.max(1, rect.height);
    const storyTop = sequenceRef.current.getBoundingClientRect().top + window.scrollY;
    const target = storyTop + solvedLayout.height * ratio - window.innerHeight * 0.42;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(0, target),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const renderNode = (node: ExhibitNode, index: number, mode: 'measure' | 'visible') => {
    const placement = node.placement ?? (index % 2 === 0 ? 'left' : 'right');
    const solvedPlacement = mode === 'visible' ? placementMap.get(node.id) : undefined;
    const copy = (
      <div className="exhibit-copy exhibit-node-copy">
        <span className="section-kicker">
          <span>{node.marker}</span>
          {node.label}
        </span>
        <h2>{node.title}</h2>
        <p>{node.summary}</p>
        {node.caption ? <p className="exhibit-caption-text">{node.caption}</p> : null}
      </div>
    );

    return (
      <article
        id={mode === 'visible' ? node.id : undefined}
        key={`${mode}-${node.id}`}
        className={`exhibit-node ${node.demo ? 'exhibit-node-demo' : 'exhibit-node-figure'} exhibit-placement-${placement} exhibit-scale-${node.scale ?? 'large'} exhibit-node-text-${textPosition}`}
        ref={(element) => {
          if (mode === 'measure') {
            measureNodeRefs.current[index] = element;
          }
        }}
        style={solvedPlacement ? {
          left: `${solvedPlacement.x}px`,
          top: `${solvedPlacement.y}px`,
          width: `${solvedPlacement.width}px`,
        } : undefined}
        data-room-panel={mode === 'visible' ? index : undefined}
        data-room-panel-label={mode === 'visible' ? node.marker : undefined}
        data-room-text-side={mode === 'visible' ? roomTextSide : undefined}
      >
        <div className="exhibit-node-shell">
          {textPosition === 'top' ? copy : null}
          {node.demo ? (
            mode === 'measure' ? (
              <div className="exhibit-demo exhibit-demo-measure" />
            ) : (
              <div className="exhibit-demo">{node.demo}</div>
            )
          ) : null}
          {node.figure ? (
            <figure className="exhibit-media">
              <img src={node.figure.src} alt={node.figure.alt} loading={mode === 'measure' || index === 0 ? 'eager' : 'lazy'} />
            </figure>
          ) : null}
          {textPosition === 'bottom' ? copy : null}
        </div>
      </article>
    );
  };

  return (
    <section
      id={sequenceId}
      ref={sequenceRef}
      className={`exhibit-sequence exhibit-node-sequence ${solved ? 'exhibit-node-sequence-solved' : ''} ${pendingSolvedLayout ? 'exhibit-node-sequence-pending' : ''}`}
      style={solvedLayout ? { height: `${solvedLayout.height}px` } : undefined}
      aria-label={ariaLabel}
      data-room-text-side={roomTextSide}
    >
      <div className="exhibit-measure-layer" aria-hidden="true">
        {nodes.map((node, index) => renderNode(node, index, 'measure'))}
      </div>
      {solvedLayout ? (
        <svg
          className="exhibit-sequence-path"
          viewBox={`0 0 ${solvedLayout.width} ${solvedLayout.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {solvedLayout.paths.map((path) => (
            <path key={path.id} d={path.d} />
          ))}
        </svg>
      ) : null}
      {solvedLayout ? (
        <button
          className="exhibit-scroll-map"
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onPointerDown={jumpToScrollMapPosition}
        >
          <svg
            viewBox={`0 0 ${solvedLayout.width} ${solvedLayout.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g className="exhibit-scroll-map-paths">
              {solvedLayout.paths.map((path) => (
                <path key={path.id} d={path.d} />
              ))}
            </g>
          </svg>
          <span className="exhibit-scroll-map-preview" aria-hidden="true">
            {solvedLayout.placements.map((placement) => {
              const node = nodeMap.get(placement.id);
              if (!node) return null;
              return (
                <span
                  key={placement.id}
                  className={`exhibit-scroll-map-card exhibit-scroll-map-card-${node.scale ?? 'large'}`}
                  style={{
                    left: `${(placement.x / solvedLayout.width) * 100}%`,
                    top: `${(placement.y / solvedLayout.height) * 100}%`,
                    width: `${(placement.width / solvedLayout.width) * 100}%`,
                    height: `${(placement.height / solvedLayout.height) * 100}%`,
                  }}
                >
                  <span className="exhibit-scroll-map-copy">
                    <span>{node.marker}</span>
                    <strong>{node.title}</strong>
                  </span>
                  {node.figure ? (
                    <img src={node.figure.src} alt="" loading="lazy" />
                  ) : (
                    <span className="exhibit-scroll-map-demo-thumb">
                      <span />
                    </span>
                  )}
                </span>
              );
            })}
            <span
              className="exhibit-scroll-map-window"
              style={{
                top: `${(viewportWindow.y / solvedLayout.height) * 100}%`,
                height: `${(viewportWindow.height / solvedLayout.height) * 100}%`,
              }}
            />
          </span>
        </button>
      ) : null}
      {nodes.map((node, index) => renderNode(node, index, 'visible'))}
    </section>
  );
}
