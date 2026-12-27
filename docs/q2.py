"""手册第二问的材料索引、变动定位与按需复算。默认只读，不运行实验。"""
from __future__ import annotations

import argparse
import ast
from collections import Counter
from functools import lru_cache
import csv
from dataclasses import asdict, dataclass
from hashlib import sha256
from io import StringIO
from pathlib import Path
import re
import subprocess
import sys
from tempfile import NamedTemporaryFile

from catalog import DOC, PAPER, ROOT, csv_ids, programs, read, require, table

GUIDE = DOC / "handbook/weak-nets"
EX = ROOT / "experiments"
HB = EX / "handbook_20261223"
EARLY = EX / "guides/weak-nets-early.txt"
MAP = EX / "guides/weak-nets.tsv"
INDEX = GUIDE / "materials.tsv"
NOTE = re.compile(r"\]\((?:\.\./)*(?:notes/)?((\d+[a-z]*)_[\w.-]+\.md)(?:#([^)]+))?\)")


@lru_cache(maxsize=None)
def note_text(path):
    return read(path)


def digest(text):
    return sha256(text.encode("utf-8")).hexdigest()


def relative(path):
    return path.relative_to(ROOT).as_posix()


def join(values):
    return ",".join(dict.fromkeys(values)) or "-"


def ranges(value):
    for part in csv_ids(value):
        if "-" in part:
            a, b = map(int, part.split("-"))
            require(0 < a <= b, f"笔记范围有误 {part}")
            yield from map(str, range(a, b + 1))
        else:
            yield part


@dataclass(frozen=True)
class Entry:
    id: str
    kind: str
    path: str
    title: str
    refs: str
    inputs: str
    sha256: str
    log: str = "-"
    stdout_sha256: str = "-"


def item(key, kind, path, title, refs=(), inputs=(), *, content=None, log="-", output="-"):
    path = relative(path)
    content = read(ROOT / path) if content is None else content
    return Entry(key, kind, path, " ".join(title.split()), join(refs), join(inputs),
                 digest(content), log, output)


def notes():
    # 用专题登记确定归属。按编号区间推测会混进另一个问题。
    paths = {}
    for name in ("weak-nets", "depth"):
        index = ROOT / f"notes/index/{name}.md"
        yield item("index/" + name, "目录", index, read(index).splitlines()[0].lstrip("# "))
        for filename, code, _ in NOTE.findall(read(index)):
            require(code not in paths, f"重复登记笔记 {code}")
            paths[code] = ROOT / "notes" / filename
    # 未分配专题的新笔记应当可见，已登记到其他专题的正常增量不影响本表。
    other = set()
    for p in (ROOT / "notes/index").glob("*.md"):
        if p.stem not in {"weak-nets", "depth", "history", "background"}:
            other.update(f for f, _, _ in NOTE.findall(read(p)))
    unlisted = {p.name for p in (ROOT / "notes").glob("[0-9]*_*.md")} - other - {p.name for p in paths.values()}
    require(not unlisted, f"有编号笔记尚未归类，请核对专题索引 {sorted(unlisted)[:4]}")
    texts = {code: note_text(path) for code, path in paths.items()}
    for code, path in paths.items():
        text = texts[code]
        refs = []
        for filename, dest, anchor in NOTE.findall(text):
            if dest not in paths:
                require((ROOT / "notes" / filename).is_file(), f"笔记 {code} 的外部笔记缺失 {filename}")
                continue
            require(paths[dest].name == filename, f"笔记 {code} 链接的 {dest} 文件名不一致")
            if anchor:
                require(f'id="{anchor}"' in texts[dest] or f'name="{anchor}"' in texts[dest],
                        f"笔记 {code} 链接的 {dest} 缺少锚点 {anchor}")
            refs.append(dest)
        title = re.sub(r"^#+\s*\d+[a-z]*\s*", "", text.splitlines()[0])
        yield item(code, "笔记", path, title, refs, content=text)


def chapters():
    for path in sorted((PAPER / "chapters").glob("06-*.tex")):
        text = read(path)
        refs = re.findall(r"\\(?:input|derivation)\{(?:chapters/)?(06-[\w-]+)\}", text)
        title = re.search(r"\\(?:section|lead|heading|subsection)\{([^{}\n]+)\}", text)
        kind = {"06-rectangles": "共用入口", "06-pair-alternative": "旧推导",
                "06-entropy-certificate": "附录"}.get(path.stem, "正文")
        yield item(path.stem, kind, path, title[1] if title else text.splitlines()[0], refs, content=text)


def claims():
    pages = {r["id"]: r for r in table(DOC / "pages.tsv")}
    labels = {}
    for source in (PAPER / "chapters").glob("06-*.tex"):
        for label in re.findall(r"\\label\{([^{}]+)\}", read(source)):
            labels[label] = source.stem
    for row in table(DOC / "evidence.tsv"):
        key = row["id"]
        if row["chapter"] != "6" or key == "R06":
            continue
        page = pages[key]
        label = row["anchor"]
        require(label in labels and page["label"] == label, f"正文与页码表的标签不同 {key}")
        title = f'{page["main_n"]}　{row["claim_zh"]} {row["scope_zh"]}'
        title += f'　主版 {page["main_pdf"]} 页，详版 {page["expanded_pdf"]} 页'
        refs = [labels[label], *csv_ids(row["notes"]), *csv_ids(row["cases"])]
        # 逐项存摘要，其他章更新不会把第二问的断言一起标成已变。
        yield item(key, "断言", DOC / "evidence.tsv", title, refs,
                   content="\t".join([*row.values(), *page.values()]))


def sources():
    with (HB / "manifest.tsv").open(encoding="utf-8-sig", newline="") as fh:
        for row in csv.DictReader(fh, delimiter="\t"):
            if not row["original"].lower().startswith("q2-"):
                continue
            path = HB / row["document"]
            require(sha256(path.read_bytes()).hexdigest() == row["sha256"], f"原件字节变化 {path.name}")
            yield item(path.stem, "原件", path, row["original"], content="\t".join(row.values()))


def log_sections(path):
    lines = read(path).splitlines()
    starts = [(i, s.removeprefix("正在运行 ")) for i, s in enumerate(lines) if s.startswith("正在运行 ")]
    result = {}
    for j, (i, name) in enumerate(starts):
        end = starts[j + 1][0] if j + 1 < len(starts) else len(lines)
        if end == len(lines) and lines[-1].startswith("全部 "):
            end -= 1
        while end > i + 1 and not lines[end - 1].strip():
            end -= 1
        require(name not in result and end > i + 1, f"复算记录重复或缺少输出 {name}")
        result[name] = (f"{relative(path)}#L{i + 1}-L{end}", digest("\n".join(lines[i + 1:end]).strip()))
    return result


def local_imports(path):
    for node in ast.walk(ast.parse(read(path))):
        if isinstance(node, ast.ImportFrom):
            modules = [node.module]
        elif isinstance(node, ast.Import):
            modules = [a.name for a in node.names]
        else:
            continue
        for module in modules:
            if module and path.with_name(module + ".py").is_file():
                yield path.with_name(module + ".py")


def checks():
    with MAP.open(encoding="utf-8-sig", newline="") as fh:
        entries = list(csv.DictReader(fh, delimiter="\t"))
    with (HB / "checks.tsv").open(encoding="utf-8-sig", newline="") as fh:
        scopes = {r["script"]: r["scope"] for r in csv.DictReader(fh, delimiter="\t", quoting=csv.QUOTE_NONE)}
    early = log_sections(EARLY)
    later = log_sections(HB / "全量复算.txt")
    codes = {ROOT / p: k for k, p in programs(current=True).items() if k.startswith("H2")}
    files = {}
    for r in entries:
        name = r["script"]
        require(name.endswith(".py") and name[:-3].isidentifier(), f"脚本名有误 {name}")
        path = (HB if name in scopes else EX) / name
        require(path not in files, f"复算重复 {name}")
        files[path] = codes.get(path, name)
    require(set(codes) <= set(files), "有新的 H2 程序未登记到第二问")
    require(set(early) == {p.name for p in files if p.parent == EX}, "早期复算记录与脚本表不符")
    helper = set()
    for r, path in zip(entries, files):
        name = path.name
        title = scopes.get(name) or (ast.get_docstring(ast.parse(read(path))) or name).splitlines()[0]
        log, output = (later if path.parent == HB else early)[name]
        dependencies = list(csv_ids(r["reads"]))
        for imported in local_imports(path):
            if imported not in files:
                helper.add(imported)
            dependencies.append(files.get(imported, imported.name))
        yield item(files[path], "复算", path, title, ranges(r["related"]), dependencies,
                   log=log, output=output)
    for p in sorted(helper):
        yield item(p.name, "共用程序", p, "只追踪导入，不单独运行")


def inventory():
    note_text.cache_clear()
    entries = {}
    for group in (notes, chapters, claims, sources, checks):
        for entry in group():
            require(entry.id not in entries, f"材料编号重复 {entry.id}")
            entries[entry.id] = entry
    for e in entries.values():
        missing = set(csv_ids(e.refs) + csv_ids(e.inputs)) - entries.keys()
        require(not missing, f"{e.id} 存在未登记的关联 {sorted(missing)}")
    # 笔记中的程序链接是复算定位的下限，同批的其他笔记另据专题表收录。
    pairs = {(code, Path(e.path).name) for e in entries.values() if e.kind == "复算"
             for code in csv_ids(e.refs)}
    for e in entries.values():
        if e.kind == "笔记":
            for name in re.findall(r"\]\((?:\.\./)+experiments/(?:[\w-]+/)*(\w+\.py)\)", note_text(ROOT / e.path)):
                require((e.id, name) in pairs, f"笔记 {e.id} 指向的程序未登记 {name}")
    return entries


def describe(entries, key):
    e = entries[key]
    print(f"{e.kind} {key}　{e.title}\n{e.path}")
    if e.log != "-":
        print("记录　" + e.log)
    if e.kind == "断言":
        print("适用范围与正文定位　docs/results.md#" + key.lower())
    if e.refs != "-":
        print({"复算": "同组材料", "笔记": "原文链接", "断言": "直接登记"}.get(e.kind, "引入") + "　" + e.refs)
    if e.inputs != "-":
        print("实际读取或导入　" + e.inputs)
    for kind, title in (("笔记", "链接到这里"), ("断言", "书中直接登记"), ("复算", "相关复算"), ("正文", "正文引入")):
        hits = [v.id for v in entries.values() if v.kind == kind and key in csv_ids(v.refs)]
        if hits:
            print(title + "　" + "、".join(hits))
            if kind == "复算" and e.kind == "笔记":
                for hit in hits:
                    print("原程序　" + entries[hit].path)
                    print("记录　" + entries[hit].log)
        elif kind == "复算" and e.kind == "笔记":
            print("本篇未登记相关的有限复算，请查原证明。")
    used = [v.id for v in entries.values() if key in csv_ids(v.inputs)]
    if used:
        print("读取或导入本项　" + "、".join(used))


def lookup(entries, token, *, exact=False):
    text = token.casefold()
    matches = [k for k, v in entries.items() if text in (k.casefold(), Path(v.path).name.casefold())]
    if not matches and not exact and not token.isdecimal():
        matches = [k for k, v in entries.items() if text in (v.title + " " + v.path).casefold()]
    require(matches, f"未找到材料 {token}")
    return matches


def affected(entries, changed):
    # 文献引用与运行时依赖分开处理。只沿实际读取、导入及复算输出的变化向后传播。
    pending = set(changed)
    while True:
        more = {k for k, e in entries.items() if pending.intersection(csv_ids(e.inputs))}
        if more <= pending:
            return {k for k in pending if k in entries and entries[k].kind == "复算"}
        pending.update(more)


def changes(old, new):
    changed = {k for k in old.keys() | new.keys() if old.get(k) != new.get(k)}
    inputs = {k for k in changed if k not in old or k not in new or any(
        getattr(old[k], field) != getattr(new[k], field)
        for field in ("sha256", "path", "inputs", "stdout_sha256"))}
    todo = affected(old, inputs) | affected(new, inputs)
    return changed, todo & new.keys()


def replay(entries, keys):
    require(keys, "未关联有限程序。请直接查阅原文。")
    for key in sorted(keys):
        e = entries[key]
        path = ROOT / e.path
        print(f"正在复算 {key}　{path.name}", flush=True)
        result = subprocess.run([sys.executable, "-B", "-X", "utf8", path.name], cwd=path.parent,
                                stdout=subprocess.PIPE, encoding="utf-8", check=True)
        require(digest(result.stdout.strip()) == e.stdout_sha256,
                f"输出与记录不同 {path.name}，请对照 {e.log}")
    print(f"已重放 {len(keys)} 组，输出与记录一致。")


def save(entries):
    buf = StringIO()
    writer = csv.DictWriter(buf, fieldnames=list(Entry.__annotations__), delimiter="\t", lineterminator="\n")
    writer.writeheader()
    writer.writerows(asdict(v) for v in entries.values())
    content = buf.getvalue()
    if not INDEX.exists() or read(INDEX) != content:
        with NamedTemporaryFile("w", dir=INDEX.parent, encoding="utf-8", newline="\n",
                                delete=False) as fh:
            fh.write(content)
        Path(fh.name).replace(INDEX)


def baseline():
    entries = {}
    if INDEX.exists():
        with INDEX.open(encoding="utf-8-sig", newline="") as fh:
            for row in csv.DictReader(fh, delimiter="\t"):
                e = Entry(**row)
                require(e.id not in entries, f"材料表重复编号 {e.id}")
                entries[e.id] = e
    return entries


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument("--find", nargs="+", metavar="编号或词语", help="查编号、文件名、题名或说明")
    mode.add_argument("--replay", nargs="+", metavar="编号", help="只运行指定笔记、断言或程序的关联复算")
    mode.add_argument("--record", action="store_true", help="复算输入有变的项目，更新材料表")
    args = cli.parse_args()
    old = baseline()
    if args.find:
        require(old, "找不到已登记的材料表")
        print("以下为已登记的材料，未重新扫描工作区。")
        for key in dict.fromkeys(k for word in args.find for k in lookup(old, word)):
            print()
            describe(old, key)
        return 0
    current = inventory()
    count = Counter(e.kind for e in current.values())
    print(f"第二问　{count['笔记']} 篇笔记，{count['断言']} 项相关断言，"
          f"{count['原件']} 份原件，{count['复算']} 组有限复算。")
    if args.replay:
        keys = {k for word in args.replay for k in lookup(current, word, exact=True)}
        scripts = {k for k in keys if current[k].kind == "复算"}
        for key in keys:
            if current[key].kind == "断言":
                scripts.update(k for k in csv_ids(current[key].refs) if current[k].kind == "复算")
        scripts.update(k for k, e in current.items() if e.kind == "复算"
                       and keys.intersection(csv_ids(e.refs)))
        replay(current, scripts)
        return 0
    changed, todo = changes(old, current)
    if not changed:
        print("已登记的内容和记录未变。未运行实验。研究入口见 docs/handbook/weak-nets/README.md")
        return 0
    for key in sorted(changed):
        if key not in current:
            print("已移出　" + old[key].path)
        else:
            print("\n" + ("有变化" if key in old else "新登记"))
            describe(current, key)
    if todo:
        print("输入或输出有变的复算　" + "、".join(sorted(todo)))
    elif changed:
        print("没有需要重跑的已登记程序。")
    if not args.record:
        print("只读核对结束，材料表保持原样。")
        return 1
    if todo:
        replay(current, todo)
        require(inventory() == current, "复算期间材料发生变化，未写入材料表")
    save(current)
    print(f"已更新材料表，涉及 {len(changed)} 条。")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (KeyError, OSError, ValueError, TypeError, SyntaxError, subprocess.CalledProcessError) as error:
        raise SystemExit(f"请核对第二问材料　{error}") from None
