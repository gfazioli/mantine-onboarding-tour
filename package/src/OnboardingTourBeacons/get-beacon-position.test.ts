import { getBeaconPosition } from './get-beacon-position';

const square = (radius = '0px') => ({
  borderTopLeftRadius: radius,
  borderTopRightRadius: radius,
  borderBottomLeftRadius: radius,
  borderBottomRightRadius: radius,
});
const viewport = { width: 1000, height: 800 };
const rect = { left: 100, top: 100, width: 200, height: 40 };

describe('getBeaconPosition', () => {
  it('sits on the top-end corner of a square target', () => {
    expect(
      getBeaconPosition({
        rect,
        position: 'top-end',
        offset: 0,
        size: 12,
        rtl: false,
        style: square(),
        viewport,
      })
    ).toEqual({ x: 300, y: 100, visible: true });
  });

  it('moves onto the arc of a rounded corner', () => {
    const { x, y } = getBeaconPosition({
      rect,
      position: 'top-end',
      offset: 0,
      size: 12,
      rtl: false,
      style: square('8px'),
      viewport,
    });
    const inset = (1 - Math.SQRT1_2) * 8;
    expect(x).toBeCloseTo(300 - inset);
    expect(y).toBeCloseTo(100 + inset);
  });

  it('reads a percentage radius against the width, clamped to half the box', () => {
    const { y } = getBeaconPosition({
      rect,
      position: 'top-start',
      offset: 0,
      size: 12,
      rtl: false,
      style: square('50%'),
      viewport,
    });
    // 50% of 200 is 100, clamped to half the height: 20
    expect(y).toBeCloseTo(100 + (1 - Math.SQRT1_2) * 20);
  });

  it('flips start and end in RTL', () => {
    expect(
      getBeaconPosition({
        rect,
        position: 'top-end',
        offset: 0,
        size: 12,
        rtl: true,
        style: square(),
        viewport,
      }).x
    ).toBe(100);
  });

  it('puts the beacon outside a small target', () => {
    expect(
      getBeaconPosition({
        rect: { left: 100, top: 100, width: 16, height: 16 },
        position: 'top-end',
        offset: 0,
        size: 12,
        rtl: false,
        style: square('4px'),
        viewport,
      })
    ).toEqual({ x: 122, y: 94, visible: true });
  });

  it('moves toward the centre by the offset, centred positions on one axis only', () => {
    expect(
      getBeaconPosition({
        rect,
        position: 'bottom-center',
        offset: 5,
        size: 12,
        rtl: false,
        style: square(),
        viewport,
      })
    ).toEqual({ x: 200, y: 135, visible: true });
    expect(
      getBeaconPosition({
        rect,
        position: 'middle-start',
        offset: -5,
        size: 12,
        rtl: false,
        style: square(),
        viewport,
      })
    ).toEqual({ x: 95, y: 120, visible: true });
  });

  it('keeps the beacon inside the viewport, and hides it with its target', () => {
    expect(
      getBeaconPosition({
        rect: { left: 900, top: 0, width: 100, height: 40 },
        position: 'top-end',
        offset: 0,
        size: 12,
        rtl: false,
        style: square(),
        viewport,
      })
    ).toEqual({ x: 990, y: 10, visible: true });
    expect(
      getBeaconPosition({
        rect: { left: 100, top: -100, width: 100, height: 40 },
        position: 'top-end',
        offset: 0,
        size: 12,
        rtl: false,
        style: square(),
        viewport,
      }).visible
    ).toBe(false);
  });

  it('hides the beacon of a target scrolled out of a scrollable ancestor', () => {
    const input = {
      position: 'top-end' as const,
      offset: 0,
      size: 12,
      rtl: false,
      style: square(),
      viewport,
      // A sidebar from y 60 to 500
      clip: { left: 0, top: 60, right: 240, bottom: 500 },
    };
    expect(
      getBeaconPosition({ ...input, rect: { left: 20, top: 10, width: 200, height: 40 } }).visible
    ).toBe(false);
    expect(
      getBeaconPosition({ ...input, rect: { left: 20, top: 40, width: 200, height: 40 } }).visible
    ).toBe(true);
    expect(
      getBeaconPosition({ ...input, rect: { left: 20, top: 520, width: 200, height: 40 } }).visible
    ).toBe(false);
  });

  it('hides the beacon when nested containers share no visible area', () => {
    const { visible } = getBeaconPosition({
      rect: { left: 20, top: 400, width: 200, height: 250 },
      position: 'top-end',
      offset: 0,
      size: 12,
      rtl: false,
      style: square(),
      viewport,
      // An inner container starting below where its outer one ends
      clip: { left: 0, top: 600, right: 240, bottom: 500 },
    });
    expect(visible).toBe(false);
  });

  it('keeps the beacon of a target cut by a container on its visible part', () => {
    // The sidebar shows y 60 to 500; the target starts 20 px above its top edge
    const { x, y, visible } = getBeaconPosition({
      rect: { left: 20, top: 40, width: 200, height: 40 },
      position: 'top-end',
      offset: 0,
      size: 12,
      rtl: false,
      style: square(),
      viewport,
      clip: { left: 0, top: 60, right: 240, bottom: 500 },
    });
    expect(visible).toBe(true);
    expect(x).toBe(220);
    expect(y).toBe(70);
  });
});
