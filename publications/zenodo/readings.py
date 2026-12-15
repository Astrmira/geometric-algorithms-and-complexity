"""将选读笔记转成无远程依赖的 HTML，保留每个来源文件的定位。"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
from html import escape as esc, unescape
import posixpath
from urllib.parse import unquote, quote
import re
import subprocess
from archive_source import HERE, put, require, table, sha

FORMAT = "markdown+tex_math_dollars+tex_math_single_backslash-raw_html-raw_tex-native_divs-native_spans-smart"


def convert(notes, cache):
    cache.mkdir(parents=True, exist_ok=True)
    version = subprocess.check_output(["pandoc", "--version"]).splitlines()[0]

    def one(pair):
        key, text = pair
        identity = sha(version + FORMAT.encode() + text.encode())
        target = cache / (identity + ".html")
        if not target.is_file():
            result = subprocess.run(["pandoc", "-f", FORMAT, "--mathml", "-t", "html5", "--wrap=none"],
                                    input=text, capture_output=True, encoding="utf-8", errors="replace")
            require(result.returncode == 0 and result.stdout, f"无法转换笔记 {key} {result.stderr[:160]}")
            put(cache / (identity + ".log"), result.stderr)
            put(target, result.stdout)
        return key, target.read_text("utf-8")

    with ThreadPoolExecutor(4) as pool:
        return dict(pool.map(one, notes.items()))


def resolve_links(body, dst, selected):
    sources = {r["original_path"]: r["id"] for r in table(HERE / "history.tsv")}
    others = {r["original_path"]: r["id"] for r in table(HERE / "crosslinks.tsv")}

    def local(m):
        attr, text = m.groups()
        ref = unescape(text)
        if re.fullmatch(r"https://github\.com/Astrmira/geometric-algorithms-and-complexity/blob/1f165fc[0-9a-f]+/paper/focs26_3d_balls_eps_nets\.tex#L(?:753|950|955)", ref):
            return 'href="https://arxiv.org/abs/2612.15139v1"'
        if ref.startswith(("https://", "http://", "mailto:")):
            require(attr == "href", "页面不应依赖外部加载")
            return m[0]
        if ref.startswith("#"):
            return m[0]
        name = posixpath.normpath(posixpath.join("notes", unquote(ref.split("#")[0].split("?")[0])))
        require(not name.startswith(("../", "/")) and ":" not in name, f"文件定位越界 {name}")
        if name in sources:
            key = sources[name]
            url = key + ".html" if key in selected else "../sources.html#n" + key
        elif (dst / name).is_file():
            url = "../../" + quote(name)
        elif name in others:
            url = "../sources.html#" + others[name]
        else:
            raise ValueError(f"没有历史或本地出处 {name}")
        return f'{attr}="{esc(url)}" title="{esc(ref)}"'

    return re.sub(r'(href|src)="([^"]*)"', local, body)
