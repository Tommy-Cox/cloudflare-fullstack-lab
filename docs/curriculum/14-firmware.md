# Lesson 14 (later): Firmware pulling notes over LTE-M

**Layer:** Hardware · **Estimated time:** open-ended · **Tag when done:** `lesson-14`

> This is an outline for later. It'll be filled in once the hardware is chosen and on the bench.

## Milestone
A real e-ink display shows a note sent from your phone, using the same check-in protocol as the Lesson 10 simulator.

## Prerequisites
- Lesson 10 (a working protocol and simulator)
- A microcontroller with an LTE-M modem, an e-ink panel, and a power source

## Concepts
| Concept | In one line |
|---|---|
| LTE-M | Low-power cellular for IoT: slow and with high latency, but very power-efficient. Design for small payloads. |
| Power saving | Sleep most of the time, wake up, check in, and go back to sleep. The polling interval is a battery budget. |
| TLS on small devices | Certificate trust stores, clock sync, and memory limits. |
| HTTP over a modem | AT commands vs a library on the board. Handle timeouts and retries. |
| E-ink rendering | Full vs partial refresh, ghosting, and 1-bit vs grayscale images. |
| Storing the token | Keep it in flash, never hard-coded in the source. Plan how a display gets set up. |
| OTA updates | Signed firmware images, so a display only installs firmware you built. |

## Outline
- [ ] Hello world on the board: blink an LED, then draw text on the panel.
- [ ] Bring the modem up, attach to the network, and make an HTTPS GET to `/api/ping`.
- [ ] Do the check-in → download → render flow, the same as `display-sim.mjs`.
- [ ] Deep sleep between checks, and measure the current draw.
- [ ] Error handling: no signal, server errors, a corrupted download.
- [ ] Provisioning: how a new display gets its token.
- [ ] (Stretch) signed OTA firmware updates.

## Done when
- [ ] A note sent from your phone shows up on the real display
- [ ] The display survives a day of losing and regaining signal

## Wrap up
Write your notes in `docs/lessons/14-firmware.md`, commit, then run `git tag lesson-14 && git push --tags`.
