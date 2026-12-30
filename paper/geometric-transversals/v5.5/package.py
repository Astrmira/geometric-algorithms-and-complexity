"""核对双版编译产物，生成英文源码包和新版页表，并把四个离线包合入详版。"""
import argparse
import io
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from zipfile import ZipFile

import fitz

from concordance import VARIANTS, build_tables, require, table
from examples import run as check_examples
from prepare import HERE, NAME
from supplement import english_source, manifest, normalized, sha, supplement, zipped

ARCHIVES = ("B-Computations.zip", "C-Lean.zip", "D-Research.zip")
ADDED = "E-Supplement.zip"


def inherited(base):
    with fitz.open(base / "geometric-transversals-expanded.pdf") as doc:
        require(set(doc.embfile_names()) == set(ARCHIVES), "旧版附件清单已变化")
        files = {key: doc.embfile_get(key) for key in ARCHIVES}
    for name, raw in files.items():
        with ZipFile(io.BytesIO(raw)) as z:
            require(z.testzip() is None, f"旧版附件有损坏 {name}")
    return files


def offline_targets(rows, packs):
    """检查全部离线路径和历史压缩包里的成员。"""
    names, nested = {}, {}
    for name, raw in packs.items():
        with ZipFile(io.BytesIO(raw)) as z:
            names[name] = set(z.namelist())
    for row in table(rows):
        a, path, member = row["archive"], row["file"], row["member"]
        require(a in names and path in names[a], f"书内链接缺少离线原件 {a}/{path}")
        if not member:
            continue
        if (a, path) not in nested:
            with ZipFile(io.BytesIO(packs[a])) as z:
                with ZipFile(io.BytesIO(z.read(path))) as child:
                    nested[a, path] = set(child.namelist())
        require(member in nested[a, path], f"未找到内部文件 {path}/{member}")


def verify_volume(path, original, archives, tables):
    with fitz.open(path) as doc, fitz.open(original) as base:
        require(len(doc) == len(base), "附件合入改变了正文页数")
        require(set(doc.embfile_names()) == set(archives), "书内附件名不一致")
        require(doc.get_toc() == base.get_toc(), "附件合入改变了章节或定理书签")
        require(doc.resolve_names() == base.resolve_names(), "附件合入改变了书内定位")
        for name, raw in archives.items():
            require(doc.embfile_get(name) == raw, f"书内附件校验有误 {name}")
    with ZipFile(io.BytesIO(archives[ADDED])) as z:
        require(z.testzip() is None, "第四个附件未通过压缩包核对")
        for name, data in tables.items():
            require(z.read("v5.5/" + name) == normalized(data, name), f"页表与附件不符 {name}")
        for line in z.read("v5.5/SHA256SUMS").decode().splitlines():
            stamp, key = line.split("  ", 1)
            require(sha(z.read("v5.5/" + key)) == stamp, f"增补文件摘要错误 {key}")
        members = {}
        for row in table(z.read("v5.5/packets.tsv")):
            archive = "v5.5/" + row["archive_or_path"]
            require(archive in z.namelist(), f"证据入口缺失 {row['id']}")
            if row["entry"]:
                if archive not in members:
                    with ZipFile(io.BytesIO(z.read(archive))) as inner:
                        members[archive] = set(inner.namelist())
                require(row["entry"] in members[archive], f"内档入口缺失 {row['id']} {row['entry']}")
    print("四个附件均已从详版重新读出。页表、命名目标、附件内容与装入前一致。")


def bind(raw_path, path, files):
    shutil.copyfile(raw_path, path)
    with fitz.open(path) as doc:
        require(not doc.embfile_names(), "编译结果已含附件，不能重复装入")
        for name, raw in files.items():
            doc.embfile_add(name, raw, filename=name, ufilename=name, desc=name)
        doc.saveIncr()


def build(repo, compiled, output):
    repo, compiled, output = (p.resolve() for p in (repo, compiled, output))
    base = repo / "paper" / "geometric-transversals"
    require((repo / "docs" / "evidence.tsv").is_file(), "请指定含第五版书稿和证据库的项目目录")
    require(output not in (repo, base, HERE, compiled) and output not in compiled.parents
            and not output.is_relative_to(base) and not output.is_relative_to(HERE),
            "输出目录不能是书稿、仓库或编译目录")
    output.mkdir(parents=True, exist_ok=True)
    origins = [p for p in compiled.rglob("*.tex") if p.name != "probe.tex"]
    for volume in VARIANTS.values():
        pdf = compiled / (volume + ".pdf")
        require(pdf.is_file() and all(p.stat().st_mtime_ns <= pdf.stat().st_mtime_ns for p in origins),
                f"存在未编译的修改，请重新构建 {volume}")
    check_examples(compiled, repo / "experiments" / "frontiers_20261230")
    subprocess.run([sys.executable, "-B", "-X", "utf8", str(compiled / "checks/verify_examples.py")],
                   check=True)
    degree_check = repo / "experiments/handbook_20261223/sharp_surface_degrees_and_multipoint_bounds.py"
    subprocess.run([sys.executable, "-B", "-X", "utf8", str(degree_check)], check=True)
    source = english_source(base, compiled)
    archives = inherited(base)
    tables = build_tables(repo, compiled, archives["D-Research.zip"])
    offline_targets(tables["appendix-links.tsv"], archives)
    archives[ADDED] = supplement(repo, tables, source)
    src = zipped({NAME + "/" + key: raw for key, raw in source.items()})
    main, expanded = (n + ".pdf" for n in VARIANTS.values())

    # 在同一磁盘的新目录中验证，全部通过后才写出已知名称的文件。
    with tempfile.TemporaryDirectory(dir=output, prefix="build-") as tmp:
        work = Path(tmp)
        for name, content in {**tables, NAME + "-source.zip": src, ADDED: archives[ADDED]}.items():
            (work / name).write_bytes(content)
        shutil.copyfile(compiled / main, work / main)
        bind(compiled / expanded, work / expanded, archives)
        verify_volume(work / expanded, compiled / expanded, archives, tables)
        with ZipFile(work / (NAME + "-source.zip")) as original, ZipFile(work / ADDED) as z:
            for key, value in source.items():
                require(original.read(NAME + "/" + key) == z.read("v5.5/source/" + key) == value,
                        f"独立源码和增补卷不一致 {key}")
            for line in source["SHA256SUMS"].decode().splitlines():
                stamp, key = line.split("  ", 1)
                require(sha(source[key]) == stamp, f"源码摘要不符 {key}")
        require((work / main).read_bytes() == (compiled / main).read_bytes(), "主版不一致")
        (work / "SHA256SUMS").write_bytes(manifest({p.name: p.read_bytes() for p in work.iterdir()}))
        for f in work.iterdir():
            dest = output / f.name
            require(not dest.is_symlink() and (not dest.exists() or dest.is_file()),
                    f"输出位置不是普通文件 {dest}")
        for f in sorted(work.iterdir()):
            f.replace(output / f.name)
    print(f"已生成并复核两种篇幅、独立英文源码、离线增补卷和页码表，保存在 {output}")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("compiled", type=Path, help="同一次编译的两版 PDF、辅助文件及合稿源码")
    cli.add_argument("output", type=Path, help="独立产物目录")
    cli.add_argument("--repo", type=Path, default=HERE.parents[2], help="项目根目录")
    args = cli.parse_args()
    build(args.repo, args.compiled, args.output)


if __name__ == "__main__":
    main()
