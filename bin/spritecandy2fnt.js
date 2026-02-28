#!/usr/bin/env node
import fs from "node:fs";
import { parseSpriteCandyFont, buildFntText } from "../lib/convert.js";

function printHelp() {
    console.log(`
SpriteCandy → PixiJS .fnt Konverter
-----------------------------------
Verwendung:
  spritecandy2fnt <font.bin> <atlas.png> <atlasW> <atlasH> [output.fnt]

Beispiel:
  spritecandy2fnt myfont.fnt myfont.png 512 512 myfont_converted.fnt
`);
}

function main() {
    const args = process.argv.slice(2);

    if (args.length < 4 || args.includes("-h") || args.includes("--help")) {
        printHelp();
        process.exit(0);
    }

    const [inputBin, textureFile, wStr, hStr, outputFnt = "output.fnt"] = args;

    const textureWidth = parseInt(wStr, 10);
    const textureHeight = parseInt(hStr, 10);

    if (!fs.existsSync(inputBin)) {
        console.error("Fehler: Fontdatei nicht gefunden:", inputBin);
        process.exit(1);
    }
    if (!fs.existsSync(textureFile)) {
        console.error("Fehler: PNG-Atlas nicht gefunden:", textureFile);
        process.exit(1);
    }
    if (!textureWidth || !textureHeight) {
        console.error("Fehler: Atlasbreite/Höhe ungültig.");
        process.exit(1);
    }

    const buffer = fs.readFileSync(inputBin);
    const fontData = parseSpriteCandyFont(buffer);
    const fntText = buildFntText(fontData, textureFile, textureWidth, textureHeight);

    fs.writeFileSync(outputFnt, fntText, "utf8");
    console.log("Konvertiert →", outputFnt);
}

main();

