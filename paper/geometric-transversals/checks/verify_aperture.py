"""复核 df63b3b 至 5967cb1 的三维球增量原件，可离线核对并复算算例。"""

import argparse
import hashlib
import io
from pathlib import Path, PurePosixPath
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from followup_sources import PREFIX, digest, git, require, valid
from verify_darboux import REV as BASE

REV = "5967cb14c431e11e0e532e5054db7138064d11fa24dd172e18f934afb2ad2a25"
DIGEST = "15452438f4a19acc174e19c229c72b7c8acfaa8f60a975cd10bb7b53962beea4"
BUNDLE = Path(__file__).with_name("aperture-" + REV[:7] + ".zip")
FOLDERS = {"c2-private-cones", "c2-two-noisy-forms"}
COUNT, SIZE = 116, 490452


def allowed(name):
    path = PurePosixPath(name)
    return valid(name) and len(path.parts) == 2 and path.parts[0] in FOLDERS


def raw():
    paths = git("diff", "--name-only", "-z", BASE, REV).decode().split("\0")[:-1]
    names = [path.removeprefix(PREFIX) for path in paths]
    require(len(names) == COUNT and all(path.startswith(PREFIX) for path in paths), "增量目录或数量不符")
    stream = io.BytesIO(git("cat-file", "--batch", stdin="".join(REV + ":" + p + "\n" for p in paths).encode()))
    data = {}
    for name in names:
        require(allowed(name), "文件名异常")
        oid, kind, size = stream.readline().split()
        blob = stream.read(int(size))
        actual = hashlib.sha256(b"blob " + size + b"\0" + blob).hexdigest()
        require(kind == b"blob" and actual == oid.decode() and stream.read(1) == b"\n", "对象摘要或边界不符")
        data[name] = blob
    return data


def create(data):
    require(digest(data) == DIGEST, "原件与锁定摘要不同")
    output = io.BytesIO()
    with ZipFile(output, "w") as archive:
        for name in sorted(data):
            info = ZipInfo(name)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data[name], compress_type=ZIP_DEFLATED, compresslevel=9)
    BUNDLE.write_bytes(output.getvalue())


def load():
    with ZipFile(BUNDLE) as archive:
        names = archive.namelist()
        require(len(names) == len(set(names)) == COUNT, "文件数或去重检查失败")
        require(all(map(allowed, names)), "目录或文件名异常")
        require(sum(i.file_size for i in archive.infolist()) == SIZE, "原件总大小不符")
        data = {name: archive.read(name) for name in names}
    require(digest(data) == DIGEST, "原件内容摘要不符")
    return data


def manifests(data):
    # 私锥目录用短清单名，平均孔径的清单仅含推导。
    seen, jobs = set(), []
    for name in sorted(k for k in data if k.endswith("SHA256SUMS")):
        seen.add(name)
        group = []
        for line in data[name].decode().splitlines():
            expected, short = line.split()
            fn = str(PurePosixPath(name).with_name(short))
            require(fn in data and fn not in seen, "清单重复或引用缺失 " + fn)
            require(hashlib.sha256(data[fn]).hexdigest() == expected, "内容摘要不符 " + fn)
            group.append(fn)
            seen.add(fn)
        if name.endswith("/MEAN-APERTURE-SHA256SUMS"):
            require(group == ["c2-two-noisy-forms/mean-aperture.md"], "平均孔径清单异常")
            continue
        script, = (x for x in group if x.endswith(".py"))
        expected, = (x for x in group if x.endswith("CHECK.txt"))
        jobs.append((script, expected))
    require(seen == set(data) and len(jobs) == 28, "原件或算例未完整覆盖")
    return jobs


def extract(data, root):
    root.mkdir(parents=True, exist_ok=False)
    for name, blob in data.items():
        path = root / name
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(blob)


def replay(data, jobs):
    with TemporaryDirectory(prefix="aperture-") as tmp:
        root = Path(tmp) / "source"
        extract(data, root)
        for script, result in jobs:
            path = root / script
            proc = subprocess.run([sys.executable, "-E", "-B", "-X", "utf8", path.name],
                                  cwd=path.parent, check=True, stdout=subprocess.PIPE)
            require(proc.stdout.replace(b"\r\n", b"\n") == data[result].replace(b"\r\n", b"\n"),
                    "复算结果不符 " + script)
            print("复算通过", script, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="由锁定的 Git 对象重建压缩包")
    parser.add_argument("--compare", action="store_true", help="逐字节比对本地 Git 对象")
    parser.add_argument("--extract", type=Path, help="解压至一个新目录")
    parser.add_argument("--replay", action="store_true", help="在临时目录逐项重放算例")
    args = parser.parse_args()
    if args.write:
        create(raw())
    data = load()
    if args.compare:
        require(data == raw(), "压缩包与 Git 原件不同")
    jobs = manifests(data)
    print("已核对 116 份原件、29 份清单中的 87 项摘要。", flush=True)
    if args.extract:
        extract(data, args.extract)
    if args.replay:
        replay(data, jobs)
        print("28 组有限算例的输出均与原件相符。")


if __name__ == "__main__":
    main()
