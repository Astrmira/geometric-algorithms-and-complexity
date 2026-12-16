"""逐字节核对锁定的研究原件，可选重放有理数证书与包络枚举。"""
import argparse
import hashlib
import io
import os
from pathlib import Path, PurePosixPath
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

BASE = "5967cb14c431e11e0e532e5054db7138064d11fa24dd172e18f934afb2ad2a25"
REV = "bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f"
DIGEST = "fe603785392167da4f80956e01906a18ea090c7f4335a39a5dc9a108b694370a"
ARCHIVE = Path(__file__).with_name("frontiers-bdcb7db.zip")
PREFIX = "experiments/frontier_followup/"


def require(test, why):
    if not test:
        raise ValueError(why)


def originals():
    with ZipFile(ARCHIVE) as z:
        files = {f.filename: z.read(f) for f in z.infolist()}
        require(len(files) == len(z.infolist()) == 177, "清单总数或文件名重复")
    h = hashlib.sha256()
    for name, data in sorted(files.items()):
        parts = PurePosixPath(name).parts
        require(len(parts) == 2 and not set(parts) & {"/", ".."} and
                ":" not in name and "\\" not in name, "原件路径无效")
        h.update(name.encode()+b"\0"+hashlib.sha256(data).digest())
    require(h.hexdigest() == DIGEST, "原件整体摘要不符")
    listed = set()
    manifests = {f for f in files if f.endswith("SHA256SUMS")}
    for f in manifests:
        for row in files[f].decode().splitlines():
            key, member = row.split()
            p = str(PurePosixPath(f).parent / member.lstrip("*"))
            require(p not in listed and hashlib.sha256(files[p]).hexdigest() == key,
                    f"重复或摘要不符 {p}")
            listed.add(p)
    require(listed == files.keys()-manifests and len(manifests) == 35, "清单覆盖不完整")
    print("已核对 177 份原件、35 份清单、142 项文件摘要", flush=True)
    return files


def compare(files):
    def git(*args, data=None):
        return subprocess.check_output(["git", "--no-replace-objects", *args],
                                       cwd=ARCHIVE.resolve().parents[3], input=data)
    names = sorted(git("diff", "--name-only", BASE, REV, "--", PREFIX).decode().splitlines())
    require(names == sorted(PREFIX+s for s in files), "版本差集与归档不一致")
    req = "".join(REV+":"+name+"\n" for name in names)
    stream = io.BytesIO(git("cat-file", "--batch", data=req.encode()))
    for name in names:
        _, kind, n = stream.readline().split()
        require(kind == b"blob" and stream.read(int(n)) == files[name[len(PREFIX):]]
                and stream.read(1) == b"\n", f"版本原件不符 {name}")
    require(not stream.read(), "存在额外对象")
    print("全部原件与锁定版本逐字节相同", flush=True)


def unpack(files, folder):
    folder.mkdir()
    for name, data in files.items():
        dst = folder/name
        dst.parent.mkdir(exist_ok=True)
        dst.write_bytes(data)


def replay(folder):
    seen = set()
    comparisons = 0
    for d in sorted(folder.iterdir()):
        extra = [f for f in ("fold.py", "lattice23.py") if (d/f).is_file()]
        for p in sorted(d.glob("*.py")):
            if p.name in extra:
                continue
            group = [p.name] + (extra if p.name == "check.py" else [])
            lines = []
            for name in group:
                seen.add(d/name)
                lines.extend(subprocess.check_output(
                    [sys.executable, "-B", "-X", "utf8", name], cwd=d
                ).decode("utf8").splitlines())
            if p.name == "replay.py":
                ref = ["17: two reflection-equivalent maxima; 18–21: exact 86/92/98/104; 22: actual 109 and upper 110"]
            else:
                key = {"unit_aperture": "UNIT-APERTURE-CHECK", "meridian_tiles": "MERIDIAN-TILES-CHECK",
                       "verify_final": "FINAL"}.get(p.stem, p.stem.upper())
                ref = (d/(key+".txt")).read_text(encoding="utf8").splitlines()
            require(lines == ref, f"复算输出不符 {p}")
            comparisons += 1
            print("复算通过", d.name, "、".join(group), flush=True)
    require(seen == set(folder.rglob("*.py")) and len(seen) == 41, "未重放全部程序")
    print(f"共核对 {len(seen)} 个程序的 {comparisons} 组输出", flush=True)


def run_tables(folder, compiler, msvc):
    """用原始递推枚举包络，独立重放 17 至 22 标签的插入步骤。"""
    fan = folder / "cubic-fan-small-extrema"
    cat = folder / "cubic-catalan-extrema"
    alt = folder / "cubic-exact-twelve-to-fifteen"
    dense = folder / "cubic-extrema-sixteen-seventeen"
    lift = folder / "cubic-exact-twenty-two"
    work = folder.parent
    programs = {}

    def compile_one(src):
        out = work / (src.stem + (".exe" if os.name == "nt" else ""))
        if msvc:
            # 仅替换编译器提供的人口计数函数，保留所有断言。
            cmd = [compiler, "/nologo", "/std:c++17", "/EHsc", "/utf-8", "/O2",
                   "/FIintrin.h", "/FIalgorithm", "/D__builtin_popcount=__popcnt",
                   str(src), "/Fe:" + str(out)]
        else:
            cmd = [compiler, "-std=c++17", "-O3", "-include", "algorithm", str(src), "-o", str(out)]
        subprocess.run(cmd, check=True, cwd=work)
        programs[src.stem] = out

    def output(name, *args, words=()):
        return subprocess.check_output(
            [str(programs[name]), *map(str, args)], cwd=work,
            input="".join(s+"\n" for s in words).encode("ascii")
        ).decode("ascii").splitlines()

    def check(lines, ref):
        require(lines == ref.read_text(encoding="utf8").splitlines(), f"枚举不符 {ref}")

    require((cat/"enumerate.cpp").read_bytes() == (alt/"abstract.cpp").read_bytes(),
            "两份递推源码不同")
    for src in [lift/"near.cpp", lift/"insert-all.cpp", dense/"dense.cpp",
                fan/"exhaust.cpp", cat/"enumerate.cpp"]:
        compile_one(src)
    ss = output("near", 17, 80)
    require(ss[0] == "n=17 max=81 states=245716095 canonical_maximizers=2" and
            len(ss) == 8098 and all(len(w) == 80 for w in ss[1:]), "17 标签次优种子不符")
    optimum = output("dense", 17, 0)
    for parent in [lift, folder/"cubic-extrema-eighteen-twenty-two"]:
        check(optimum, parent/"ABSTRACT17.txt")
    check([optimum[0].split(" canonical_")[0], optimum[1]], dense/"ABSTRACT17.txt")
    require(not output("insert-all", 87, words=optimum[1:]), "十八标签存在八十七段候选")
    print("十八标签的八十七段扩展为空", flush=True)
    words = sorted(set(ss[1:]+optimum[1:]))
    sizes = [str(len(words))]
    for n in range(18, 23):
        words = output("insert-all", 6*n-22, words=words)
        sizes.append(str(len(words)))
        if n == 21:
            check(words, lift/"WORD21.txt")
    check(sizes, lift/"COUNTS.txt")
    print("17 至 22 个标签的候选数依次为", "、".join(sizes), flush=True)
    sixteen = output("dense", 16, 0)
    check(sixteen, dense/"ABSTRACT16.txt")
    require(sorted(output("insert-all", 81, words=sixteen[1:])) == sorted(optimum[1:]),
            "从十六标签插入得到的两份最优词不符")
    check([x for n in range(5, 8) for x in output("exhaust", n)], fan/"ENUM.txt")
    counts = [x for n in range(1, 16) for x in output("enumerate", n)]
    check(counts, cat/"CHECK.txt")
    check(counts[-4:], alt/"ABSTRACT.txt")
    print("已复算小字母表、全部状态数及最大词证书", flush=True)
    compile_one(ARCHIVE.resolve().with_name("cut_counts.cpp"))
    subprocess.run([str(programs["cut_counts"])], cwd=work, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--compare", action="store_true", help="另与本地版本库中的原件比对")
    parser.add_argument("--extract", type=Path, help="保存至一个尚不存在的目录")
    parser.add_argument("--replay", action="store_true", help="在临时目录重放已核对的 Python 原件")
    parser.add_argument("--tables", action="store_true", help="另编译 C++17 代码，重放全部包络枚举")
    parser.add_argument("--msvc", action="store_true", help="在开发者终端内使用微软工具链")
    parser.add_argument("--cxx", help="C++ 编译器路径")
    args = parser.parse_args()
    files = originals()
    if args.compare:
        compare(files)
    if args.extract:
        unpack(files, args.extract)
    if args.replay or args.tables:
        with TemporaryDirectory(prefix="frontiers-") as tmp:
            folder = Path(tmp)/"frontier_followup"
            unpack(files, folder)
            if args.replay:
                replay(folder)
            if args.tables:
                run_tables(folder, args.cxx or ("cl" if args.msvc else "c++"), args.msvc)


if __name__ == "__main__":
    main()
