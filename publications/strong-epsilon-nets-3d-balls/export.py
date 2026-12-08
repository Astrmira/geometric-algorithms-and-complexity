"""从指定提交导出三维球强网分篇。目标只接受空目录或刚初始化的 Git 仓库。"""
import argparse
from io import BytesIO
from pathlib import Path
import subprocess
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
HERE = "publications/strong-epsilon-nets-3d-balls/"
ARXIV = "paper/arxiv/"


def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="接收公开文件的空目录")
    parser.add_argument("--revision", default="HEAD", help="总仓的提交或标签")
    args = parser.parse_args()
    dest = args.destination.resolve()
    if dest == ROOT or dest.is_relative_to(ROOT):
        parser.error("导出目录须位于总仓之外。")
    dest.mkdir(parents=True, exist_ok=True)
    if any(p.name != ".git" for p in dest.iterdir()):
        parser.error("目标非空。请导出到新的暂存目录，以便核对与上一版的差异。")
    rev = git("rev-parse", "--verify", args.revision + "^{commit}").decode().strip()

    def blob(path):
        return git("show", f"{rev}:{path}")

    mapping = {
        "paper/main.pdf": ARXIV + "preview.pdf",
        "code/facet_pair_budget.py": "src/facet_pair_budget.py",
        "code/verify_certificates.py": HERE + "verify_certificates.py",
        "code/finite-supplement.json": HERE + "finite-supplement.json",
        "code/extra-balls.json": HERE + "extra-balls.json",
        "README.md": HERE + "README.public.md",
        ".gitignore": HERE + ".gitignore.public",
    }
    files = {target: blob(source) for target, source in mapping.items()}
    # 源码取自论文已验证过的上传包，只允许有意公开的 Lean 文件进入分仓。
    with ZipFile(BytesIO(blob(ARXIV + "3d-balls-epsilon-nets-arxiv.zip"))) as package:
        files["paper/main.tex"] = package.read("main.tex")
        for target in (key for key in mapping if key.startswith("code/")):
            if package.read("anc/" + target) != files[target]:
                raise ValueError(f"整数复核程序或数据与投稿包版本不同：{target}")
        tracked = git("ls-tree", "-rz", "--name-only", rev, "lean").decode().split("\0")
        expected = {"anc/" + p for p in tracked if p and (p.endswith(".lean") or
                    Path(p).name in {"lakefile.toml", "lake-manifest.json", "lean-toolchain"} or
                    p in {"lean/README.md", "lean/check.ps1", "lean/critical/README.md"})}
        actual = [p for p in package.namelist() if p.startswith("anc/lean/")]
        if len(actual) != len(expected) or set(actual) != expected:
            raise ValueError("投稿包与该提交的 Lean 文件清单不一致。")
        for name in package.namelist():
            if not name.startswith("anc/lean/"):
                continue
            path = name.removeprefix("anc/")
            if ".." in path.split("/") or "\\" in path:
                raise ValueError("Lean 附件路径不合法。")
            data = package.read(name)
            if data != blob(path):
                raise ValueError(f"投稿包与总仓的形式化源码版本不同：{path}")
            files[path] = data
    files["SOURCE_REVISION"] = (rev + "\n").encode()
    for path, data in sorted(files.items()):
        out = dest / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
    print(f"从 {rev[:12]} 导出了 {len(files)} 个文件。")


if __name__ == "__main__":
    main()
