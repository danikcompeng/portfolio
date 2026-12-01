# Media sources

Every file here is real material from Dani's own apps. Each PNG also carries its origin in
an embedded text chunk (`impeccable embed-prompt --read <file>`).

| File | Source |
|---|---|
| `bitewise-loop-{dark,light}.mp4` | `meal-cost-tracker/design/videos/bitewise-loop-*.mp4` at `0a7f5a8` (re-recorded on 2026-11-27 with its motion polish `55f1be7`, in `639d06c`, on the demo account; the polish reached production at `0a7f5a8`, after the recording): Today's rings, then the swap sheet on lunch (skip, swap, Undo), demo account, 786 × 1704, 25 fps, no audio |
| `bitewise-loop-poster-{dark,light}.png` | Frame at 3.2 s of the loop videos at `0a7f5a8` (playback starts there: Today after the login and the rings' fill, still from 3.0 to 5.0 s; re-made in round 14) |
| `bitewise-today-{dark,light}.png` | https://trybitewise.vercel.app via Try the demo, Today with Show details opened, scrolled 70 px so the whole card clears the Scan button (Playwright, 393 × 852 @2, 2026-11-27; nothing logged, swapped or reset), so it shows the daily targets the hero loop doesn't (round 15; were frames of the tours before `639d06c`, dated Nov 25); the case study's first screen |
| `ascend-loop-{dark,light}.mp4` | `habit-tracker/design/videos/ascend-loop-*.mp4` at `687de6d` (re-recorded on production on 2026-11-27, after Feature 10i's motion polish): three habits held on Today until the New zone: Summit card, 786 × 1704, 30 fps, no audio |
| `ascend-loop-poster-{dark,light}.png` | Frame at 1.0 s of the Ascend loops at `687de6d` (playback starts there, past the fade-in; re-made in round 13); the video still replaced the earlier tile screenshots |
| `orbit-loop-{dark,light}.mp4` | `network-crm/design/videos/orbit-loop-*.mp4` at `51f5333` (re-recorded on the live site on 2026-11-27, after the motion polish deploy `e3ee93b`; the demo's dates count back from that day, so its slider starts on Sep 28): recorded on the live site's demo account: the 3D map turned with a scripted drag, then Watch it grow, 786 × 1704, 30 fps, no audio |
| `orbit-loop-poster-{dark,light}.png` | Frame at 10.0 s of the Orbit loops at `51f5333` (playback starts there; re-made in round 13; the first seconds show a touch marker); replaces the earlier `orbit-map-*` screenshots |
| `bitewise-cost-{dark,light}.png` | Frames at 53.6 s of `bitewise-demo-dark.mp4` and 53.7 s of `bitewise-demo-light-real-scan.mp4` (meal-cost-tracker, before `639d06c`): the Chicken rice bowl's cost per serving; the Bitewise tile's still (restored in round 11). Round 14: the same screen in the re-recorded tours (52.16 s dark, 49.80 s light at `0a7f5a8`) differs only by compression noise (no pixel off by more than 40 of 255), so kept |
| `bitewise-swap-sheet-{dark,light}.png` | The case study's swap figure: https://trybitewise.vercel.app via Try the demo, Today unscrolled, the swap sheet opened from Breakfast (Overnight oats) (Playwright, 393 × 852 @2, 2026-11-25; nothing swapped or reset) |
| `bitewise-demo-{dark,light}.mp4` | `meal-cost-tracker/design/videos/bitewise-demo-{dark,light}-real-scan.mp4` at `0a7f5a8` (re-recorded after the motion polish, Dani's iPhone scan spliced in at 55.72 s light, 55.88 s dark): the full tour (starts at 2.5 s, past the login), played in the Bitewise tile's Demo video dialog |
| `bitewise-demo-poster-{dark,light}.png` | Frame at 4.0 s of `bitewise-demo-{dark,light}-real-scan.mp4` at `0a7f5a8` (Today with its rings full; still from 3.1 to 6.3 s): shown in the Demo video dialog only if autoplay is refused, since the tour's 2.5 s start frame is mid-fill (round 15) |
| `ascend-demo-{dark,light}.mp4` | `habit-tracker/design/videos/ascend-demo-*.mp4` at `687de6d`: the full tour (starts at 3.1 s, past the login), played in the Ascend tile's Demo video dialog |
| `orbit-demo-{dark,light}.mp4` | `network-crm/design/videos/orbit-demo-*.mp4` at `51f5333`: the full tour (starts at 3.5 s light, 3.3 s dark, past the login), played in the Orbit tile's Demo video dialog |
| `ascend-climb-{dark,light}.png` | `habit-tracker/docs/screenshots/feature-10/climb-top-*.png` at `5d9acb6` (1170 × 2532): Climb scrolled to its top, in space; the Ascend tile's still |
| `orbit-person-{dark,light}.png` | https://orbit-dk.vercel.app via Try the demo, People, Grace Liu (a demo contact), top of her page (Playwright, 393 × 852 @2, 2026-11-27; nothing changed); the Orbit tile's still |
| `ascend-today-{dark,light}.png` | `habit-tracker/docs/screenshots/feature-10/today-*.png` at `687de6d` (1170 × 2532): Today with the Climb strip at 8,763 m, demo account, Fri, Nov 27; the Ascend case study's header phone |
| `ascend-summit-{dark,light}.png` | `habit-tracker/docs/screenshots/feature-10/climb-*.png` at `687de6d` (1170 × 2532): Climb as it opens at the demo's 8,763 m, the balloon at the Summit, the Into the clouds band at 10,000 m; the Ascend case study's figure |
| `orbit-today-{dark,light}.png` | `network-crm/docs/screenshots/feature-4/today-*.png` at `b6c8edf` (1170 × 2532): Today on the demo account, Wednesday, November 25 (12 Sent, 5 In process, 1 Offers, 6 follow-ups due); the Orbit case study's header phone |
| `orbit-map3d-{dark,light}.png` | `network-crm/docs/screenshots/feature-7/live-map-*.png` at `b6c8edf` (1170 × 2532): the 3D map on the production site, demo account (20 people, 3 introduction chains); the Orbit case study's figure |

All numbers and names visible in the screenshots are the apps' demo data.
