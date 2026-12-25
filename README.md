# manniondev

Source code for [mannion.dev](https://mannion.dev/), a personal portfolio and selected projects.

[![The mannion.dev homepage, with an introduction, an interactive tuna and the selected work section.](portfolio-screenshot.webp)](https://mannion.dev/)

https://github.com/user-attachments/assets/220ec8e2-b473-4a17-b63f-0f3873706a32

[Watch the 8 second promo](promo/promo.mp4)

https://github.com/user-attachments/assets/7cd0faf9-0e44-454c-8bcf-8a0f38780ea4

[Open the Wind Embermere MP4](public/assets/wind-embermere-15s.mp4)

[![GitArena Stats](https://gitarena.dev/api/badge/ionisingTuna?timeframe=month&theme=light&color=orange)](https://gitarena.dev/u/ionisingTuna)

## Development

You need Node.js and npm ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```


## Code architecture

```mermaid
flowchart TD
    Router["TanStack Start routes"] --> Home["Landing and portfolio UI"]
    Work["portfolio-work.ts: portfolio information"] --> Home
    Activity["Bundled GitHub activity JSON"] --> Rolling["rolling-github-activity: date-window formatting"]
    Rolling --> Home
    Home <--> Pref["Browser theme preference"]
```

## Local setup

```mermaid
flowchart TD
    Repo["Clone with Node.js and npm installed"] --> Install["npm install"]
    Install --> Dev["npm run dev"]
    Dev --> Preview["Open the development URL"]
```
