"""固定快照的离线索引、逐字节核对和单批导出。只读取资料，不执行原档脚本。"""
import argparse
import csv
import hashlib
import io
import json
import lzma
import posixpath
import re
from collections import Counter, defaultdict
from functools import lru_cache
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ARCHIVES = {"A": "abc.zip", "N": "parity.zip", "O": "parity.zip", "I": "history.zip"}


def require(ok, why):
    if not ok:
        raise ValueError(why)


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def table(text):
    return csv.DictReader(io.StringIO(text, newline=""), delimiter="\t")


@lru_cache(maxsize=1)
def batches():
    data = list(table((HERE / "batches.tsv").read_text("utf-8")))
    by_id = {row["batch"]: row for row in data}
    require(len(data) == len(by_id), "批号重复")
    return by_id


@lru_cache(maxsize=1)
def inventory():
    with lzma.open(HERE / "files.tsv.xz", "rt", encoding="utf-8") as f:
        data = defaultdict(dict)
        for row in csv.DictReader(f, delimiter="\t"):
            tag, name = row["batch"], row["member"]
            require(tag in batches() and name not in data[tag], f"未知分组或文件重名 {tag}/{name}")
            data[tag][name] = row
        return dict(data)


def original(tag, row):
    return row["source"].removeprefix(batches()[tag]["directory"] + "/")


def checked_file(z, tag, name):
    record = inventory()[tag][name]
    raw = z.read(tag + "/" + name)
    require(str(len(raw)) == record["bytes"] and sha(raw) == record["sha256"],
            f"大小或内容不符 {tag}/{name}")
    header = f"blob {len(raw)}\0".encode("ascii")
    require(sha(header + raw) == record["blob"], f"Git 对象不符 {tag}/{name}")
    return raw


def read_bytes(tag, name):
    require(tag in inventory() and name in inventory()[tag], f"未收录 {tag}/{name}")
    with ZipFile(HERE / ARCHIVES[tag[0]]) as z:
        return checked_file(z, tag, name)


def read_json(tag, name):
    return json.loads(read_bytes(tag, name).decode("utf-8-sig"))


def safe(name):
    path = PurePosixPath(name)
    return (not path.is_absolute() and str(path) == name and len(name) <= 96
            and all(part not in ("", ".", "..") and not part.endswith((" ", "."))
                    and not re.search(r'[:\\?*"<>|\x00-\x1f]', part)
                    and not re.match(r"(?i)^(con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)", part)
                    for part in path.parts))


def export(tag, directory):
    require(tag in inventory(), f"未知批号 {tag}")
    names = inventory()[tag]
    require(all(map(safe, names)) and len({n.casefold() for n in names}) == len(names),
            "导出名不安全或忽略大小写后重名")
    # 仅创建新目录，避免改写目录内的用户文件与链接。
    directory.mkdir(parents=True, exist_ok=False)
    with ZipFile(HERE / ARCHIVES[tag[0]]) as z:
        for name in names:
            raw = checked_file(z, tag, name)
            target = directory / name
            target.parent.mkdir(parents=True, exist_ok=True)
            with target.open("xb") as f:
                f.write(raw)
    print(f"{tag} 已核对并导出 {len(names)} 份原文至 {directory}")


def verify():
    snapshot = json.loads((HERE / "snapshot.json").read_text("utf-8"))
    for name, expected in snapshot["digests"].items():
        require(safe(name), "非法清单名")
        raw = (HERE / name).read_bytes()
        if name.endswith((".tsv", ".json")):
            raw = raw.replace(b"\r\n", b"\n")
        require(sha(raw) == expected, f"文件摘要不符 {name}")

    groups, data = batches(), inventory()
    require(len(groups) == snapshot["batches"] and data.keys() == groups.keys(), "批次集合不符")
    size = shortened = 0
    counts = Counter()
    hashes = {}
    checksums = []
    for archive in sorted(set(ARCHIVES.values())):
        tags = [t for t in groups if ARCHIVES[t[0]] == archive]
        with ZipFile(HERE / archive) as z:
            expected = {tag + "/" + n for tag in tags for n in data[tag]}
            names = z.namelist()
            require(len(names) == len(expected) and set(names) == expected, f"成员清单不符 {archive}")
            for tag in tags:
                desc = groups[tag]
                rows = data[tag]
                require(desc["entry"] in rows and len(rows) == int(desc["files"]), f"入口不符 {tag}")
                require(len({n.casefold() for n in rows}) == len(rows), f"重名 {tag}")
                for name, row in rows.items():
                    path = row["source"]
                    require(safe(name) and path not in hashes, f"名称冲突 {path}")
                    raw = checked_file(z, tag, name)
                    counts[tag[0]] += 1
                    size += len(raw)
                    shortened += int(name != original(tag, row))
                    hashes[path] = row["sha256"]
                    if re.fullmatch(r"SHA256SUMS(?:[-_.].*)?", posixpath.basename(path), re.I):
                        checksums.append((path, raw.decode("utf-8-sig")))
        print(f"{archive} 已核对 {len(expected)} 个文件")
    require((len(hashes), size, shortened) == (snapshot["files"], snapshot["bytes"], snapshot["shortened"]),
            "原文件数、总字节或短名数不符")
    require(counts == {"A": 7839, "N": 6699, "O": 37, "I": 78}, "分组统计不符")
    matched = []
    for p, text in checksums:
        for line in text.splitlines():
            if not line.strip() or line.startswith("#"):
                continue
            m = re.fullmatch(r"([a-f0-9]{64})\s+\*?(.+)", line.strip(), re.I)
            require(m, f"清单格式有误 {p}")
            src = posixpath.normpath(posixpath.join(posixpath.dirname(p), m.group(2)))
            require(hashes.get(src) == m.group(1).lower(), f"原有校验值不符 {src}")
            matched.append(src)
    require((len(matched), len(set(matched))) == (8613, 8579), "清单计数不符")
    print(f"通过 {len(data)} 组、{len(hashes)} 份原文、{size} 字节和 {len(matched)} 条原有校验记录")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    choice = parser.add_mutually_exclusive_group(required=True)
    choice.add_argument("--verify", action="store_true", help="逐项核对清单、文件和原有摘要")
    choice.add_argument("--find", metavar="关键词", help="查题号、批号、目录或原提交标题")
    choice.add_argument("--list", metavar="批号", help="列出短文件名和完整原路径")
    choice.add_argument("--show", nargs="+", metavar="参数", help="指定批号和可选的短文件名，读取原文")
    choice.add_argument("--export", nargs=2, metavar=("批号", "新目录"), help="核对并导出单组")
    args = parser.parse_args()
    if args.verify:
        verify()
    elif args.find:
        key = args.find.casefold()
        for tag, item in batches().items():
            if re.fullmatch("[abc][1-7]", key):
                hit = key.upper() in item["topics"].split(",")
            else:
                hit = key in " ".join(item.values()).casefold()
            if hit:
                print(tag, item["topics"], item["subject"])
    elif args.list:
        tag = args.list.upper()
        require(tag in inventory(), f"未知批号 {tag}")
        for name, row in inventory()[tag].items():
            print(name, row["source"], sep="\t")
    elif args.show:
        tag = args.show[0].upper()
        require(len(args.show) <= 2 and tag in batches(), "请指定有效批号和可选的短文件名")
        name = args.show[1] if len(args.show) == 2 else batches()[tag]["entry"]
        print(read_bytes(tag, name).decode("utf-8-sig"))
    elif args.export:
        export(args.export[0].upper(), Path(args.export[1]))


if __name__ == "__main__":
    main()
