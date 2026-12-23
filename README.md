# manniondev

Source code for [mannion.dev](https://mannion.dev/), a personal portfolio and selected projects.

## Screenshots

![The mannion.dev portfolio showing its introduction and a featured project](./portfolio-preview.png)

The portfolio homepage from a local preview.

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
