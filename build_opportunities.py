#!/usr/bin/env python3
"""Build the public, self-contained opportunity page for the CHOIN static site."""
from __future__ import annotations

import datetime as dt
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PAGE = ROOT / "opportunities"
TEMPLATE = PAGE / "template.html"
DATA = PAGE / "data.json"
OUTPUT = PAGE / "index.html"
KST = dt.timezone(dt.timedelta(hours=9))


def main() -> None:
    items = json.loads(DATA.read_text(encoding="utf-8"))
    today = dt.datetime.now(KST).date()
    active = []
    for item in items:
        try:
            deadline = dt.date.fromisoformat(item.get("deadline", ""))
        except ValueError:
            continue
        if deadline >= today:
            active.append(item)

    payload = json.dumps(
        {"generatedAt": dt.datetime.now(KST).strftime("%Y-%m-%d %H:%M KST"), "items": active},
        ensure_ascii=False,
        separators=(",", ":"),
    ).replace("</", "<" + chr(92) + "/")
    html = TEMPLATE.read_text(encoding="utf-8")
    html = html.replace("__OPPWATCH_DATA__", payload)
    html = html.replace("--paper:#f4f1e9", "--paper:#f5f0e6")
    html = html.replace("--card:#fffefa", "--card:#fffdf8")
    html = html.replace("--line:#deded4", "--line:#e0d7c8")
    html = html.replace("--forest:#264b3b", "--forest:#7d3328")
    html = html.replace("--leaf:#e7eee6", "--leaf:#efe4d2")
    html = html.replace("--red:#a44332", "--red:#ad3828")
    html = html.replace("--gold:#d5a33a", "--gold:#a9803a")
    html = html.replace(
        "<header class=\"top\"><div class=\"logo\"><span class=\"seal\">초</span><div><strong>초인 스튜디오</strong><small>전통문화 기회지도</small></div></div><a href=\"https://choin-studio.pages.dev/#map\" target=\"_blank\" rel=\"noopener\">초인의 작업 지도 보기 ↗</a></header>",
        "<header class=\"top\"><div class=\"logo\"><a href=\"../\" aria-label=\"초인 메인\"><img src=\"../logo_full.png\" alt=\"초인 CHOIN\"></a><div><strong>전통문화 기회지도</strong><small>초인 프로젝트를 위한 모집 · 공모 · 조달</small></div></div><nav class=\"site-nav\"><a href=\"../#map\">← 전통 지도</a><a href=\"../초인_포트폴리오.html\">초인 포트폴리오 ↗</a></nav></header>",
    )
    html = html.replace(
        "</style></head><body>",
        ".logo img{width:46px;height:40px;object-fit:contain}.site-nav{display:flex;gap:18px;align-items:center}.site-nav a{font-size:13px;color:#7d3328;font-weight:750;border-bottom:1px solid #b98a52;padding-bottom:3px}\n</style></head><body>",
    )
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(html, encoding="utf-8")
    print(f"Built {OUTPUT} with {len(active)} active listings.")


if __name__ == "__main__":
    main()
