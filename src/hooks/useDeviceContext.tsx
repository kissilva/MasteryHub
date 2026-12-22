import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type ActiveDevice = "iphone" | "mac";

interface DeviceContextValue {
  device: ActiveDevice;
  detectedDevice: ActiveDevice;
  isManualOverride: boolean;
  setDevice: (next: ActiveDevice) => void;
  toggleDevice: () => void;
  resetToAuto: () => void;
}

const DEVICE_OVERRIDE_KEY = "mastery_hub_device_override_v1";

export function detectCurrentDevice(): ActiveDevice {
  if (typeof window === "undefined") return "mac";
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isMobileUa = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  const isNarrowViewport =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(max-width: 767px)").matches
      : window.innerWidth <= 767;
  return isMobileUa || isNarrowViewport ? "iphone" : "mac";
}

function readStoredOverride(): ActiveDevice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEVICE_OVERRIDE_KEY);
    if (raw === "iphone" || raw === "mac") return raw;
  } catch {
    // ignore storage errors
  }
  return null;
}

const DeviceContext = createContext<DeviceContextValue | null>(null);

export function DeviceProvider({ children }: { children: ReactNode }) {
  const [detectedDevice, setDetectedDevice] = useState<ActiveDevice>(() =>
    detectCurrentDevice()
  );
  const [manualOverride, setManualOverride] = useState<ActiveDevice | null>(() =>
    readStoredOverride()
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(max-width: 767px)");
    const handleChange = () => setDetectedDevice(detectCurrentDevice());
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  const setDevice = useCallback((next: ActiveDevice) => {
    setManualOverride(next);
    try {
      window.localStorage.setItem(DEVICE_OVERRIDE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const resetToAuto = useCallback(() => {
    setManualOverride(null);
    try {
      window.localStorage.removeItem(DEVICE_OVERRIDE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const device = manualOverride ?? detectedDevice;

  const toggleDevice = useCallback(() => {
    setDevice(device === "iphone" ? "mac" : "iphone");
  }, [device, setDevice]);

  const value = useMemo<DeviceContextValue>(
    () => ({
      device,
      detectedDevice,
      isManualOverride: manualOverride !== null,
      setDevice,
      toggleDevice,
      resetToAuto,
    }),
    [device, detectedDevice, manualOverride, resetToAuto, setDevice, toggleDevice]
  );

  return (
    <DeviceContext.Provider value={value}>{children}</DeviceContext.Provider>
  );
}

export function useDeviceContext(): DeviceContextValue {
  const ctx = useContext(DeviceContext);
  if (ctx) return ctx;
  const fallback = detectCurrentDevice();
  return {
    device: fallback,
    detectedDevice: fallback,
    isManualOverride: false,
    setDevice: () => undefined,
    toggleDevice: () => undefined,
    resetToAuto: () => undefined,
  };
}
