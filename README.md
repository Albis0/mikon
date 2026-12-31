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
  <img src="assets/icons-kiri.svg" width="100%" alt="mikon-icons/kiri: sharp shapes with one diagonal cut">
  <img src="assets/icons-sumi.svg" width="100%" alt="mikon-icons/sumi: manga ink">
  <img src="assets/icons-kemono.svg" width="100%" alt="mikon-icons/kemono: animal ears and horns">
</p>

## Install

```sh
npm install mikon-icons
```

## Usage

Import from `mikon-icons/kiri`, `mikon-icons/sumi` or `mikon-icons/kemono`. The icon names are the same in all three.

```jsx
import { SaveIcon } from "mikon-icons/kiri";

<SaveIcon />
```

<table>
<tr>
<td>

```jsx
<SettingsIcon size={16} />
<SettingsIcon />
<SettingsIcon size={48} />
```

</td>
<td><img src="assets/usage-size.svg" width="320" alt="The settings icon in three sizes"></td>
</tr>
<tr>
<td>

```jsx
<BellIcon />
<BellIcon filled />
<BellIcon filled accent="#ff4a26" />
```

</td>
<td><img src="assets/usage-color.svg" width="320" alt="The bell icon as outline, filled and with an accent"></td>
</tr>
<tr>
<td>

```jsx
// kiri
<CloseIcon cut="left" accent="#ff4a26" />
<CloseIcon cut="right" accent="#ff4a26" />
```

</td>
<td><img src="assets/usage-cut.svg" width="320" alt="The close icon cut on the left and on the right"></td>
</tr>
<tr>
<td>

```jsx
// kemono
<FolderIcon race="kitsune" accent="#ff6b4a" />
<FolderIcon race="usagi" accent="#ff6b4a" />
<FolderIcon race="shika" accent="#ff6b4a" />
```

</td>
<td><img src="assets/usage-race.svg" width="320" alt="The folder icon with fox ears, rabbit ears and antlers"></td>
</tr>
</table>

## Props

<img src="assets/props.svg" width="100%" alt="size: width and height in pixels, default 24. filled: solid version, default false. color: main color, default currentColor. accent: second color in kiri and kemono, default none. cut: side of the cut in kiri, left or right, default right. race: ears or horns in kemono, default set per icon. title: name for screen readers, default none.">

Other props go to the `svg` element. Races: `neko` `kitsune` `inu` `ookami` `usagi` `nezumi` `kuma` `tanuki` `tora` `uma` `ushi` `hitsuji` `shika` `oni` `akuma` `ryu` `elf` `koumori`

## AI

[llms.txt](llms.txt) lists every icon name and prop in plain text. It also ships in the package, at `node_modules/mikon-icons/llms.txt`.

## Development

```sh
npm run generate   # draws the icons into src/
npm run logos      # draws the images on this page
npm test
```

## License

[MIT](LICENSE)
