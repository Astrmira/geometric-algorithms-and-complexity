"""在总仓外生成一个 Zenodo 版本包、同版预览和纯文本元数据。只写本地文件。"""
from __future__ import annotations

import argparse
import csv
from html import unescape
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import unquote
import zipfile

import fitz

from archive_source import (BASE, EDITED, HERE, PDF, REL, ROOT, SLUG, STEM, VERSION, catalog,
                            materialize, put, read, require, sha, validate_previous, write_json)
from guides import write_guides, fields
from site_book import generate


def run(command, cwd, log, env=None):
    p = subprocess.run(command, cwd=cwd, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    put(log, p.stdout)
    require(p.returncode == 0, f"运行失败，日志见 {log}\n{p.stdout.decode('utf8','replace')[-640:]}")


def typeset(dst, job, cached):
    work = job / "typeset"
    work.mkdir(exist_ok=False)
    command = ["tectonic", "--keep-logs", "--keep-intermediates", "--outdir", str(work)]
    if cached:
        command += ["--only-cached"]
    run(command + [STEM + ".tex"],dst/REL,job/"typeset.log",dict(os.environ,SOURCE_DATE_EPOCH="1797180000"))
    put(dst/PDF, (work/(STEM+".pdf")).read_bytes())


def book_checks(dst, job):
    aux = read(job/"typeset"/(STEM+".aux"))
    log = read(job/"typeset"/(STEM+".log"))
    require(aux.count(r"\bibcite") == 51 and not re.search(
        r"Missing character:|There were undefined (?:references|citations)|multiply defined labels",log,re.I),
        "书目或交叉引用检查未通过")
    with fitz.open(dst/PDF) as doc:
        toc = doc.get_toc()
        require(len(doc) == 171 and doc.metadata["author"]=="Xu Cao, Wenxuan Xiao, Wenrui Zhao",
                "文档页数或署名有变化")
        text = [pg.get_text() for pg in doc]
        require(all(token not in "\n".join(text) for token in ("??","Note 129","Note 130","Note 131")),
                "不应出现待定引用或另稿指针")
        require(not any("github.com/Astrmira/geometric-" in a.get("uri","")
                        for page in doc for a in page.get_links()), "仍有外部仓库依赖")
    ref = subprocess.check_output(["git","show",BASE+":"+PDF],cwd=ROOT)
    with fitz.open(stream=ref,filetype="pdf") as old:
        a, b = [next(p-1 for level,title,p in toc if level==2 and title.startswith(s))
                for s in ("1 One incidence", "What remains open")]
        require(all(text[i] == old[i].get_text() for i in range(a,b)), "编号章节内容出现差异")
    return aux,toc


def validate_files(dst):
    cache = {}
    for f in dst.rglob("*"):
        if not f.is_file():
            continue
        name = f.relative_to(dst).as_posix()
        require(not f.is_symlink() and not any(s in name for s in (".git/",".lake/","__pycache__/","../")),
                f"归档路径非法 {name}")
        if f.suffix in (".html",".md",".tex",".tsv",".txt",".json",".lean",".py",".cpp"):
            s=read(f)
            require(not re.search(r"(?:[A-Z]:[\\/]Users[\\/]|github\.com/Astrmira/geometric-algorithms-and-complexity|"
                                  r"129_uniform_ellipse|130_uniform_dual|136_exact_algorithm_plan|132_research_frontiers)",s),
                    f"归档中存在本地或未选材料的指针 {name}")
        if f.suffix in (".html",".md"):
            cache[f.resolve()] = s
    require(len([q for q in cache if q.suffix==".html"])==108,"阅读文件数量异常")
    links = 0
    for file, s in cache.items():
        html = file.suffix==".html"
        refs = re.findall(r'(?:href|src)="([^"]+)"',s) if html else re.findall(r"\]\(([^)]+)\)",s)
        for ref in refs:
            if ref.startswith(("https://","http://","mailto:")):
                continue
            parts = unescape(ref).split("#",1)
            p = (file.parent/unquote(parts[0])).resolve() if parts[0] else file
            require(p.is_relative_to(dst.resolve()) and p.exists(),f"本地文件定位失败 {file.name} {ref}")
            if len(parts)>1:
                key=unquote(parts[1])
                if p.suffix==".html":
                    require(f'id="{key}"' in cache[p],f"定位编号缺失 {ref}")
                elif p.suffix==".pdf":
                    require(re.fullmatch(r"page=\d+",key) and 0<int(key[5:])<=171,f"页码有误 {ref}")
                elif re.fullmatch(r"L\d+",key):
                    require(0<int(key[1:])<=len(read(p).splitlines()), f"行号越界 {ref}")
            links+=1
    return links


def populate(dst, job, cache, data):
    raw, by_ch, record = data
    aux,toc=book_checks(dst,job)
    generate(dst,aux,toc,raw,by_ch,cache)
    write_guides(dst,record)
    names = sorted(f.relative_to(dst).as_posix() for f in dst.rglob("*") if f.is_file() and f.name!="SHA256SUMS")
    require(len(names)==921, f"归档文件总数变化 {len(names)}")
    put(dst/"SHA256SUMS","".join(f"{sha((dst/n).read_bytes())}  {n}\n" for n in names))
    links=validate_files(dst)
    print(f"已核对 19 章文本、51 个文献条目、{links} 个本地定位及 {len(names)} 个文件散列。",flush=True)
    run([sys.executable,"-X","utf8","-B","reproduce.py","--hashes","--run","N43","E11"],
        dst,job/"replay.log")
    return names + ["SHA256SUMS"]


def ship(dst, stage, job, names):
    archive = job / f"geometric-algorithms-and-complexity-{VERSION}.zip"
    with zipfile.ZipFile(archive,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for n in sorted(names):
            info = zipfile.ZipInfo(SLUG+"/"+n,(2026,12,14,0,0,0))
            info.create_system=3
            info.external_attr = 0o100644 << 16
            z.writestr(info,(dst/n).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    with zipfile.ZipFile(archive) as z:
        require(z.testzip() is None and len(z.namelist())==len(names),"压缩包完整性异常")
        require(all(z.read(SLUG+"/"+n)==(dst/n).read_bytes() for n in names),"打包后的文件与输入不符")
    digest=sha(archive.read_bytes())
    folder=stage/"upload"
    folder.mkdir(exist_ok=True)
    target=folder/archive.name
    require(all(f==target for f in folder.iterdir()),"上传目录中存在其他文件，请改用新目录。")
    require(not target.exists() or digest==sha(target.read_bytes()),"目标文件已有不同内容，请改用新目录。")
    if not target.exists():
        os.replace(archive,target)
    put(stage/"preview"/"Geometric-Transversals-2026-12-14.pdf",(dst/PDF).read_bytes())
    fields(stage, target.name, digest)
    print(f"单一归档包已生成 {target}\n文件数 {len(names)}，字节数 {target.stat().st_size}\nSHA-256 {digest}")
    return target


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--out",type=Path,required=True,help="总仓外的本次归档目录")
    cli.add_argument("--previous",type=Path,help="核对首版 ZIP 与历史索引")
    cli.add_argument("--only-cached",action="store_true",help="只使用已缓存的 TeX 资源")
    args=cli.parse_args()
    stage=args.out.resolve()
    require(not stage.is_relative_to(ROOT),"请将构建文件放在总仓外")
    if args.previous:
        validate_previous(args.previous.resolve())
    work=stage/"work"
    work.mkdir(parents=True,exist_ok=True)
    job=Path(tempfile.mkdtemp(prefix="build-",dir=work))
    print(f"独立构建目录 {job}",flush=True)
    run([sys.executable,"-X","utf8","-B","docs/catalog.py"],ROOT,job/"catalog.log")
    dst=job/SLUG
    data=materialize(dst)
    typeset(dst,job,args.only_cached)
    names=populate(dst,job,work/"cache",data)
    ship(dst,stage,job,names)


if __name__=="__main__":
    main()
