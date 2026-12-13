"""从完整 2b 的统一入口收集本地源文件，生成可独立复核的 Lean 源码包。"""

from hashlib import sha256
from pathlib import Path
import re
import subprocess
import sys
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


CHECKS = Path(__file__).resolve().parent
ANALYSIS = CHECKS.parent
LEAN = ANALYSIS.parent
ROOT = LEAN.parent
ENTRY = "EpsNetsAnalysis.TwoB.All"
PACKAGES = {"EpsNetsAnalysis": ANALYSIS, "EpsNets3D": LEAN}
IMPORT = re.compile(r"^(?:public |private )?(?:meta )?import\s+")
DEST = ANALYSIS / ".lake" / "TwoB-lean-sources.zip"


def dependencies() -> tuple[set[Path], set[str]]:
    """跟踪当前项目使用的单行导入。遇到未知语法或包时立即报错。"""
    todo = [ENTRY]
    used = set()
    mathlib = set()
    while todo:
        name = todo.pop()
        group = name.split(".", 1)[0]
        if group == "Mathlib":
            mathlib.add(name)
            continue
        if group not in PACKAGES:
            raise ValueError(f"未登记的导入 {name}")
        source = PACKAGES[group].joinpath(*name.split(".")).with_suffix(".lean")
        if source in used:
            continue
        used.add(source)
        for line in source.read_text(encoding="utf-8").splitlines():
            text = line.split("--", 1)[0].strip()
            prefix = IMPORT.match(text)
            if prefix:
                child = text[prefix.end():].strip()
                if not re.fullmatch(r"\w+(?:\.\w+)*", child):
                    raise ValueError(f"需要检查导入语法 {source.name} {line}")
                todo.append(child)
    return used, mathlib


def sources() -> dict[str, bytes]:
    modules, _ = dependencies()
    extras = {
        folder / name
        for folder in PACKAGES.values()
        for name in ("lakefile.toml", "lake-manifest.json", "lean-toolchain")
    }
    extras.update(
        CHECKS / name for name in ("TwoB.lean", "TwoB.md", "replay_two_b.py", "pack_two_b.py")
    )
    extras.update(
        ROOT / "experiments" / "ellipse_evidence" / name
        for name in (
            "verify_integer_2b.py", "verify_recursive_cubic_ellipses.py",
            "verify_local_integer_tables.py", "local_integer_d2_m2_w1_L1000000.json",
        )
    )
    data = {
        p.relative_to(ROOT).as_posix(): p.read_text(encoding="utf-8").encode("utf-8")
        for p in modules | extras
    }
    data["README.md"] = (
        "# 固定轴比区间内轴平行椭圆的原始强网\n\n"
        "请从 [定理陈述与核验方法](lean/analysis/checks/TwoB.md) 开始。"
        "所有本地 Lean 证明均从源码构建，依赖版本按所附清单获取。\n"
    ).encode("utf-8")
    print("所需本地 Lean 模块", len(modules), "个。")
    return data


def main() -> None:
    args = sys.argv[1:]
    if args == ["--cache"]:
        _, names = dependencies()
        if not names:
            raise ValueError("未找到需要获取的 Mathlib 模块。")
        print("按直接导入的", len(names), "个 Mathlib 模块及其依赖获取缓存。", flush=True)
        subprocess.run(["lake", "exe", "cache", "get", *sorted(names)], cwd=ANALYSIS, check=True)
        return
    if args and args != ["--verify"]:
        raise SystemExit("无参数时制作源码包。可用 --verify 核对解包内容，或用 --cache 获取依赖。")
    data = sources()
    lines = [f"{sha256(data[key]).hexdigest()}  {key}\n" for key in sorted(data)]
    data["SHA256SUMS"] = "".join(lines).encode("utf-8")
    if args == ["--verify"]:
        for name, expected in data.items():
            actual = ROOT / name
            if not actual.is_file() or actual.read_bytes() != expected:
                raise ValueError(f"复核包文件不一致 {name}")
        print("解包文件与 SHA256SUMS 一致，核对文件数", len(data))
        return
    DEST.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(DEST, "w") as archive:
        for key in sorted(data):
            # 固定时间、换行和文件属性，便于复核同一份源码生成的包。
            item = ZipInfo(key)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            archive.writestr(item, data[key], compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(DEST) as archive:
        if set(archive.namelist()) != set(data) or any(
            archive.read(name) != content for name, content in data.items()
        ):
            raise ValueError("源码包回读不一致。")
    print("源码包已核对", DEST)
    print("文件的 SHA256 摘要", sha256(DEST.read_bytes()).hexdigest())


if __name__ == "__main__":
    main()
