<a id="readme-top"></a>

<div align="center">

<a href="https://github.com/syedtaj7/BuildAI"><img src="docs/readme/hero.svg" width="100%" alt="BuildAI: Describe a startup idea, get a blueprint and working code"></a>

<img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React">&nbsp;<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">&nbsp;<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">

Tell BuildAI your idea in plain English. It structures the concept, writes a development blueprint and turns it into code you can preview and download.

[**Features**](#-features) · [**How it works**](#-how-it-works) · [**Quick start**](#-quick-start)

</div>

<img src="docs/readme/divider.svg" width="100%" alt="">

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 💡 Idea input
Write your idea the way you'd explain it to a friend.

</td>
<td width="50%" valign="top">

### 🗺️ Blueprint
AI turns it into a structured plan: features, pages and data.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧰 Tech advisor
Suggests a stack that fits the idea.

</td>
<td width="50%" valign="top">

### ✍️ Prompt editor
Tweak the generation prompt before building.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 👀 Build preview
See the generated app as a live HTML preview and download it as a single file.

</td>
<td width="50%" valign="top">

### 🔁 Smart feedback
Refine the result with feedback; save projects on your dashboard.

</td>
</tr>
</table>

<img src="docs/readme/divider.svg" width="100%" alt="">

## 🧭 How it works

```mermaid
flowchart LR
  I[Idea in plain English]:::a --> B[Blueprint]:::b --> T[Tech advisor]:::a
  T --> P[Prompt editor]:::b --> G[Code generation · Lyzr]:::a
  G --> V[Live preview + download]:::b
  V -->|feedback| P
  classDef a fill:#6366f122,stroke:#6366f1
  classDef b fill:#06b6d422,stroke:#06b6d4
```

<img src="docs/readme/divider.svg" width="100%" alt="">

## 🚀 Quick start

```bash
git clone https://github.com/syedtaj7/BuildAI
cd BuildAI
npm install
npm run dev
```

<details>
<summary><b>📁 Project structure</b></summary>

<br>

```text
public/
src/                   # pages: idea input, blueprint, tech advisor, prompt editor, preview, dashboard
supabase/              # Supabase project config
generate-files-api.js  # file generation endpoint
index.html
package.json
README.md
tailwind.config.ts
tsconfig.json
vite.config.ts
```

</details>

<details>
<summary><b>🧱 Tech stack</b></summary>

<br>

<p align="center">
<img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/shadcn/ui-18181B?style=for-the-badge&logo=shadcnui&logoColor=white" alt="shadcn/ui">
<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express">
</p>

</details>


<img src="docs/readme/divider.svg" width="100%" alt="">

<div align="center">
<sub>Made by <a href="https://github.com/syedtaj7">@syedtaj7</a> · <a href="#readme-top">Back to top ↑</a></sub>
</div>
