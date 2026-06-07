export type RectForceNode = {
  id: string;
  width: number;
  height: number;
  scale?: 'small' | 'medium' | 'large' | 'full';
};

export type RectForcePlacement = RectForceNode & {
  x: number;
  y: number;
};

export type RectForcePath = {
  id: string;
  d: string;
};

type SimulationNode = RectForceNode & {
  cx: number;
  cy: number;
  vx: number;
  vy: number;
  anchorX: number;
};

type PositionedRect = RectForceNode & {
  cx: number;
  cy: number;
};

type SolveOptions = {
  width: number;
  padding?: number;
  iterations?: number;
};

const DEFAULT_PADDING = 34;
const SIDE_COLUMN_BIAS = 0.31;
const ORGANIC_COLLISION_MARGIN = 18;
const ORGANIC_JITTER_DRIFT = 0.22;

export function solveSequentialRectForceLayout(
  inputNodes: RectForceNode[],
  options: SolveOptions,
): { height: number; placements: RectForcePlacement[]; paths: RectForcePath[] } {
  const padding = options.padding ?? DEFAULT_PADDING;
  const width = Math.max(320, options.width);
  const usableWidth = Math.max(1, width - padding * 2);
  const nodes = seedNodes(inputNodes, width, padding);
  const iterations = options.iterations ?? 320;

  for (let tick = 0; tick < iterations; tick += 1) {
    const cooling = 1 - tick / iterations;
    applySequenceForces(nodes, width, usableWidth, cooling);
    applyDensityForces(nodes, width, cooling);
    applyRectCollisions(nodes, padding, cooling);
    applyOrderConstraints(nodes);
    applyBounds(nodes, width, padding);
    integrate(nodes);
  }

  applyOrderConstraints(nodes);
  applyBounds(nodes, width, padding);
  normalizeTop(nodes, padding);
  applySequentialOrganicJitter(nodes, width, padding);
  normalizeTop(nodes, padding);

  const placements = nodes.map((node) => ({
    id: node.id,
    width: node.width,
    height: node.height,
    scale: node.scale,
    x: node.cx - node.width / 2,
    y: node.cy - node.height / 2,
  }));
  const height = Math.max(...placements.map((node) => node.y + node.height), 0) + padding;

  return {
    height,
    placements,
    paths: buildSequentialRectPaths(placements),
  };
}

function seedNodes(inputNodes: RectForceNode[], width: number, padding: number): SimulationNode[] {
  let cursorY = padding;
  return inputNodes.map((node, index) => {
    const centerBias = node.scale === 'full' ? 0 : index % 2 === 0 ? -SIDE_COLUMN_BIAS : SIDE_COLUMN_BIAS;
    const organicOffset = (hashUnit(node.id) - 0.5) * width * 0.07;
    const anchorX = clamp(width / 2 + centerBias * width + organicOffset, padding + node.width / 2, width - padding - node.width / 2);
    const verticalOffset = (hashUnit(`${node.id}:y`) - 0.5) * 46;
    const cy = cursorY + node.height / 2 + verticalOffset;
    cursorY += Math.max(170, node.height * 0.62 + 96);

    return {
      ...node,
      cx: anchorX,
      cy,
      vx: 0,
      vy: 0,
      anchorX,
    };
  });
}

function applySequenceForces(nodes: SimulationNode[], width: number, usableWidth: number, cooling: number) {
  const springStrength = 0.014 + cooling * 0.012;
  const anchorStrength = 0.018;

  nodes.forEach((node) => {
    node.vx += (node.anchorX - node.cx) * anchorStrength;
    if (node.scale === 'full') {
      node.vx += (width / 2 - node.cx) * 0.04;
    }
  });

  for (let index = 0; index < nodes.length - 1; index += 1) {
    const current = nodes[index];
    const next = nodes[index + 1];
    const desiredY = (current.height + next.height) * 0.5 + (current.scale === 'full' || next.scale === 'full' ? 118 : 76);
    const yDelta = next.cy - current.cy;
    const yForce = (yDelta - desiredY) * springStrength;
    current.vy += yForce;
    next.vy -= yForce;

    const desiredXDelta = next.scale === 'full' || current.scale === 'full'
      ? 0
      : (index % 2 === 0 ? 0.52 : -0.52) * usableWidth;
    const xDelta = next.cx - current.cx;
    const xForce = (xDelta - desiredXDelta) * springStrength * 0.3;
    current.vx += xForce;
    next.vx -= xForce;
  }
}

function applyDensityForces(nodes: SimulationNode[], width: number, cooling: number) {
  const bandStrength = 0.0016 + cooling * 0.0028;
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
      const other = nodes[otherIndex];
      const verticalDistance = Math.abs(other.cy - node.cy);
      const desiredDistance = Math.min(520, (node.height + other.height) * 0.24 + 132);
      if (verticalDistance > desiredDistance) continue;

      const direction = other.cy >= node.cy ? 1 : -1;
      const force = (desiredDistance - verticalDistance) * bandStrength;
      node.vy -= force * direction;
      other.vy += force * direction;

      const horizontalDirection = other.cx >= node.cx ? 1 : -1;
      const lateralForce = Math.min(18, force * 0.5);
      node.vx -= lateralForce * horizontalDirection;
      other.vx += lateralForce * horizontalDirection;
    }
  }

  nodes.forEach((node) => {
    node.vx += (width / 2 - node.cx) * 0.0012;
  });
}

function applyRectCollisions(nodes: SimulationNode[], padding: number, cooling: number) {
  const baseMargin = 26 + cooling * 12;

  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
      const other = nodes[otherIndex];
      const margin = baseMargin + (Math.abs(otherIndex - index) === 1 ? 18 : 0);
      const dx = other.cx - node.cx || 0.01;
      const dy = other.cy - node.cy || 0.01;
      const overlapX = (node.width + other.width) / 2 + margin - Math.abs(dx);
      const overlapY = (node.height + other.height) / 2 + margin - Math.abs(dy);

      if (overlapX <= 0 || overlapY <= 0) continue;

      if (overlapY < overlapX * 0.8) {
        const direction = otherIndex > index ? 1 : Math.sign(dy);
        const push = overlapY * 0.54;
        node.cy -= push * direction * 0.42;
        other.cy += push * direction * 0.58;
        node.vy -= push * direction * 0.08;
        other.vy += push * direction * 0.08;
      } else {
        const direction = Math.sign(dx);
        const push = overlapX * 0.5;
        node.cx -= push * direction;
        other.cx += push * direction;
      }

      node.cx = Number.isFinite(node.cx) ? node.cx : padding + node.width / 2;
      other.cx = Number.isFinite(other.cx) ? other.cx : padding + other.width / 2;
    }
  }
}

function applyOrderConstraints(nodes: SimulationNode[]) {
  for (let index = 0; index < nodes.length - 1; index += 1) {
    const current = nodes[index];
    const next = nodes[index + 1];
    const minGap = current.scale === 'full' || next.scale === 'full' ? 104 : 64;
    const minNextCenter = current.cy + current.height / 2 + next.height / 2 + minGap;
    if (next.cy >= minNextCenter) continue;

    const correction = minNextCenter - next.cy;
    next.cy += correction;
    next.vy = Math.max(0, next.vy);
  }
}

function applyBounds(nodes: SimulationNode[], width: number, padding: number) {
  nodes.forEach((node) => {
    const minX = padding + node.width / 2;
    const maxX = width - padding - node.width / 2;
    if (minX <= maxX) {
      node.cx = clamp(node.cx, minX, maxX);
    } else {
      node.cx = width / 2;
    }
    node.cy = Math.max(padding + node.height / 2, node.cy);
  });
}

function integrate(nodes: SimulationNode[]) {
  nodes.forEach((node) => {
    node.vx *= 0.58;
    node.vy *= 0.58;
    node.cx += node.vx;
    node.cy += node.vy;
  });
}

function normalizeTop(nodes: SimulationNode[], padding: number) {
  const minTop = Math.min(...nodes.map((node) => node.cy - node.height / 2));
  const delta = padding - minTop;
  nodes.forEach((node) => {
    node.cy += delta;
  });
}

function applySequentialOrganicJitter(nodes: SimulationNode[], width: number, padding: number) {
  let previousDx = 0;
  let previousDy = 0;
  const xCap = clamp(width * 0.065, 44, 128);
  const yCap = clamp(width * 0.035, 24, 74);

  nodes.forEach((node, index) => {
    const xFreedom = getMovementFreedom(nodes, index, width, padding, 'x', xCap);
    const yFreedom = getMovementFreedom(nodes, index, width, padding, 'y', yCap);
    const seed = `${node.id}:${index}:${previousDx.toFixed(1)}:${previousDy.toFixed(1)}`;
    const desiredDx = organicSignedNoise(`${seed}:x`) * xCap + previousDx * ORGANIC_JITTER_DRIFT;
    const desiredDy = organicSignedNoise(`${seed}:y`) * yCap + previousDy * ORGANIC_JITTER_DRIFT * 0.72;
    const dx = clamp(desiredDx, -xFreedom.negative, xFreedom.positive);
    const dy = clamp(desiredDy, -yFreedom.negative, yFreedom.positive);

    node.cx += dx;
    node.cy += dy;
    previousDx = dx;
    previousDy = dy;
  });
}

function getMovementFreedom(
  nodes: SimulationNode[],
  index: number,
  width: number,
  padding: number,
  axis: 'x' | 'y',
  cap: number,
) {
  const negativeBound = axis === 'x'
    ? Math.max(0, nodes[index].cx - (padding + nodes[index].width / 2))
    : cap;
  const positiveBound = axis === 'x'
    ? Math.max(0, width - padding - nodes[index].width / 2 - nodes[index].cx)
    : cap;

  return {
    negative: findMaximumSafeShift(nodes, index, width, padding, axis, -1, Math.min(cap, negativeBound)),
    positive: findMaximumSafeShift(nodes, index, width, padding, axis, 1, Math.min(cap, positiveBound)),
  };
}

function findMaximumSafeShift(
  nodes: SimulationNode[],
  index: number,
  width: number,
  padding: number,
  axis: 'x' | 'y',
  direction: -1 | 1,
  maximum: number,
) {
  if (maximum <= 0) return 0;

  let low = 0;
  let high = maximum;
  for (let step = 0; step < 9; step += 1) {
    const midpoint = (low + high) / 2;
    if (isShiftSafe(nodes, index, width, padding, axis, direction * midpoint)) {
      low = midpoint;
    } else {
      high = midpoint;
    }
  }

  return low;
}

function isShiftSafe(
  nodes: SimulationNode[],
  index: number,
  width: number,
  padding: number,
  axis: 'x' | 'y',
  delta: number,
) {
  const shifted = {
    ...nodes[index],
    cx: nodes[index].cx + (axis === 'x' ? delta : 0),
    cy: nodes[index].cy + (axis === 'y' ? delta : 0),
  };

  if (shifted.cx - shifted.width / 2 < padding || shifted.cx + shifted.width / 2 > width - padding) {
    return false;
  }

  if (shifted.cy - shifted.height / 2 < padding) {
    return false;
  }

  if (index > 0 && !keepsSequentialGap(nodes[index - 1], shifted)) {
    return false;
  }

  if (index < nodes.length - 1 && !keepsSequentialGap(shifted, nodes[index + 1])) {
    return false;
  }

  return nodes.every((node, otherIndex) => {
    if (otherIndex === index) return true;
    return !rectsOverlap(shifted, node, ORGANIC_COLLISION_MARGIN);
  });
}

function keepsSequentialGap(previous: PositionedRect, next: PositionedRect) {
  const minGap = previous.scale === 'full' || next.scale === 'full' ? 104 : 64;
  const previousBottom = previous.cy + previous.height / 2;
  const nextTop = next.cy - next.height / 2;
  return nextTop - previousBottom >= minGap;
}

function rectsOverlap(first: PositionedRect, second: PositionedRect, margin: number) {
  return Math.abs(first.cx - second.cx) < (first.width + second.width) / 2 + margin
    && Math.abs(first.cy - second.cy) < (first.height + second.height) / 2 + margin;
}

export function buildSequentialRectPaths(placements: RectForcePlacement[]): RectForcePath[] {
  return placements.slice(0, -1).map((placement, index) => {
    const next = placements[index + 1];
    const { from, to, sideRoute } = getSequentialConnectionPoints(placement, next, index);
    const horizontal = Math.abs(to.x - from.x);
    const vertical = Math.abs(to.y - from.y);

    let d: string;
    if (!sideRoute || horizontal < 72) {
      const c1Y = from.y + vertical * 0.38;
      const c2Y = to.y - vertical * 0.38;
      const wave = (index % 2 === 0 ? 1 : -1) * Math.min(150, Math.max(58, vertical * 0.2));
      d = `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} C ${(from.x + wave).toFixed(1)} ${c1Y.toFixed(1)} ${(to.x - wave).toFixed(1)} ${c2Y.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
    } else {
      const direction = to.x > from.x ? 1 : -1;
      const tension = Math.min(310, Math.max(110, horizontal * 0.58));
      const c1X = from.x + tension * direction;
      const c2X = to.x - tension * direction;
      const c1Y = from.y + vertical * 0.22;
      const c2Y = to.y - vertical * 0.24;
      d = `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} C ${c1X.toFixed(1)} ${c1Y.toFixed(1)} ${c2X.toFixed(1)} ${c2Y.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
    }

    return {
      id: `${placement.id}-${next.id}`,
      d,
    };
  });
}

function getSequentialConnectionPoints(fromNode: RectForcePlacement, toNode: RectForcePlacement, index: number) {
  const fromCenterX = fromNode.x + fromNode.width / 2;
  const fromCenterY = fromNode.y + fromNode.height / 2;
  const toCenterX = toNode.x + toNode.width / 2;
  const toCenterY = toNode.y + toNode.height / 2;
  const horizontalShift = toCenterX - fromCenterX;
  const sideRoute = Math.abs(horizontalShift) > Math.min(fromNode.width, toNode.width) * 0.18
    && fromNode.scale !== 'full'
    && toNode.scale !== 'full';

  if (sideRoute) {
    const direction = horizontalShift >= 0 ? 1 : -1;
    return {
      sideRoute,
      from: {
        x: fromNode.x + (direction > 0 ? fromNode.width : 0),
        y: fromNode.y + fromNode.height * 0.68,
      },
      to: {
        x: toNode.x + (direction > 0 ? 0 : toNode.width),
        y: toNode.y + toNode.height * 0.28,
      },
    };
  }

  const laneOffset = (index % 2 === 0 ? 1 : -1) * Math.min(90, Math.max(44, Math.abs(horizontalShift) * 0.18));
  return {
    sideRoute,
    from: {
      x: clamp(fromCenterX + laneOffset, fromNode.x + 32, fromNode.x + fromNode.width - 32),
      y: fromNode.y + (toCenterY >= fromCenterY ? fromNode.height : 0),
    },
    to: {
      x: clamp(toCenterX - laneOffset, toNode.x + 32, toNode.x + toNode.width - 32),
      y: toNode.y + (toCenterY >= fromCenterY ? 0 : toNode.height),
    },
  };
}

function hashUnit(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return ((hash >>> 0) % 10000) / 10000;
}

function organicSignedNoise(value: string) {
  const unit = hashUnit(value) * 2 - 1;
  return Math.sign(unit) * Math.pow(Math.abs(unit), 0.72);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
