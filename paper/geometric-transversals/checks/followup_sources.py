"""按锁定版本提取专著核验所需的原始文件，并检查可离线使用的压缩包。"""

import argparse
import hashlib
import io
import subprocess
from pathlib import Path, PurePosixPath
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[3]
BASE = "36a22b972e96ab72e4144b2390c0296269662dea20df85afb251968dcda649fd"
REV = "26239bc2dd8f32aeb2205a9d95952b3b7eb9ae8310c1f7cb4946c4638310ff6c"
PREFIX = "experiments/frontier_followup/"
BUNDLE = Path(__file__).with_name("followup-" + REV[:7] + ".zip")
CHANGES = "CHANGES.txt"
SCOPE = ("a4-", "c1-", "c2-", "c3-", "c4-", "c5-", "c6-",
         "one-projection-polynomial-nets/", "cubic-envelope-words/", "ball-thresholds-and-precision/")
DIGEST = "90af59e988377886dbfd18f78922d8bec4dcb706f610a20f9e2c77f254782260"

def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def git(*args, stdin=None):
    return subprocess.run(
        ["git", "--no-replace-objects", *args], input=stdin, cwd=ROOT, check=True,
        stdout=subprocess.PIPE
    ).stdout


def valid(name):
    path = PurePosixPath(name)
    return (bool(name) and not path.is_absolute() and ".." not in path.parts
            and "\\" not in name and ":" not in name and str(path) == name)


def raw():
    def names(*args):
        paths = git(*args, "--", PREFIX).decode("utf-8").split("\0")
        return [s.removeprefix(PREFIX) for s in paths if s]
    new = sorted(names("diff", "--name-only", "-z", BASE, REV))
    whole = names("ls-tree", "-r", "--name-only", "-z", REV)
    files = sorted(set(new) | {s for s in whole if s.startswith(SCOPE)})
    require(len(new) == 1360, "增量文件清单异常")
    specs = "".join(REV + ":" + PREFIX + p + "\n" for p in files)
    stream = io.BytesIO(git("cat-file", "--batch", stdin=specs.encode()))
    data = {CHANGES: ("\n".join([BASE, REV, *new]) + "\n").encode()}
    for name in files:
        require(valid(name), name)
        oid, kind, size = stream.readline().split()
        require(kind == b"blob", name)
        blob = stream.read(int(size))
        require(stream.read(1) == b"\n", name)
        actual = hashlib.sha256(b"blob " + size + b"\0" + blob).hexdigest()
        require(actual == oid.decode(), name)
        data[name] = blob
    for name in ("lower.py", "sign_obstruction.py"):
        path = "three_point_balls/" + name
        data[path] = git("show", REV + ":experiments/" + path)
    return data


def digest(data):
    # 按原始内容计算，压缩库版本和压缩包时间戳不参与摘要。
    h = hashlib.sha256()
    for name in sorted(data):
        h.update(name.encode("utf8") + b"\0" + hashlib.sha256(data[name]).digest())
    return h.hexdigest()


def create(data):
    require(digest(data) == DIGEST, "生成材料和锁定版本不一致")
    buffer = io.BytesIO()
    with ZipFile(buffer, "w") as output:
        for name in sorted(data):
            info = ZipInfo(name)
            info.create_system = 3
            info.external_attr = (0o100755 if name.endswith(".sh") else 0o100644) << 16
            output.writestr(info, data[name], compress_type=ZIP_DEFLATED, compresslevel=9)
    BUNDLE.write_bytes(buffer.getvalue())


def load():
    with ZipFile(BUNDLE) as archive:
        files = archive.namelist()
        require(len(files) == len(set(files)) and all(map(valid, files)), "压缩路径异常")
        require(sum(z.file_size for z in archive.infolist()) < 16_000_000, "压缩数据超出锁定范围")
        data = {name: archive.read(name) for name in files}
    require(digest(data) == DIGEST, "源文件摘要不符")
    return data


def changed():
    data = load()
    base, rev, *paths = data[CHANGES].decode("utf8").splitlines()
    require((base, rev) == (BASE, REV) and len(set(paths)) == 1360, "版本或增量文件数异常")
    return {name: data[name] for name in paths}


def extract(target):
    data = load()
    target = Path(target)
    target.mkdir(parents=True, exist_ok=False)
    for name, blob in data.items():
        path = target / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(blob)
    return target


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="从固定 Git 对象重建压缩包")
    parser.add_argument("--compare", action="store_true", help="对照本地 Git 原始对象")
    parser.add_argument("--extract", type=Path, help="校验并解压到尚不存在的目录")
    args = parser.parse_args()
    if args.write:
        create(raw())
    files = load()
    if args.compare:
        require(files == raw(), "归档与 Git 对象有差异")
    if args.extract:
        extract(args.extract)
    print(f"已核验 {len(files)-1} 份原始文件，其中本次新增或更新 {len(changed())} 份。")
