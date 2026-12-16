export function Heart({ on = true }: { on?: boolean }) {
  return (
    <svg className="v9-heart" viewBox="0 0 7 6" width="14" height="12" shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill={on ? "#ff2e88" : "#3a2a6a"}
        d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z"
      />
    </svg>
  );
}

export function CoinIcon() {
  return (
    <svg viewBox="0 0 6 8" width="12" height="16" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#ffe14d" d="M1 0h4v1h1v6H5v1H1V7H0V1h1z" />
      <path fill="#b8860b" d="M2 2h1v4H2z" />
    </svg>
  );
}
