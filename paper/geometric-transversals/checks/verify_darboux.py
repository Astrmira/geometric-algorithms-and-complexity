"""核对第十一章移动二次方程的增量原件、完整性清单和精确算例。"""

import argparse
import hashlib
import io
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from followup_sources import REV as BASE, digest, git, require, valid

REV = "df63b3bda2252a170d7185625745438d8d31f3263243bf794e7e40c684f759c7"
PREFIX = "experiments/frontier_followup/c2-two-noisy-forms/"
BUNDLE = Path(__file__).with_name("darboux-" + REV[:7] + ".zip")
DIGEST = "304e80aa119758a3cd38c742047126e803a117ba36660c830a7206d078c53a8a"
EXTRA = {"ruled-dichotomy.md": "65aff87207b4c5f386b195dbb36670fb5f258d9ff40c6a2c68d803d09dccb1c7"}
COUNT, CHECKS, HASHES = 110, 27, 82


def raw():
    paths = git("diff", "--name-only", "-z", BASE, REV, "--", PREFIX).decode().split("\0")[:-1]
    require(len(paths) == COUNT and all(x.startswith(PREFIX) for x in paths), "增量文件数或路径不符")
    specs = "".join(REV + ":" + name + "\n" for name in paths)
    data = {}
    stream = io.BytesIO(git("cat-file", "--batch", stdin=specs.encode()))
    for path in paths:
        name = path.removeprefix(PREFIX)
        require(valid(name) and "/" not in name, "增量路径异常")
        oid, kind, size = stream.readline().split()
        require(kind == b"blob", "预期 Git 文件对象")
        blob = stream.read(int(size))
        require(stream.read(1) == b"\n", "Git 对象边界异常")
        actual = hashlib.sha256(b"blob " + size + b"\0" + blob).hexdigest()
        require(actual == oid.decode(), "Git 对象摘要异常 " + name)
        data[name] = blob
    return data


def create(data):
    require(digest(data) == DIGEST, "拒绝生成未锁定的归档")
    buf = io.BytesIO()
    with ZipFile(buf, "w") as out:
        for name in sorted(data):
            item = ZipInfo(name)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            out.writestr(item, data[name], compress_type=ZIP_DEFLATED, compresslevel=9)
    BUNDLE.write_bytes(buf.getvalue())


def load():
    with ZipFile(BUNDLE) as archive:
        names = archive.namelist()
        require(len(names) == len(set(names)) == COUNT, "压缩条目数或去重检查失败")
        require(all(valid(n) and "/" not in n for n in names), "文件名检查失败")
        require(sum(x.file_size for x in archive.infolist()) < 2_000_000, "原件总大小异常")
        data = {name: archive.read(name) for name in names}
    require(digest(data) == DIGEST, "原件集摘要不符")
    return data


def manifests(data):
    # 一个手稿没有上游散列清单，单独锁定，避免遗漏。
    seen, jobs = set(), []
    for name, expected in EXTRA.items():
        require(hashlib.sha256(data[name]).hexdigest() == expected, "补充手稿摘要不符")
        seen.add(name)
    for name in sorted(data):
        if not name.endswith("-SHA256SUMS"):
            continue
        seen.add(name)
        files = []
        for line in data[name].decode().splitlines():
            expected, fn = line.split()
            require(fn not in seen and fn in data, "重复或缺失的清单条目 " + fn)
            require(hashlib.sha256(data[fn]).hexdigest() == expected, "清单摘要不符 " + fn)
            files.append(fn)
            seen.add(fn)
        script, = [x for x in files if x.endswith(".py")]
        result, = [x for x in files if x.endswith("-CHECK.txt")]
        jobs.append((script, result))
    require(seen == set(data) and len(jobs) == CHECKS, "存在未核对的文件")
    require(len(seen) - len(jobs) - len(EXTRA) == HASHES, "清单项数不符")
    return jobs


def replay(data, jobs):
    with TemporaryDirectory(prefix="darboux-") as tmp:
        for name, blob in data.items():
            (Path(tmp) / name).write_bytes(blob)
        for script, result in jobs:
            process = subprocess.run([sys.executable, "-X", "utf8", "-B", "-E", script],
                                     cwd=tmp, check=True, stdout=subprocess.PIPE)
            require(process.stdout.replace(b"\r\n", b"\n") == data[result].replace(b"\r\n", b"\n"),
                    "精确输出不一致 " + result)
            print("已复算", script, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="从锁定的 Git 对象重建原件包")
    parser.add_argument("--compare", action="store_true", help="对照本地 Git 原始对象")
    parser.add_argument("--replay", action="store_true", help="实际运行精确算例，需要 SymPy")
    parser.add_argument("--extract", type=Path, help="解压到尚不存在的目录")
    args = parser.parse_args()
    if args.write:
        create(raw())
    data = load()
    if args.compare:
        require(data == raw(), "归档与 Git 文件不一致")
    jobs = manifests(data)
    if args.extract:
        args.extract.mkdir(parents=True, exist_ok=False)
        for name, blob in data.items():
            (args.extract / name).write_bytes(blob)
    if args.replay:
        replay(data, jobs)
    print(f"已核对 {len(data)} 份原件、{HASHES} 项上游摘要和 {len(EXTRA)} 项单列摘要。")
    if args.replay:
        print(f"{len(jobs)} 组精确算例全部通过。")


if __name__ == "__main__":
    main()
