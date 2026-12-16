"""合并五份无重叠的证据归档，复核版本、路径、清单与全部原件。"""
import argparse
import csv
from hashlib import sha256
import io
from pathlib import Path, PurePosixPath
import subprocess
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
REV = "bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f"
DIGEST = "26d026443ec0fd2f4814106152b16595159a9f2b0a457fb06b858285472eaa7f"
PREFIX = "experiments/frontier_followup/"
PACKS = {
    "followup-26239bc": 2429,
    "darboux-df63b3b": 110,
    "aperture-5967cb1": 116,
    "frontiers-bdcb7db": 177,
    "foundations-bdcb7db": 936,
}
EXTERNAL = {"CHANGES.txt", "three_point_balls/lower.py", "three_point_balls/sign_obstruction.py"}
# 这三行列出的发布文件未加入该版本，均指向同一四行列表的摘要。
UNTRACKED = {name + "/PUBLISH.txt" for name in (
    "b3-conditional-entropy-factor-safety", "b3-factor-optimal-coarsening", "b3-factor-tangent"
)}
PUBLISH = b"README.md\ncheck.py\nCHECK.txt\nSHA256SUMS\n"


def require(test, message):
    if not test:
        raise ValueError(message)


def original_files():
    files = {}
    for packet, total in PACKS.items():
        with ZipFile(HERE / (packet + ".zip")) as archive:
            require(len(archive.infolist()) == total, f"归档数量错误 {packet}")
            for member in archive.infolist():
                name = member.filename
                if packet.startswith("followup") and name in EXTERNAL:
                    continue
                if packet.startswith("darboux"):
                    name = "c2-two-noisy-forms/" + name
                check = PurePosixPath(name)
                require(not check.is_absolute() and ".." not in check.parts and
                        str(check) == name and not {":", "\\", "\n"} & set(name) and
                        not member.is_dir() and name not in files, f"非法或重复路径 {name}")
                files[name] = archive.read(member)
    require(len(files) == 3765 and sum(n.endswith(".md") for n in files) == 785,
            "归档文件或研究说明数量错误")
    tree = sha256()
    for name, raw in sorted(files.items()):
        tree.update(name.encode() + b"\0" + sha256(raw).digest())
    require(tree.hexdigest() == DIGEST, "整体摘要错误")
    return files


def manifests(files):
    used = set()
    missing = set()
    lists = {n for n in files if n.endswith("SHA256SUMS")}
    for name in lists:
        for line in files[name].decode().splitlines():
            key, member = line.split()
            path = str(PurePosixPath(name).parent / member.lstrip("*"))
            if path in UNTRACKED:
                require(path not in files and path not in missing and key == sha256(PUBLISH).hexdigest(),
                        f"未跟踪列表发生变化 {path}")
                missing.add(path)
                continue
            require(path not in used and path in files and sha256(files[path]).hexdigest() == key,
                    f"清单错误 {path}")
            used.add(path)
    require(missing == UNTRACKED and (len(lists), len(used), len(files.keys() - used - lists))
            == (729, 2933, 103), "清单覆盖错误")
    print("核对 729 份清单、2,933 份列入的原件和 103 份仅由整体摘要覆盖的原件")
    print("三份发布列表仅在清单中出现，未计入归档，摘要与相同的四行列表一致")


def check_ledger(files):
    """核对每份说明的来源、归档和实际入书位置。"""
    ledger = HERE.parents[2] / "docs" / "absorption.tsv"
    expected = {}
    for pack in PACKS:
        prefix = "c2-two-noisy-forms/" if pack.startswith("darboux") else ""
        with ZipFile(HERE / (pack + ".zip")) as package:
            for path in package.namelist():
                if path.endswith(".md"):
                    expected[prefix + path] = pack + ".zip"
    require(set(expected) == {n for n in files if n.endswith(".md")}, "说明清单与归档不符")
    seen = set()
    chapters = {p.stem for p in (HERE.parent / "chapters").glob("*.tex")}
    with ledger.open(encoding="utf-8", newline="") as f:
        rows = csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE)
        require(rows.fieldnames == ["source", "archive", "title", "chapter", "status", "review"],
                "复核清单字段变更")
        for row in rows:
            name = row["source"]
            require(len(row) == 6 and all(v and v.strip() for v in row.values()),
                    f"复核清单缺字段 {name}")
            require(name not in seen and expected.get(name) == row["archive"],
                    f"复核清单来源错误或重复 {name}")
            require(row["chapter"] in chapters, f"找不到章节 {row['chapter']}，来源 {name}")
            seen.add(name)
    require(seen == set(expected), f"遗漏说明 {sorted(set(expected) - seen)}")
    print(f"复核清单逐一对应 {len(seen)} 份研究说明，归档、章节与范围说明齐备")


def compare(files):
    def git(*args, data=None):
        return subprocess.check_output(["git", "--no-replace-objects", *args],
                                       cwd=HERE.parents[2], input=data)
    paths = git("ls-tree", "-rz", "--name-only", REV, "--", PREFIX).decode().split("\0")
    require(paths[-1] == "" and sorted(paths[:-1]) == sorted(PREFIX+n for n in files),
            "树的文件清单与锁定版本不符")
    request = "".join(REV+":"+p+"\n" for p in paths[:-1]).encode()
    stream = io.BytesIO(git("cat-file", "--batch", data=request))
    for path in paths[:-1]:
        _, kind, count = stream.readline().split()
        require(kind == b"blob" and stream.read(int(count)) == files[path[len(PREFIX):]]
                and stream.read(1) == b"\n", f"版本原件错误 {path}")
    require(not stream.read(), "存在额外对象")
    print("全部 3,765 个文件与固定版本逐字节一致")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--compare", action="store_true", help="同时核对本地版本库中完整的原始目录")
    args = cli.parse_args()
    originals = original_files()
    print("五份归档覆盖 3,765 个文件，含 785 份研究说明，整体摘要正确")
    manifests(originals)
    check_ledger(originals)
    if args.compare:
        compare(originals)
