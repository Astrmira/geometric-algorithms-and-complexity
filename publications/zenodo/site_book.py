"""学术阅读入口与逐条可核查的出处，所有页码由本次成书取回。"""
from __future__ import annotations

from collections import defaultdict
from html import escape as e
from pathlib import Path
import re

import catalog
from archive_source import (HERE, TITLE, REL, PDF, TEX, BASE, OLD, VERSION, PARENT, SERIES,
                            table, read, put, write_json, require)
from readings import convert, resolve_links

STYLE = """
:root{color-scheme:light;--ink:#172e40;--paper:#fffef9;--jade:#006455;--rule:#ccd9d8}
*{box-sizing:border-box}body{color:var(--ink);background:var(--paper);margin:0;font:17px/1.7 Cambria,Georgia,"Noto Serif SC",serif}
main,nav,footer{margin:auto;max-width:64rem;padding:1rem 4%}nav,footer,.tag,small{font:normal .88rem/1.65 system-ui,sans-serif}
nav{border-bottom:1px solid var(--rule);display:flex;flex-wrap:wrap;gap:.5rem 1.5rem}nav b{margin-right:auto}
a{color:var(--jade);text-underline-offset:.18em;text-decoration-thickness:1px}
h1,h2,h3{line-height:1.2;text-wrap:balance}h1{font-size:clamp(1.9rem,4.2vw,3.15rem);font-weight:500;letter-spacing:-.025em}
h2{font-size:1.5rem;font-weight:550;margin-top:2.3rem;border-top:1px solid var(--rule);padding-top:1.25rem}
h3{margin-bottom:.45rem;font-size:1.16rem}p{margin:.6rem 0 1rem}.tag,small{color:#396356}.tag{letter-spacing:.075em}
aside,blockquote{margin:1rem 0;padding:.85rem 1.2rem;border-left:3px solid #178471;background:#eaf4ef}
pre,math[display=block]{overflow:auto;max-width:100%}pre{background:#eef4f3;padding:1rem}code{font-size:.88em}
main{overflow-wrap:anywhere}article{max-width:51rem;margin:auto}article h1{font-size:2rem}
table{border-collapse:collapse;text-align:left;width:100%;margin:1.3rem 0}td,th{border-bottom:1px solid var(--rule);padding:.6rem .8rem .6rem 0;vertical-align:top}
th{font-size:.9em;background:#f4f6f2}td:first-child{min-width:4.2rem}details{padding:.5rem 0}summary{cursor:pointer;color:#14574a}
section{margin-bottom:2.8rem}ol li,ul li{padding:.28rem 0}footer{margin-top:3rem;border-top:1px solid var(--rule)}:target{background:#fff3d7}
"""
CH_ZH = ["同一关联表的三种实现", "等半径与曲率", "浅切与联合界", "三次曲线与局部椭圆", "同一族的三种选取问题",
         "加权矩形刺穿", "十一点与有限证书", "能省下多少个点", "首项与临界曲线", "前缀、序列与固定分布",
         "精度、熵与分离", "跨门槛所需样本数", "空四面体与内接多胞体", "无单纯形刻面的多胞体",
         "两种几何下的严格导航", "多个源共享难例", "三维覆盖的深度与抽样", "有无预算时的精确性",
         "图判定与近似", "奇偶约束与割", "证书和独立计算", "形式声明与证明对照", "结果及出处索引"]
IDS = [str(i) for i in range(1, 20)] + list("ABCD")


def link(url, text):
    return f'<a href="{e(str(url))}">{e(str(text))}</a>'


def grid(cols, rows):
    return ("<table><thead><tr>" + "".join(f"<th>{e(c)}</th>" for c in cols) +
            "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) +
            "</tr>" for r in rows) + "</tbody></table>")


def page(dst, path, title, content, lang="zh"):
    up = "../" * path.count("/")
    nav = [(up + "index.html", "导读 · Guide"), (up + PDF, "PDF"), (up + "read/proofs.html", "结果 · Evidence"),
           (up + "read/sources.html", "出处 · Sources"), (up + "read/verify.html", "复核 · Reproduce")]
    doc = f"""<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)} · Geometric Algorithms and Complexity</title><link href="{up}read/book.css" rel="stylesheet"></head>
<body><nav><b>GEOMETRIC ALGORITHMS AND COMPLEXITY</b>{''.join(link(*pair) for pair in nav)}</nav>
<main>{content}</main>
<footer>Xu Cao · Wenxuan Xiao · Wenrui Zhao　 /　{VERSION}　 /　{link(up+'CITATION.cff','Citation')}　 /　{link(up+'LICENSE.md','Rights')}</footer></body></html>
"""
    put(dst / path, doc)


def generate(dst, aux, toc, raw, by_ch, cache):
    # 归档内的声明和程序必须与该版源码一致，不能混入后续证明。
    evidence = table(HERE / "evidence.tsv")
    exercises = table(HERE / "programs.tsv")
    history = table(HERE / "history.tsv")
    paths = catalog.programs(dst)
    require([r["id"] for r in exercises] == list(paths), "程序解说与顺序不符")
    chapter = re.findall(r"\\chapter\{([^}]+)\}\\label\{ch:([^}]+)\}", read(dst / TEX))
    require(len(chapter) == 23, "需有 19 章和四个附录")
    labels = {key: (n, int(p)) for key, n, p in re.findall(r"\\newlabel\{([^}]+)\}\{\{([^{}]*)\}\{(\d+)\}", aux)}
    slots = {v.split(" ", 1)[0]: pg for i, v, pg in toc if i == 2}
    numbers = {k: key for k, (_, key) in zip(IDS, chapter)}
    rev = {key: k for k, key in numbers.items()}
    physical = {slots[n] - labels["ch:" + key][1] for n, key in numbers.items()}
    require(len(physical) == 1, "PDF 页与印刷页的偏移量不一致")
    delta = physical.pop()
    groups = defaultdict(list)
    guide, excerpts = [], []
    aliases = defaultdict(list)
    locators = []
    for rec in evidence:
        groups[rec["chapter"]].append(rec)
    translated = {key: v for (_, key), v in zip(chapter, CH_ZH)}
    for k, (en, key) in zip(IDS, chapter):
        pg = slots[k]
        notes = by_ch.get(key, [])
        for name in notes:
            aliases[name].append(k)
        records = "　".join(link("read/proofs.html#" + r["id"], r["id"]) for r in groups[k])
        if k == "B":
            records = link("read/verify.html", "Replay")
        if k == "C":
            records = link("lean/analysis/checks/Transversals.md", "Lean")
        if k == "D":
            records = link("read/sources.html", "Index")
        a = link(PDF + f"#page={pg}", k + "　" + translated[key])
        guide.append((a + "<br><small>" + e(en) + "</small>", str(pg), records))
        locators.append({"chapter": k, "title": en, "pdf_page": pg,
                         "printed_page": pg - delta, "label": "ch:" + key, "notes": notes})
    put(dst / "read/book.css", STYLE.strip() + "\n")
    write_json(dst / "read/chapters.json", locators)
    h = f"""<p class="tag">RESEARCH　 /　14 DECEMBER 2026</p>
<h1>Geometric Transversals across Scales</h1>
<p><i>Strong ε-Nets, Polytope Facets, and Navigable Graphs</i></p>
<p>Xu Cao · Wenxuan Xiao · Wenrui Zhao</p>
<p>How many sample points must meet every sufficiently large range? Chapters 1–12 vary the shape, threshold and available sample. Chapters 13–14 turn to facets. Chapters 15–19 study the analogous selection problem for edges in a navigable graph.</p>
<p>{link(PDF, 'Read the monograph')}　·　{link('read/proofs.html','Find a statement')}　·　{link('read/verify.html','Reproduce a calculation')}　·　{link('README.en.md','English guide')}</p>
<aside>从结论出发，先读适用条件，再看证明。32 个索引项包括上下界、指定样本和条件推论。例如 {link('read/proofs.html#X43','X43')} 只固定两个样本，{link('read/proofs.html#R19C','R19C')} 的一般装配前提仍待证明。{link(PDF+'#page='+str(slots['What']),'结语列出还未解决的问题')}。</aside>
<h2>章节索引 · Chapters</h2><p>页码按 PDF 文件从第 1 页起算。读者可按编号打开对应的声明、来源与复核程序。</p>"""
    h += grid(["章节 · Chapter", "PDF", "证据 · Evidence"], guide)
    h += f"""<h2>引用与原始记录 · Provenance</h2>
<p>Use the version DOI shown on the deposit page for this edition, the chapter and the theorem or statement ID.
The {link('https://doi.org/'+PARENT, 'earlier research archive')} identifies the source notes. It predates this monograph.</p>
<p>{link(TEX,'TeX')}　·　{link('read/chapters.json','Chapter map')}　·　{link('PROVENANCE.json','Source policy')}　·　{link('SHA256SUMS','SHA-256')}</p>"""
    page(dst, "index.html", "Reading guide", h)
    def nr(k, deep=False):
        return link(("notes/" if not deep else "") + k + ".html" if k in raw else
                    ("../" if deep else "") + "sources.html#n" + k, k)
    h = """<h1>结果与证明范围</h1><p>Statements and evidence · R = 1/ε or N/r. A strong net selects sample points, a weak net may use other points, and a dual net selects input ranges. H(N,r) maximizes the minimum net size over all admissible samples.</p>
<aside>Core 指列出的核心陈述有对应声明。Partial 只核对了部分方向、弱化版本或特定实例。Written proof 需读正文。The named declarations can prove less than the surrounding chapter. The number of checks is independent of the number of problems answered.</aside>"""
    h += "<p>" + "　".join(link("#" + row["id"], row["id"]) for row in evidence) + "</p>"
    for row in evidence:
        ident, k = row["id"], row["chapter"]
        tex, lean = catalog.locate(dst, row)
        ref, pg = labels[row["anchor"]]
        nav = link("../" + PDF + f"#page={pg+delta}", "PDF p. " + str(pg+delta)) + "　" + link("../"+tex[0],f"{row['anchor']} · L{tex[1]}")
        sources = " · ".join(nr(n) for n in catalog.csv_ids(row["notes"]))
        examples = " · ".join(link("verify.html#" + n, n) for n in catalog.csv_ids(row["cases"]))
        decl = "<br>".join(link("../"+src, f"{name} · L{line}") for src,line,name in lean)
        category = " · ".join(catalog.KINDS[row["kind"]])
        coverage = " · ".join(catalog.COVERAGE[row["lean"]])
        h += f"""<section id="{ident}"><h2>{ident}　{translated[numbers[k]]}</h2><div class="tag">{category}　 /　{coverage}</div>
<p>{e(row['claim_zh'])}</p><p lang="en">{e(row['claim_en'])}</p>
<aside>{e(row['scope_zh'])}<br>{e(row['scope_en'])}</aside>
<p>{nav}<br>Notes　{sources}{'<br>Programs　'+examples if examples else ''}{'<br>Lean　'+decl if decl else ''}</p></section>"""
        excerpts.append({**row, "pdf_page":pg+delta, "label_number":ref, "tex":tex, "lean_sources":lean})
    page(dst, "read/proofs.html", "Statements", h)
    write_json(dst / "read/evidence.json", excerpts)
    h = f"""<h1>复核程序与形式声明</h1>
<p>在解包后的根目录运行。Python 3.11+。其中 E14 与 E30 需要 C++20，Windows 用户可以在开发者命令行运行。公理核查另需 Lean 4.36.0、Lake 以及锁定的依赖。</p>
<p>Run from the unpacked root. Python 3.11 or newer is sufficient for the Python checks. For E14 and E30, provide a C++20 compiler through PATH or CXX. Logs go outside the unpacked directory.</p>
<pre>python -X utf8 -B reproduce.py --hashes
python -X utf8 -B reproduce.py --list
python -X utf8 -B reproduce.py --run N43 E11
python -X utf8 -B reproduce.py --run all --jobs 2 --logs ../gac-logs</pre>
<p>{link('../reproduce.py','Runner')} · {link('../'+REL+'checks/replay.tsv','31 original entries')} · {link('../lean/README.md','Lean commands')} · {link('../lean/analysis/checks/Transversals.md','Chapter concordance')}</p>
<aside>E14 的最终行应为 <code>11 10069 16025965 5414021 657736 0</code>。E19 是第 17 章修订前的构造。N43 为本版补充。The last zero in E14 must be used with the reduction of Chapter 7. E19 checks the earlier 82m+380 construction, while Chapter 17 uses 82m+1. N43 is supplementary.</aside>"""
    rows = []
    for r in exercises:
        k = r["id"]
        cells = (f'<span id="{k}">{k}</span>', e(r["zh"]) + "<br><small>"+e(r["en"])+"</small>",
                 link("../"+paths[k],Path(paths[k]).name))
        rows.append(cells)
    h += grid(["ID","计算对象 · Scope","源文件 · Code"],rows)
    h += """<h2>Lean 4.36.0</h2><p>The first command runs 19, 222 and 2171 axiom queries. The additional lists have 123 and 2 entries. These counts overlap. Check the exact hypotheses and the direction of every implication separately.</p>
<pre>&amp; ./lean/check.ps1
cd lean/analysis
lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean
cd ../critical
lake build
lake env lean HuaKongLean.lean</pre>"""
    page(dst,"read/verify.html","Verification",h)
    h = f"""<h1>原始笔记与选读</h1>
<p>附录 D 在 19 章、附录 A 和补充说明中共 160 次指向 147 篇笔记。104 篇有离线阅读版。余下条目提供首版 ZIP 内的原路径。正文与早期材料有差异时，请按所引用的版本核对。</p>
<p>The 442 numbers below identify earlier research notes. The 104 local readings contain intermediate estimates and superseded approaches. They are historical sources. The 32 entries in the evidence guide record the present claims, with their separate bounds and conditions.</p>
<p>{link('https://doi.org/'+PARENT,'Source archive · 2026-12-13')}　·　{link('history.tsv','442 original file hashes')}　·　{link('crosslinks.tsv','Related files in the same deposit')}</p>
<aside>选读 53 采用修订文本。其余选读使用首版对应的源文。若公式保留了 TeX 写法，请按源文核对。Note 53 uses the revised text. Each other reading derives from the original snapshot. Page and line numbers from historical sources apply to those sources only.</aside>"""
    bodies = convert(raw, cache)
    indices = [[],[],[]]
    for row in history:
        key = row["id"]
        refs = aliases.get(key, [])
        labels = " · ".join(link("../"+PDF+"#page="+str(slots[n]), n) for n in refs)
        entry = f'<span id="n{key}">{key}</span>'
        path = row["original_path"]
        if key in raw:
            base = "修订文本 · " + BASE[:7] if key == "53" else "历史文本 · " + OLD[:7]
            summary = f'<p class="tag">NOTE {key}　 /　{base}　 /　{link("../sources.html#n"+key,"来源")}</p>'
            summary += "<p>总稿对应章节　" + " · ".join(link("../../"+PDF+"#page="+str(slots[n]), n+"　"+translated[numbers[n]]) for n in refs) + "</p>"
            info = {"43":"这里求两个给定点集的精确值。它们只为同规模最坏情形提供下界。见 X43。",
                    "42":"这里的三维间隙上界后来得到改进。见 R17U。",
                    "47":"构造的基础圆盘数量在总稿中已改进。见 R17L。",
                    "74":"本页保留记录当时所用的参数范围与估计。第 5 章的量词是先固定区间。"}
            summary += '<aside>' + info.get(key,"请按原记录时间理解旧界、猜想和待证条件。") + "　" + link("../proofs.html","现行结果与限制") + "</aside>"
            body = resolve_links(bodies[key], dst, raw)
            page(dst, "read/notes/"+key+".html","Note "+key,summary+"<article>"+body+"</article>")
            title = re.sub(r"^#+\s*","",raw[key].splitlines()[0])
            indices[0].append((entry, link("notes/"+key+".html",title) + "<br><small>"+e(path)+"</small>",labels))
        else:
            indices[1 if refs else 2].append((entry,"<code>"+e(path)+"</code>",labels))
    require([len(s) for s in indices] == [104,43,295], "笔记引用分组有变")
    for title, entries in zip(("离线选读 · Readings","其他直接出处 · Further chapter sources","首版其余编号 · Historical inventory"),indices):
        h += f"<h2>{title}</h2>" + grid(["ID","首版路径 · Original path","章节"],entries)
    extra = table(HERE / "crosslinks.tsv")
    h += "<h2>首版关联文件 · Other historical sources</h2>"
    h += grid(["ID","首版路径 · Original path"],[(f'<span id="{r["id"]}">{r["id"]}</span>',e(r["original_path"])) for r in extra if not (dst/r["original_path"]).is_file()])
    page(dst,"read/sources.html","Sources",h)
    for name in ["history.tsv","crosslinks.tsv"]:
        put(dst / "read" / name,read(HERE / name))
