"""整理增补卷。v5 已有的三个附件逐字节沿用，新材料另存。"""
import hashlib
import io
import json
import lzma
import re
import subprocess
import sys
import tempfile
from pathlib import Path, PurePosixPath
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile, ZipInfo

from concordance import require, table, tsv
from prepare import HERE, sources


def sha(data):
    return hashlib.sha256(data).hexdigest()


def normalized(data, name):
    if name.endswith((".tsv", ".py", ".tex", ".md", ".txt", ".json", ".sha256")):
        return data.replace(b"\r\n", b"\n")
    return data


def manifest(files):
    return "".join(f"{sha(files[k])}  {k}\n" for k in sorted(files)).encode("utf8")


def zipped(files):
    output = io.BytesIO()
    with ZipFile(output, "w", allowZip64=False) as z:
        seen = set()
        for key in sorted(files):
            path = PurePosixPath(key)
            require(key and not path.is_absolute() and path.as_posix() == key
                    and ".." not in path.parts and "\\" not in key and ":" not in key,
                    f"打包路径异常 {key}")
            require(key.casefold() not in seen, f"附件的文件名冲突 {key}")
            seen.add(key.casefold())
            info = ZipInfo(key, date_time=(2026, 12, 30, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            method = ZIP_STORED if key.endswith((".zip", ".xz", ".pdf")) else ZIP_DEFLATED
            z.writestr(info, files[key], compress_type=method, compresslevel=8)
    data = output.getvalue()
    with ZipFile(io.BytesIO(data)) as check:
        require(check.testzip() is None and set(check.namelist()) == set(files), "新归档校验失败")
    return data


def english_source(base, compiled):
    files = {"README.md": normalized((HERE / "source.md").read_bytes(), "README.md")}
    for name, path in sources(base).items():
        current = (compiled / name).read_bytes()
        require(current == path.read_bytes(), f"编译输入与书稿不一致，须重新合稿 {name}")
        files[name] = normalized(current, name)
    files["SHA256SUMS"] = manifest(files)
    return files


def reader_code(folder):
    """保留原读档、导出与成员校验逻辑，只让整卷核验使用本增补的目录。"""
    text = (folder / "sources.py").read_text("utf8")
    text, count = re.subn(r"(?m)^ARCHIVES = .*", 'ARCHIVES = {"A": "abc.zip", "O": "parity.zip"}', text)
    require(count == 1, "原始目录入口已变化")
    text = text[:text.index("def verify():")] + '''def verify():
    """逐项核对本版收录的 A 组和 O 组。"""
    record = json.loads((HERE / "snapshot.json").read_text("utf8"))
    for name, stamp in record["digests"].items():
        require(safe(name), "非法清单名")
        raw = (HERE / name).read_bytes()
        if name.endswith((".tsv", ".json")):
            raw = raw.replace(b"\\r\\n", b"\\n")
        require(sha(raw) == stamp, f"文件摘要不符 {name}")
    groups, items = batches(), inventory()
    require(set(groups) == set(items) and len(items) == record["batches"], "索引范围不符")
    hits = total = 0
    for prefix, filename in ARCHIVES.items():
        selected = [t for t in items if t.startswith(prefix)]
        with ZipFile(HERE / filename) as z:
            expected = {t + "/" + name for t in selected for name in items[t]}
            require(len(z.namelist()) == len(expected) and set(z.namelist()) == expected,
                    f"归档内文件清单不符 {filename}")
            for tag in selected:
                require(groups[tag]["entry"] in items[tag], f"入口缺失 {tag}")
                require(len(items[tag]) == int(groups[tag]["files"]), f"文件总数不符 {tag}")
                for name in items[tag]:
                    require(safe(name), f"非法成员名 {name}")
                    data = checked_file(z, tag, name)
                    total += len(data)
                    hits += 1
            print(f"{filename} 核对了 {len(selected)} 组、{len(expected)} 份记录")
    require(hits == record["files"] and total == record["bytes"], "归档统计不符")
    print(f"本版增补共 {hits} 份记录、{total} 字节，校验通过")


''' + text[text.index("def main():"):]
    return text.encode("utf8")


def research_files(repo, tables):
    folder = repo / "experiments" / "frontiers_20261230"
    snapshot = json.loads((folder / "snapshot.json").read_text("utf8"))
    data = {}
    for name in ("abc.zip", "words.xz", "obstructions.json", "batches.tsv", "files.tsv.xz", "parity.zip"):
        raw = normalized((folder / name).read_bytes(), name)
        require(sha(raw) == snapshot["digests"][name], f"原始档案与固定清单不一致 {name}")
        data[name] = raw

    # A 组保留全部前件。附录仅使用 O 组的原题结构资料。
    with ZipFile(io.BytesIO(data["parity.zip"])) as z:
        data["parity.zip"] = zipped({k: z.read(k) for k in z.namelist()
                                     if re.match(r"O[0-9]{4}/", k)})
    raw = lzma.decompress(data["files.tsv.xz"])

    def keep(src):
        lines = src.splitlines(keepends=True)
        return lines[0] + b"".join(line for line in lines[1:] if line.startswith((b"A", b"O")))

    data["batches.tsv"] = keep(data["batches.tsv"])
    raw = keep(raw)
    data["files.tsv.xz"] = lzma.compress(raw, preset=6)
    batches = {t["batch"]: t for t in table(data["batches.tsv"])}
    items = table(raw)
    require(len(batches) == 991 and len(items) == 7876, "固定的原始资料范围发生变化")
    record = {"baseline": snapshot["baseline"], "snapshot": snapshot["snapshot"],
              "edition": "v5.5", "algorithm": "sha256", "groups": ["A", "O"],
              "batches": len(batches), "files": len(items),
              "bytes": sum(int(t["bytes"]) for t in items),
              "digests": {k: sha(v) for k, v in data.items()}}
    data["snapshot.json"] = (json.dumps(record, indent=2) + "\n").encode("utf8")
    data["sources.py"] = reader_code(folder)
    for name in ("cores.py", "cubics.py", "ellipses.py", "finite.py", "replay.py"):
        data[name] = normalized((folder / name).read_bytes(), name)
    for row in table(tables["proofs.tsv"]):
        for tag in row["packets"].split(","):
            require(tag.startswith("note-") or tag in batches, f"证据未入卷 {tag}")
    # 用读者实际拿到的程序和数据全量验证，避免卷内缺失依赖。
    with tempfile.TemporaryDirectory(prefix="edition55-") as tmp:
        folder = Path(tmp)
        for name, raw in data.items():
            (folder / name).write_bytes(raw)
        for cmd in (["sources.py", "--verify"], ["finite.py"], ["cores.py"]):
            subprocess.run([sys.executable, "-B", "-X", "utf8", *cmd], cwd=folder, check=True)
    return {"research/" + k: v for k, v in data.items()}


def later_notes(repo, tables):
    # 必读的早期笔记一并收录，读者可以在同一处追到每个引用的编号。
    notes = {int(k[5:]) for row in table(tables["proofs.tsv"])
             for k in row["packets"].split(",") if k.startswith("note-")}
    for item in table(tables["illustrated.tsv"]):
        notes.update(map(int, item["notes"].split(",")))
    notes.update(range(1831, 2087))
    files = {}
    by_id = {}
    for name in sorted(notes):
        match = list((repo / "notes").glob(f"{name}_*.md"))
        require(len(match) == 1, f"笔记编号需要核对 {name}")
        path = match[0]
        key = path.relative_to(repo).as_posix()
        files[key] = normalized(path.read_bytes(), key)
        by_id["note-" + str(name)] = key
    study = repo / "experiments" / "handbook_20261223"
    # 只收录在该目录受版本管理的精确计算和它们的记录。
    listing = subprocess.check_output(
        ["git", "ls-files", "-z", "--", "experiments/handbook_20261223/"], cwd=repo)
    for rel in listing.decode("utf8").split("\0"):
        if not rel or not rel.endswith((".py", ".tsv", ".md", ".txt")):
            continue
        path = repo / rel
        require(path.is_file() and path.resolve().is_relative_to(study.resolve()), "笔记计算路径异常")
        files[rel] = normalized(path.read_bytes(), rel)
    return files, by_id


def supplement(repo, tables, source):
    data = {**tables, "README.md": (HERE / "supplement.md").read_bytes(),
            "examples.py": (HERE / "examples.py").read_bytes()}
    data.update({"source/" + k: content for k, content in source.items()})
    data.update(research_files(repo, tables))
    extra, note_paths = later_notes(repo, tables)
    data.update(extra)
    batch = {r["batch"]: r for r in table(data["research/batches.tsv"])}
    entries = [["id", "packet", "archive_or_path", "entry"]]
    for row in table(tables["proofs.tsv"]):
        for tag in row["packets"].split(","):
            if tag in note_paths:
                entries.append([row["id"], tag, note_paths[tag], ""])
            else:
                filename = "abc.zip" if tag.startswith("A") else "parity.zip"
                entries.append([row["id"], tag, "research/" + filename, tag + "/" + batch[tag]["entry"]])
    data["packets.tsv"] = tsv(entries)
    data = {key: normalized(raw, key) for key, raw in data.items()}
    data["SHA256SUMS"] = manifest(data)
    print(f"增补卷收录 {len(note_paths)} 份笔记，已对齐 {len(entries)-1} 个证明来源引用。")
    return zipped({"v5.5/" + key: raw for key, raw in data.items()})
