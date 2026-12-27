"""把已纳入版本控制的复算材料、Lean 工程和研究笔记装入详版 PDF。"""

import argparse
import csv
from hashlib import sha256
from io import BytesIO, StringIO
from pathlib import Path, PurePosixPath
import re
import shutil
import subprocess
import tempfile
from urllib.parse import unquote, urlsplit
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile, ZipInfo

import pymupdf


ROOT = Path(__file__).resolve().parents[2]
BOOK = "paper/geometric-transversals/"
CHECKS = BOOK + "checks/"
OLD = "experiments/frontier_followup/"
NAMES = {"B": "B-Computations.zip", "C": "C-Lean.zip", "D": "D-Research.zip"}
TABLES = ["docs/absorption.tsv", "docs/evidence.tsv", "docs/frontiers.tsv",
          "docs/pages.tsv", "docs/programs.tsv", "docs/proof-sources.md"]
ORIGIN = "/Astrmira/geometric-algorithms-and-complexity/"


def require(test, message):
    if not test:
        raise ValueError(message)


def git(*args, data=None):
    return subprocess.check_output(
        ["git", "--no-replace-objects", *args], cwd=ROOT, input=data)


def bucket(path):
    """仅收录书稿、公开研究材料及其依赖，排除本地环境和编译产物。"""
    if path.startswith("lean/") or path.startswith(CHECKS) and path.endswith(".lean"):
        return "C"
    if path.startswith(("experiments/", "src/", CHECKS)) or path in (
            "pyproject.toml", "uv.lock", "docs/programs.tsv", "docs/absorption.tsv"):
        return "B"
    if path.startswith("notes/") or path in TABLES:
        return "D"
    if path.startswith(BOOK) and (path.endswith(".tex") or path[len(BOOK):] in (
            "appendices.py", "abstract.txt", "dyadic-cells.pdf", "threshold-profile.pdf")):
        return "D"
    return None


def tracked():
    args = ["notes", "experiments", "lean", "src", *TABLES, BOOK, "pyproject.toml", "uv.lock"]
    items = {}
    for entry in git("ls-files", "-s", "-z", "--", *args).decode().split("\0"):
        if not entry:
            continue
        meta, path = entry.split("\t", 1)
        mode, oid, stage = meta.split()
        if bucket(path):
            require(mode in {"100644", "100755"} and stage == "0", f"文件类型或暂存状态异常 {path}")
            items[path] = oid
    return items


def blobs(items):
    """用暂存区原始字节打包，不引入平台的换行转换。"""
    payload = "".join(oid + "\n" for oid in items.values()).encode()
    stream = BytesIO(git("cat-file", "--batch", data=payload))
    for path, oid in items.items():
        found, kind, length = stream.readline().split()
        require(kind == b"blob" and found.decode() == oid, f"读取对象失败 {path}")
        data = stream.read(int(length))
        require(len(data) == int(length) and stream.read(1) == b"\n", f"文件不完整 {path}")
        yield path, data


def pdf_links(doc):
    """按 PDF 实际使用的版本和路径定位，保留旧链接以及所有出现页。"""
    links = {}
    for page in doc:
        for link in page.get_links():
            uri = link.get("uri", "")
            u = urlsplit(uri)
            if u.hostname != "github.com" or not u.path.startswith(ORIGIN):
                continue
            path = unquote(u.path[len(ORIGIN):]).split("/", 2)
            if len(path) < 2:
                continue
            kind, rev = path[:2]
            require(kind in {"tree", "blob"} and re.fullmatch("main|[0-9a-f]{64}", rev),
                    f"仓库链接版本无法识别 {uri}")
            target = path[2].rstrip("/") if len(path) == 3 else ""
            require(not target.startswith("/") and ".." not in PurePosixPath(target).parts,
                    f"仓库路径不合法 {uri}")
            links.setdefault((rev, target, kind, uri), set()).add(page.number + 1)
    return links


def snapshots(links):
    """只读取 PDF 引用的旧文件和目录，不展开整个仓库历史。"""
    result = {}
    for rev, path, _, _ in links:
        if rev != "main" and path:
            require(path.startswith(("notes/", "experiments/")), f"未知快照目录 {path}")
            result.setdefault(rev, set()).add(path)
    for rev, selected in list(result.items()):
        records = {}
        # 按顶层目录取树，避免文件名总长度超出系统命令行上限。
        roots = sorted({p.split("/", 1)[0] for p in selected})
        for entry in git("ls-tree", "-rz", rev, "--", *roots).decode().split("\0"):
            if not entry:
                continue
            meta, path = entry.split("\t", 1)
            if path not in selected and not any(parent.as_posix() in selected
                                               for parent in PurePosixPath(path).parents):
                continue
            mode, kind, oid = meta.split()
            require(kind == "blob" and mode in {"100755", "100644"}, f"资料类型异常 {path}")
            records[path] = oid
        result[rev] = records
    return result


def packed_paths(packs):
    """原归档保持原始字节，建立旧目录名到归档成员的对应关系。"""
    members = {}
    for path, data in packs["B"].items():
        if not (path.startswith(CHECKS) and path.endswith(".zip")):
            continue
        prefix = "c2-two-noisy-forms/" if path.startswith(CHECKS + "darboux-") else ""
        with ZipFile(BytesIO(data)) as zf:
            for entry in zf.infolist():
                if entry.is_dir():
                    continue
                content = zf.read(entry)
                oid = sha256(f"blob {len(content)}\0".encode() + content).hexdigest()
                members[OLD + prefix + entry.filename, oid] = path, entry.filename
    return members

def concordance(doc, items, packs):
    """把同名异版的文件放入独立目录，现稿与历史版本可以并存。"""
    links = pdf_links(doc)
    old = snapshots(links)
    packed = packed_paths(packs)
    extra = {}
    table = StringIO()
    out = csv.writer(table, delimiter="\t", lineterminator="\n")
    out.writerow(("PDF页", "链接", "附件", "文件", "归档内路径"))
    for (rev, path, kind, uri), pages in sorted(links.items()):
        location = ",".join(map(str, sorted(pages)))
        if not path:
            # 该链接标明文献版本，只收录本书引用的条目。
            out.writerow((location, uri, NAMES["D"], "notes/research_sources.md", ""))
            continue
        if rev == "main":
            if kind == "tree":
                require(path + "/" == BOOK, f"未收录的书稿目录 {path}")
                path += "/geometric-transversals.tex"
            require(path in items, f"附件缺少链接目标 {path}")
            out.writerow((location, uri, NAMES[bucket(path)], path, ""))
            continue
        targets = [(s, oid) for s, oid in old[rev].items()
                   if (kind == "tree" and s.startswith(path + "/")) or s == path]
        require(targets, f"旧版链接缺少目标 {uri}")
        for source, oid in targets:
            member = ""
            if source.startswith(OLD):
                require((source, oid) in packed, f"旧版实验与归档不一致 {source}")
                destination, member = packed[source, oid]
                key = "B"
            else:
                key = bucket(source)
                require(key in NAMES, f"未识别来源 {source}")
                destination = source
                if items.get(source) != oid:
                    destination = f"versions/{rev[:12]}/{source}"
                    extra[destination] = oid
            out.writerow((location, uri, NAMES[key], destination, member))
    for path, data in blobs(extra):
        packs[bucket(path.split("/", 2)[2])][path] = data
    packs["D"]["docs/appendix-links.tsv"] = table.getvalue().encode("utf-8-sig")
    print(f"核对 {len(links)} 条仓库链接，另存 {len(extra)} 份被引用的旧版文件。")


def safe(path):
    p = PurePosixPath(path)
    return (p.as_posix() == path and not p.is_absolute() and ".." not in p.parts
            and not any(c in path for c in "\\:\r\n\t"))


def manifest(files):
    return "".join(f"{sha256(value).hexdigest()}  {name}\n"
                   for name, value in sorted(files.items())).encode()


def make_zip(key, files):
    files[f"SHA256SUMS-{key}.txt"] = manifest(files)
    result = BytesIO()
    with ZipFile(result, "w") as zf:
        for path, data in sorted(files.items()):
            require(safe(path), f"压缩包路径异常 {path}")
            zi = ZipInfo(path, date_time=(2026, 12, 27, 0, 0, 0))
            zi.compress_type = ZIP_STORED if path.endswith((".zip", ".gz", ".xz")) else ZIP_DEFLATED
            zf.writestr(zi, data)
    return result.getvalue()


def verify_archives(data):
    """复核三个附件的文件校验值和离线索引，避免静默漏档或解压覆盖。"""
    paths = set()
    lookup = {}
    inner = {}
    for key, name in NAMES.items():
        with ZipFile(BytesIO(data[name])) as zf:
            files = {}
            for entry in zf.infolist():
                path = entry.filename
                require(safe(path) and path.casefold() not in paths, f"附件路径冲突 {path}")
                paths.add(path.casefold())
                files[path] = zf.read(entry)
                if path.startswith(CHECKS) and path.endswith(".zip"):
                    with ZipFile(BytesIO(files[path])) as old:
                        inner[path] = set(old.namelist())
                        require(old.testzip() is None, f"内部资料损坏 {path}")
            expected = files.pop(f"SHA256SUMS-{key}.txt")
            require(expected == manifest(files), f"{name} 文件校验不符")
            if key == "D":
                table = files["docs/appendix-links.tsv"].decode("utf-8-sig")
            lookup[name] = set(files)
            print(f"{name} 核对通过，共 {len(files)} 份文件。")
    refs = {}
    for row in csv.DictReader(StringIO(table), delimiter="\t"):
        name, path, member = row["附件"], row["文件"], row["归档内路径"]
        require(path in lookup[name], f"离线索引缺少文件 {path}")
        require(not member or member in inner[path], f"内部归档缺少文件 {member}")
        refs[row["链接"]] = {int(p) for p in row["PDF页"].split(",")}
    return refs


def collect(pdf, folder):
    items = tracked()
    packs = {key: {} for key in NAMES}
    for path, content in blobs(items):
        packs[bucket(path)][path] = content
    with pymupdf.open(pdf) as doc:
        concordance(doc, items, packs)
    result = {name: make_zip(key, packs[key]) for key, name in NAMES.items()}
    verify_archives(result)
    folder.mkdir(parents=True, exist_ok=True)
    for name, data in result.items():
        (folder / name).write_bytes(data)


def verify(doc, files=None):
    require(set(doc.embfile_names()) == set(NAMES.values()), "详版三个附件不齐")
    payload = {name: doc.embfile_get(name) for name in NAMES.values()}
    if files is not None:
        require(payload == files, "PDF 内的文件和原压缩包不同")
    refs = verify_archives(payload)
    require(refs == {key[3]: pages for key, pages in pdf_links(doc).items()},
            "离线索引与 PDF 引用不一致")
    print(f"详版 {len(doc)} 页，三份附件和 {len(refs)} 条链接均已核对。")


def bind(pdf, folder, output):
    """在临时副本上增量保存，核对后再写出。"""
    files = {name: (folder / name).read_bytes() for name in NAMES.values()}
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as work:
        temp = Path(work) / "book.pdf"
        shutil.copyfile(pdf, temp)
        with pymupdf.open(temp) as doc:
            require("EXPANDED PROOFS" in doc[0].get_text(), "请使用详版 PDF")
            require(not doc.embfile_names(), "输入已含附件，请使用重新编译的 PDF")
            for name, content in files.items():
                doc.embfile_add(name, content, filename=name, ufilename=name, desc=name)
            doc.saveIncr()
        with pymupdf.open(temp) as doc:
            verify(doc, files)
        temp.replace(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_subparsers(dest="action", required=True)
    for action, desc in (("collect", "从 Git 暂存区与历史快照生成三个压缩包"),
                         ("bind", "将已有压缩包写入新编译的详版副本"),
                         ("check", "检查详版中的附件、校验值和链接")):
        cmd = actions.add_parser(action, help=desc)
        cmd.add_argument("pdf", type=Path, help="详版 PDF")
        if action != "check":
            cmd.add_argument("folder", type=Path, help="存放三个附件的目录")
        if action == "bind":
            cmd.add_argument("output", type=Path, help="带附件的详版 PDF")
    args = parser.parse_args()
    if args.action == "collect":
        collect(args.pdf, args.folder)
    elif args.action == "bind":
        bind(args.pdf, args.folder, args.output)
    else:
        with pymupdf.open(args.pdf) as doc:
            verify(doc)


if __name__ == "__main__":
    main()
