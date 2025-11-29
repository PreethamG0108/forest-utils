// Validates whether a given polygon (forest boundary)
// is well-formed, non-self-intersecting, and above a minimum area threshold.
// Perfect example for a code sample: clean, typed, documented, and testable.

export type Point = { x: number; y: number };

/**
 * Calculates polygon area using the Shoelace formula.
 */
export function calculatePolygonArea(points: Point[]): number {
  if (points.length < 3) return 0;

  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const j = (i + 1) % points.length;
    area += points[i].x * points[j].y - points[j].x * points[i].y;
  }
  return Math.abs(area / 2);
}

/**
 * Validates a polygon boundary:
 * 1. Must have >= 3 points
 * 2. Cannot self-intersect
 * 3. Must exceed minimum required area
 */
export function validateForestBoundary(
  points: Point[],
  minArea: number = 50
): { valid: boolean; reason?: string } {
  if (points.length < 3) {
    return { valid: false, reason: "Boundary must contain at least 3 points" };
  }

  if (calculatePolygonArea(points) < minArea) {
    return { valid: false, reason: "Boundary area is below minimum threshold" };
  }

  // Simple self-intersection check
  const intersects = (a: Point, b: Point, c: Point, d: Point): boolean => {
    const det = (p1: Point, p2: Point, p3: Point): number =>
      (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);

    return (
      det(a, b, c) * det(a, b, d) < 0 &&
      det(c, d, a) * det(c, d, b) < 0
    );
  };

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 2; j < points.length; j++) {
      const nextI = (i + 1) % points.length;
      const nextJ = (j + 1) % points.length;

      // Avoid checking adjacent edges
      if (nextI === j || nextJ === i) continue;

      if (intersects(points[i], points[nextI], points[j], points[nextJ])) {
        return { valid: false, reason: "Boundary self-intersects" };
      }
    }
  }

  return { valid: true };
}
