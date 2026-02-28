import fs from "node:fs";

export function parseSpriteCandyFont(buffer) {
    let offset = 0;

    const lineHeight = buffer.readUInt8(offset++);
    offset += 3; // RGB ignorieren

    const glyphs = [];

    while (offset < buffer.length) {
        const id = buffer.readUInt8(offset++);
        const x = buffer.readInt32LE(offset); offset += 4;
        const y = buffer.readInt32LE(offset); offset += 4;
        const width = buffer.readInt32LE(offset); offset += 4;

        glyphs.push({
            id,
            x,
            y,
            width,
            height: lineHeight,
            xoffset: 0,
            yoffset: 0,
            xadvance: width
        });
    }

    return {
        fontName: "SpriteCandyFont",
        lineHeight,
        base: lineHeight,
        glyphs
    };
}

export function buildFntText(data, textureFileName, textureWidth, textureHeight) {
    const { fontName, lineHeight, base, glyphs } = data;

    const lines = [];

    lines.push(
        `info face="${fontName}" size=${lineHeight} bold=0 italic=0 charset="" unicode=0 stretchH=100 smooth=1 aa=1 padding=0,0,0,0 spacing=1,1`
    );
    lines.push(
        `common lineHeight=${lineHeight} base=${base} scaleW=${textureWidth} scaleH=${textureHeight} pages=1 packed=0`
    );
    lines.push(`page id=0 file="${textureFileName}"`);

    lines.push(`chars count=${glyphs.length}`);
    for (const g of glyphs) {
        lines.push(
            `char id=${g.id} x=${g.x} y=${g.y} width=${g.width} height=${g.height} xoffset=${g.xoffset} yoffset=${g.yoffset} xadvance=${g.xadvance} page=0 chnl=15`
        );
    }

    return lines.join("\n") + "\n";
}
