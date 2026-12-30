"""从两次实际编译的标签和 PDF 目标制表，区别印刷页与从封面起的文件页。"""
import csv
import io
import re
from collections import defaultdict
from pathlib import Path
from zipfile import ZipFile

import fitz

from prepare import HERE, NAME

VARIANTS = {"main": NAME, "expanded": NAME + "-expanded"}
LABEL = re.compile(r"\\newlabel\{([^}]+)\}\{\{(.*?)\}\{([0-9]+|[ivxlcdm]+)\}\{.*\}\{([^{}]+)\}\{.*")
REPOSITORY = "https://github.com/Astrmira/geometric-algorithms-and-complexity/"
COLUMNS = ["id", "label"] + [key + suffix for key in VARIANTS
                           for suffix in ("_n", "_print", "_pdf", "_destination")]


def require(condition, why):
    if not condition:
        raise ValueError(why)


def table(data):
    if isinstance(data, Path):
        data = data.read_bytes()
    return list(csv.DictReader(io.StringIO(data.decode("utf-8-sig")), delimiter="\t"))


def tsv(rows):
    out = io.StringIO()
    csv.writer(out, delimiter="\t", lineterminator="\n").writerows(rows)
    return out.getvalue().encode("utf-8")


def labels(folder, name):
    hits = {}
    for line in (folder / (name + ".aux")).read_text("utf-8").splitlines():
        if not line.startswith(r"\newlabel{"):
            continue
        match = LABEL.fullmatch(line)
        require(match, f"未能解析标签 {line[:120]}")
        key, number, printed, dest = match.groups()
        require(key not in hits, f"{name} 重复标签 {key}")
        if dest.startswith("section*.") or key.startswith(("scene:", "record:", "method:")):
            number = "-"
        hits[key] = number, printed, dest
    log = (folder / (name + ".log")).read_text("utf-8")
    problem = re.search(
        r"(?im)^.*(?:undefined|multiply defined|Missing character|Rerun to get cross-references right|"
        r"Label\(s\) may have changed|^! LaTeX Error:|Citation.+undefined).*$", log)
    require(not problem, f"{name} 存在待核查的引用或符号 {problem.group(0) if problem else ''}")
    return hits


def theorem_entries(doc, names, hits):
    """把目录中的定理与正文交叉引用配对，保留无编号定理和旧称 A、B。"""
    first_page = names[hits["ch:intro"][2]]["page"]
    by_number = defaultdict(list)
    for key, (number, printed, dest) in hits.items():
        if printed.isdigit():
            require(names[dest]["page"] == first_page + int(printed) - 1,
                    f"印刷页与实际引用指向不同页 {key} {printed} {dest}")
        if dest == "theorem." + number:
            by_number[number].append(key)
    outline = {}
    targets = set()
    for _, text, page, info in doc.get_toc(simple=False):
        dest = info.get("nameddest", "")
        if not dest.startswith("GTentry."):
            continue
        require(dest not in targets and dest in names and names[dest]["page"] + 1 == page,
                f"定理书签目标有误 {text}")
        targets.add(dest)
        match = re.fullmatch(r"Theorem(?: ([AB]|(?:[0-9]+|[A-Z])\.[0-9]+))? – (.+)", text)
        require(match, f"未能识别定理题名 {text}")
        number, title = match.groups()
        require(title not in outline, f"两条定理题名相同，无法跨卷对应 {title}")
        keys = sorted(by_number[number])
        if number and "." in number:
            require(keys and names["theorem." + number]["page"] + 1 == page,
                    f"目录与正文定理位置不一致 {text}")
        outline[title] = (",".join(keys) or "-", number or "-", page - first_page, page, dest)
    require(targets and targets == {k for k in names if k.startswith("GTentry.")},
            "存在未编入目录的定理目标")
    return outline


def theorem_table(outlines):
    """按详证版顺序配对。增补定理的主版字段留空，用短横线表示无编号。"""
    main, expanded = outlines["main"], outlines["expanded"]
    require(set(main) <= set(expanded), "主版定理在详证版中缺少对应题名")
    rows = [["title", "labels", *COLUMNS[2:]]]
    for title, entry in expanded.items():
        if title in main:
            require(main[title][0] == entry[0], f"同名定理的交叉引用标识不一致 {title}")
            shorter = main[title][1:]
        else:
            shorter = [""] * 4
        rows.append([title, entry[0], *shorter, *entry[1:]])
    print(f"已核对主版 {len(main)} 条与详证版 {len(expanded)} 条定理书签。")
    return tsv(rows)


def analyze(folder, variant):
    name = VARIANTS[variant]
    hits = labels(folder, name)
    targets, urls = {}, defaultdict(set)
    count = 0
    with fitz.open(folder / (name + ".pdf")) as doc:
        require("v5.5" in doc.metadata["title"], f"卷号有误 {name}")
        require(not doc.embfile_names(), "请使用尚未合入附件的编译输出。")
        names = doc.resolve_names()
        for key, (number, printed, dest) in hits.items():
            require(dest in names, f"{name} 未找到引用目标 {key} {dest}")
            page = names[dest]["page"] + 1
            require(1 <= page <= len(doc), f"引用页号无效 {key}")
            if key.startswith(("thm:", "lem:", "prop:", "cor:")):
                require(dest == "theorem." + number, f"{key} 定理号与 PDF 不符 {dest} {number}")
            if key.startswith(("sec:", "app:", "cert:")):
                require(dest.startswith(("section", "subsection", "chapter", "paragraph")),
                        f"{key} 意外借用了其他对象的编号 {dest}")
            targets[key] = (number, printed, str(page), dest)
        outline = theorem_entries(doc, names, hits)
        linked = set()
        for page in doc:
            for item in page.get_links():
                uri = item.get("uri", "")
                if uri.startswith(REPOSITORY):
                    urls[uri].add(page.number + 1)
                if "nameddest" in item:
                    dest = item["nameddest"]
                    linked.add(dest)
                    require(dest in names and names[dest]["page"] == item.get("page"),
                            f"书内链接目标有误 {name} {page.number + 1} {dest}")
                    count += 1
                elif item["kind"] == fitz.LINK_GOTO:
                    require(0 <= item["page"] < len(doc), "跳转页超出范围")
                    count += 1
        for key, (_, _, dest) in hits.items():
            if key.startswith(("fig:", "route:fig:")):
                require(dest in linked, f"图目与正文缺少跳转 {key}")
        require(count > 0, "未能读取书内引用。")
        print(f"{name} 共 {len(doc)} 页，已核对 {len(targets)} 个标签和 {count} 处书内链接。")
    return targets, urls, outline


def proof_rows(repo):
    legacy = table(repo / "docs" / "evidence.tsv")
    revised = table(HERE / "illustrated.tsv")
    added = table(HERE / "proofs.tsv")
    require(len(legacy) == 247, "第五版基础目录已变化，请先核对原始清单。")
    require({r["id"] for r in revised} == {"R06RD", "R06RM", "R06Y"}, "精订版补入的曲面条目应有三条")
    existing = {r["id"]: r for r in legacy}
    require(existing["R06Y"]["anchor"] == next(r["anchor"] for r in revised if r["id"] == "R06Y"),
            "原有曲面逆命题的定位应保持不变")
    existing.update({r["id"]: r for r in revised})
    require(len(existing) == 249, "精订版的结果数量有变动")
    anchors = [(r["id"], r["anchor"]) for r in [*existing.values(), *added]]
    require(len(anchors) == len(set(k for k, _ in anchors)), "断言编号冲突")
    return anchors, added


def locations(items, pairs):
    rows = [COLUMNS]
    for key, label in items:
        row = [key, label]
        for v in VARIANTS:
            require(label in pairs[v], f"{v} 缺少 {key} 的定位 {label}")
            row.extend(pairs[v][label])
        rows.append(row)
    return tsv(rows)


def source_links(archive, urls):
    with ZipFile(io.BytesIO(archive)) as z:
        original = list(csv.reader(io.StringIO(z.read("docs/appendix-links.tsv").decode("utf-8-sig")),
                                   delimiter="\t"))[1:]
        # 旧表没有列出这四条链接，但 D 卷已收录四份笔记。
        additional = []
        for i in range(1540, 1544):
            matches = [name for name in z.namelist() if name.startswith(f"notes/{i}_")
                       and name.endswith(".md")]
            require(len(matches) == 1, f"旧卷中笔记 {i} 名称不唯一")
            path = matches[0]
            links = [link for link in urls["main"] if link.endswith("/" + path)]
            require(len(links) == 1, f"精订本笔记 {i} 没有唯一入口")
            additional.append(["", links[0], "D-Research.zip", path, ""])
    old = {row[1] for row in original + additional}
    for variant, found in urls.items():
        require(set(found) == old, f"{variant} 仓库链接增减 {sorted(set(found) ^ old)[:3]}")
    rows = [["main_pdf", "expanded_pdf", "url", "archive", "file", "member", "v5_row"]]
    for i, (_, uri, filename, document, nested) in enumerate(original + additional, start=2):
        pages = [",".join(str(x) for x in sorted(urls[v][uri])) for v in VARIANTS]
        rows.append([*pages, uri, filename, document, nested, i if i <= len(original) + 1 else "-"])
    print(f"已核对 {len(old)} 条仓库链接和 {len(rows)-1} 项离线来源。")
    return tsv(rows)


def build_tables(repo, folder, archive):
    pairs, urls, outlines = {}, {}, {}
    items, added = proof_rows(repo)
    for v in VARIANTS:
        pairs[v], urls[v], outlines[v] = analyze(folder, v)
        known = {key for key in pairs[v] if key.startswith("record:")}
        require(known == {r["record"] for r in added}, f"{v} 正文与证明编目不符")
    for v in VARIANTS:
        require(pairs[v]["thm:2d-undirected-np"][0] == "19.5", "平面预算定理编号有误")
    routes = [("Introduction", "ch:intro"), ("Illustrations", "sec:illustrations"),
              ("Reading the cover", "sec:reading-cover")]
    entries = re.findall(r"(?m)^\\seeplate\{([^{}]+)\}\{(.+)\}$",
                         (folder / "illustrations.tex").read_text("utf8"))
    figures = {"fig:" + slug for slug, question in entries}
    require(len(entries) == len(figures) == 40, "图目条目有遗漏或重复")
    for v in VARIANTS:
        for name in figures | {"ch:intro", "sec:reading-cover"}:
            require(name in pairs[v] and "route:" + name in pairs[v],
                    f"{v} 图目或正文的交叉引用缺漏 {name}")
    routes.extend((question, "fig:" + slug) for slug, question in entries)
    for i in [f"{n:02}" for n in range(1, 20)] + ["A"]:
        routes.extend([(f"Example {i}", "scene:" + i), (f"Methods {i}", "method:" + i)])
    routes.extend([("Handbook", "ch:resolutions"), ("Inverse results", "sec:inverse-guide"),
                   ("Open questions", "ch:questions"), ("Examples", "ch:keys"),
                   ("Certificates", "ch:check"), ("49 triples", "cert:roster49"),
                   ("16 sites", "cert:sixteen"), ("Lean", "ch:lean"), ("Sources", "ch:index")])
    routes.extend([(f"Handbook Problem {i}", f"problem:{i}") for i in range(2, 10)])
    routes.extend([("Wiernik and Sharir", "problem:cubics"), ("Dobbins and Lee", "problem:facets")])
    routes.extend([(r["title"], r["record"]) for r in added])
    print(f"已定位 {len(items)-len(added)} 项既有断言、{len(added)} 组增补和 {len(routes)} 个阅读入口。")
    return {"pages.tsv": locations(items, pairs), "reading.tsv": locations(routes, pairs),
            "theorems.tsv": theorem_table(outlines),
            "appendix-links.tsv": source_links(archive, urls),
            "proofs.tsv": (HERE / "proofs.tsv").read_bytes(),
            "illustrated.tsv": (HERE / "illustrated.tsv").read_bytes()}
