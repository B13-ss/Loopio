const noopSpan = {
  setStatus: () => undefined,
  setAttributes: () => undefined,
  setAttribute: () => undefined,
  recordException: () => undefined,
  end: () => undefined,
};

export interface OpenTelemetry {
  sdk: unknown;
  resource: unknown;
  traceExporter: unknown;
  start: () => void;
}

export async function withSpan<T>(
  _opts: { name: string; tracer?: string },
  cb: (span: typeof noopSpan) => Promise<T>,
): Promise<T> {
  return cb(noopSpan);
}

export function withSpanSync<T>(
  _opts: { name: string; tracer?: string },
  cb: (span: typeof noopSpan) => T,
): T {
  return cb(noopSpan);
}

export function getMeter() {
  return {
    createObservableGauge: () => ({}),
    addBatchObservableCallback: () => undefined,
  };
}

export function initOpenTelemetry(_opts: {
  serviceName: string;
  configOverrides?: Record<string, unknown>;
  meterProviderViews?: unknown;
}): OpenTelemetry {
  return {
    start: () => undefined,
    sdk: null,
    resource: null,
    traceExporter: null,
  };
}
