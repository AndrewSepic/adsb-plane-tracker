# ADS-B live tracker (learning project)

Goal: learn WebSockets and real-time UI patterns for a frontend interview
(Electio: React + TS, maps, telemetry). Learning matters more than finishing.

Architecture:
- Node relay: polls an ADS-B API every few seconds (respect rate limits),
  pushes updates to clients over a WebSocket (`ws` package)
- React + TS + Vite client: Mapbox GL JS map with live plane markers,
  plus an altitude-over-time chart for a selected plane

Patterns to practice:
- Reconnect with backoff when the socket drops
- Buffer incoming messages, flush on an interval / rAF (not one render per message)
- Latest-value-per-plane for map positions
- Sliding time window for the altitude chart

How to help me:
- I write the code. Explain concepts, review what I wrote, and give hints.
- Only write code when I explicitly ask, and keep it to small snippets.
- Ask me how I'd approach something before suggesting a solution.