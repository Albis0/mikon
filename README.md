<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" width="620" alt="MIKON">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/icons-91-fff?style=flat-square&labelColor=000000&color=ffffff" alt="91 icons">
  <img src="https://img.shields.io/badge/styles-3-fff?style=flat-square&labelColor=000000&color=ffffff" alt="3 styles">
  <img src="https://img.shields.io/badge/React-18%2B-fff?style=flat-square&labelColor=000000&color=ffffff&logo=react&logoColor=white" alt="React 18+">
  <img src="https://img.shields.io/badge/TypeScript-included-fff?style=flat-square&labelColor=000000&color=ffffff&logo=typescript&logoColor=white" alt="TypeScript types included">
  <img src="https://img.shields.io/badge/dependencies-0-fff?style=flat-square&labelColor=000000&color=ffffff" alt="0 dependencies">
</p>

<p align="center">91 React icons in three styles.</p>

<p align="center">
  <img src="assets/icons-kiri.svg" width="100%" alt="mikon/kiri: sharp shapes with one diagonal cut">
  <img src="assets/icons-sumi.svg" width="100%" alt="mikon/sumi: manga ink">
  <img src="assets/icons-kemono.svg" width="100%" alt="mikon/kemono: animal ears and horns">
</p>

## Install

```sh
npm install mikon
```

## Usage

### Pick a style

Each style has its own import path: `mikon/kiri`, `mikon/sumi` or `mikon/kemono`.

```jsx
import { SaveIcon, SearchIcon, MailIcon } from "mikon/kiri";

<SaveIcon />
<SearchIcon />
<MailIcon />
```

<img src="assets/usage-start.svg" width="100%" alt="Save, search and mail icons in the kiri style">

The names are the same in every style. To switch, change the path:

```diff
- import { SaveIcon } from "mikon/kiri";
+ import { SaveIcon } from "mikon/sumi";
```

To use two styles in one file, rename one of them:

```jsx
import { SaveIcon } from "mikon/kiri";
import { SaveIcon as InkSaveIcon } from "mikon/sumi";
```

### Size

`16` and `24` are separate drawings, and sumi also has one for `48`. The closest one is picked from `size`.

```jsx
<SettingsIcon size={16} />
<SettingsIcon />
<SettingsIcon size={48} />
```

<img src="assets/usage-size.svg" width="100%" alt="The settings icon in three sizes">

### Fill and color

Icons take the text color around them. `accent` adds a second color in kiri and kemono.

```jsx
<BellIcon />
<BellIcon filled />
<BellIcon filled accent="#ff4a26" />
<BellIcon filled color="#4da3ff" accent="#ffc83d" />
```

<img src="assets/usage-color.svg" width="100%" alt="The bell icon as outline, filled, with an accent and in two colors">

### Cut

kiri icons can be cut on either side. The default is `"right"`, except for `RedoIcon` and `LightningIcon`.

```jsx
import { CloseIcon } from "mikon/kiri";

<CloseIcon cut="left" accent="#ff4a26" />
<CloseIcon cut="right" accent="#ff4a26" />
```

<img src="assets/usage-cut.svg" width="100%" alt="The close icon cut on the left and on the right">

### Race

Every kemono icon has its own ears. `race` changes them.

```jsx
import { FolderIcon } from "mikon/kemono";

<FolderIcon accent="#ff6b4a" />
<FolderIcon race="kitsune" accent="#ff6b4a" />
<FolderIcon race="usagi" accent="#ff6b4a" />
<FolderIcon race="shika" accent="#ff6b4a" />
```

<img src="assets/usage-race.svg" width="100%" alt="The folder icon with bear ears, fox ears, rabbit ears and antlers">

All 18: `neko` `kitsune` `inu` `ookami` `usagi` `nezumi` `kuma` `tanuki` `tora` `uma` `ushi` `hitsuji` `shika` `oni` `akuma` `ryu` `elf` `koumori`

### Buttons

Icons are hidden from screen readers. If there is no text next to one, name the button or give the icon a `title`.

```jsx
<button aria-label="Save" onClick={save}>
  <SaveIcon />
</button>

<WarningIcon title="Has errors" />
```

## Props

<img src="assets/props.svg" width="100%" alt="size: width and height in pixels, default 24. filled: solid version, default false. color: main color, default currentColor. accent: second color in kiri and kemono, default none. cut: side of the cut in kiri, left or right, default right. race: ears or horns in kemono, default set per icon. title: name for screen readers, default none.">

Anything else, such as `className`, `style` or `ref`, goes to the `svg` element.

## Development

`design/` draws the icons and writes the data files in `src/`.

```sh
npm install
npm run generate   # icons
npm run logos      # logo and the images on this page
npm test
```
