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
        for page in doc:
            for item in page.get_links():
                uri = item.get("uri", "")
                if uri.startswith(REPOSITORY):
                    urls[uri].add(page.number + 1)
                if "nameddest" in item:
                    dest = item["nameddest"]
                    require(dest in names and names[dest]["page"] == item.get("page"),
                            f"书内链接目标有误 {name} {page.number + 1} {dest}")
                    count += 1
                elif item["kind"] == fitz.LINK_GOTO:
                    require(0 <= item["page"] < len(doc), "跳转页超出范围")
                    count += 1
        require(count > 0, "未能读取书内引用。")
        print(f"{name} 共 {len(doc)} 页，已核对 {len(targets)} 个标签和 {count} 处书内链接。")
    return targets, urls


def proof_rows(repo):
    legacy = table(repo / "docs" / "evidence.tsv")
    added = table(HERE / "proofs.tsv")
    require(len(legacy) == 247, "第五版基础目录已变化，请先核对原始清单。")
    anchors = [(r["id"], r["anchor"]) for r in legacy + added]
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
    old = {row[1] for row in original}
    for variant, found in urls.items():
        require(set(found) == old, f"{variant} 仓库链接增减 {sorted(set(found) ^ old)[:3]}")
    rows = [["main_pdf", "expanded_pdf", "url", "archive", "file", "member", "v5_row"]]
    for i, (_, uri, filename, document, nested) in enumerate(original, start=2):
        pages = [",".join(str(x) for x in sorted(urls[v][uri])) for v in VARIANTS]
        rows.append([*pages, uri, filename, document, nested, i])
    print(f"已核对 {len(old)} 条仓库链接和 {len(original)} 项离线来源。")
    return tsv(rows)


def build_tables(repo, folder, archive):
    pairs, urls = {}, {}
    items, added = proof_rows(repo)
    for v in VARIANTS:
        pairs[v], urls[v] = analyze(folder, v)
        known = {key for key in pairs[v] if key.startswith("record:")}
        require(known == {r["record"] for r in added}, f"{v} 正文与证明编目不符")
    for v in VARIANTS:
        require(pairs[v]["thm:2d-undirected-np"][0] == "19.5", "平面预算定理编号有误")
    routes = [("Introduction", "ch:intro")]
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
            "appendix-links.tsv": source_links(archive, urls),
            "proofs.tsv": (HERE / "proofs.tsv").read_bytes()}
