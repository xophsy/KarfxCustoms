"""Make app/fonts/archivo-wordmark.woff2, the KAR FX wordmark font (app/layout.tsx, .font-brand).

usage: python scripts/wordmark-font.py ARCHIVO_VARIABLE_FONT [OUT]

ARCHIVO_VARIABLE_FONT is Archivo's variable font (wght and wdth axes) as TTF or WOFF2: Archivo[wdth,wght].ttf
from Google Fonts (github.com/google/fonts, ofl/archivo). The Dec 21 2026 file was made from the latin WOFF2
that next/font/google served then (c214ffb7f5362987-s.p.woff2). Archivo is under the SIL Open Font License,
which allows this. The wordmark is weight 800 (font-extrabold) at width 125, so the output is a
static instance at those values with only A-Z and space: about 2 KB instead of the 88 KB variable file.
Add letters to TEXT if the wordmark ever needs more.

Needs fontTools. WOFF2 also needs brotli; without the brotli package the script borrows Node's built-in
brotli, so nothing else has to be installed.
"""
import os, subprocess, sys, types

TEXT = "ABCDEFGHIJKLMNOPQRSTUVWXYZ "
AXES = {"wght": 800, "wdth": 125}

def node_brotli():
    js = ("const z=require('zlib');const c=[];process.stdin.on('data',d=>c.push(d));process.stdin.on('end',()=>{"
          "const b=Buffer.concat(c);const o=process.argv[1]==='d'?z.brotliDecompressSync(b):z.brotliCompressSync(b,{params:{"
          "[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_MODE]:+process.argv[2],"
          "[z.constants.BROTLI_PARAM_SIZE_HINT]:b.length}});process.stdout.write(o)})")
    run = lambda op, data, mode=0: subprocess.run(["node", "-e", js, op, str(mode)], input=bytes(data),
                                                  capture_output=True, check=True).stdout
    module = types.ModuleType("brotli")
    module.MODE_GENERIC, module.MODE_TEXT, module.MODE_FONT = 0, 1, 2
    module.decompress = lambda data: run("d", data)
    module.compress = lambda data, mode=0, quality=11, lgwin=22, lgblock=0: run("c", data, mode)
    return module

try:
    import brotli  # noqa: F401
except ImportError:
    sys.modules["brotli"] = node_brotli()

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

def main(source, out):
    font = instantiateVariableFont(TTFont(source), AXES, updateFontNames=False)
    options = subset.Options()
    options.layout_features = ["*"]
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]  # keeps the copyright and OFL records
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(text=TEXT)
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(out)
    print("%s: %d bytes, %d glyphs" % (out, os.path.getsize(out), len(font.getGlyphOrder())))

if __name__ == "__main__":
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, "app", "fonts", "archivo-wordmark.woff2"))
