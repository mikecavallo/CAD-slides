"""Burn captions (what the trainer says, plus [click] for the clicker) into a trainer clip.

    python3 tools/clip_captions.py SRC.mp4 WORDS.json OUT.mp4 [--crop x,y,w,h]

WORDS.json: [{"w": "Touch.", "t": 0.0, "e": 0.4}, ...] from a speech model (Whisper with word timestamps). The word
"click" on its own is shown as [click]. Fillers are dropped. Captions sit at the bottom centre, white on a dark band,
sized to the frame; with --crop they stay inside the cropped area (for a pillarboxed vertical clip)."""
import json, subprocess, sys, re
from pathlib import Path

FONTS = Path(__file__).resolve().parent.parent / "assets" / "fonts"
FILLER = {"hmm", "hehe", "oh", "um", "uh", "mm"}


def groups(words):
    out, cur = [], []
    for w in words:
        txt = w["w"].strip()
        bare = re.sub(r"[^a-z]", "", txt.lower())
        if not bare or bare in FILLER:
            continue
        if bare == "click":
            txt = "[click]"
        if cur and (w["t"] - cur[-1]["e"] > 0.7 or len(cur) >= 7 or cur[-1]["w"].endswith((".", "?", "!")) or txt == "[click]" or cur[-1]["w"] == "[click]"):
            out.append(cur); cur = []
        cur.append({**w, "w": txt})
    if cur:
        out.append(cur)
    caps = []
    for g in out:
        t0, t1 = g[0]["t"], max(g[-1]["e"], g[0]["t"] + 1.2)
        caps.append([t0, t1, " ".join(x["w"] for x in g)])
    for i in range(len(caps) - 1):  # never overlap the next caption
        caps[i][1] = min(caps[i][1], caps[i + 1][0] - 0.05)
    return caps


def ts(t):
    h, r = divmod(max(0, t), 3600); m, s = divmod(r, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def main():
    src, words, out = sys.argv[1:4]
    crop = None
    if "--crop" in sys.argv:
        crop = [int(v) for v in sys.argv[sys.argv.index("--crop") + 1].split(",")]
    W, H = (int(v) for v in subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", src],
                                            capture_output=True, text=True, check=True).stdout.strip().split(","))
    cw, ch = (crop[2], crop[3]) if crop else (W, H)
    portrait = ch > cw
    size = round(ch * (0.042 if portrait else 0.062))
    ml = (crop[0] if crop else 0) + round(cw * 0.04)
    mr = (W - (crop[0] + crop[2]) if crop else 0) + round(cw * 0.04)
    mv = round(ch * 0.05)
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Montserrat,{size},&H00FFFFFF,&H00FFFFFF,&H64141A12,&H64141A12,1,0,0,0,100,100,0,0,3,{round(size * 0.35)},0,2,{ml},{mr},{mv},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    caps = groups(json.loads(Path(words).read_text()))
    ass = Path(out).with_suffix(".ass")
    ass.write_text(head + "".join(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{t}\n" for a, b, t in caps))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", f"ass={ass}:fontsdir={FONTS}", "-c:v", "libx264", "-crf", "17", "-preset", "medium",
                    "-pix_fmt", "yuv420p", "-c:a", "copy", out], check=True)
    print(f"{out}: {len(caps)} captions")


if __name__ == "__main__":
    main()
