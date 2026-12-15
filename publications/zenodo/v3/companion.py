"""由第三版完整归档生成独立下载两份 PDF 的资料包。保留所有研究文件原字节。"""
from __future__ import annotations

import argparse
from hashlib import md5, sha256
from io import BytesIO
import lzma
from pathlib import Path
import re
import tarfile
from zipfile import ZipFile

from assemble import PDFS, require

DOI = "10.5281/zenodo.25242533"
RECORD = "https://zenodo.org/records/25242533"
ZIP = "Geometric-Transversals-v3-Materials.zip"
MATERIALS = ZIP.removesuffix(".zip") + ".tar.xz"
GUIDES = ["index.html", "programs.html", "evidence.html", "evidence-zh.html"]


def digest(data):
    return sha256(data).hexdigest()


def sums(files):
    return "".join(f"{digest(files[k])}  {k}\n" for k in sorted(files)).encode()


def page(source, names):
    def link(m):
        path, suffix = m[1], m[2] or ""
        if path in PDFS:
            return 'href="' + RECORD + '/files/' + PDFS[path] + suffix + '"'
        require(path in names, f"入口缺失 {path}")
        return 'href="' + ("" if path in GUIDES else "offline/") + path + suffix + '"'
    html = re.sub(r'href="([^"#]+)(#[^"]*)?"', link, source.decode("utf-8"))
    note = ('<p>PDF links open the separate Zenodo files. See <a href="README.md">README.md</a> '
            'for offline reading. · 两份 PDF 单独下载，离线阅读方法见 <a href="README.md">说明</a>。</p>')
    return html.replace("</h1>", "</h1>" + note, 1).encode()


def produce(original, out):
    src = original / "upload"
    with ZipFile(src / ZIP) as z:
        require(len(z.namelist()) == len(set(z.namelist())) == 2842, "完整包文件数错误")
        whole = {k: z.read(k) for k in z.namelist()}
    require(sums({k: v for k, v in whole.items() if k != "SHA256SUMS"}) == whole["SHA256SUMS"],
            "完整包清单未通过")
    for name, pdf in PDFS.items():
        require(whole[name] == (src / pdf).read_bytes(), f"PDF 版本不匹配 {name}")
    require(not out.exists(), "请使用尚不存在的输出目录")
    upload = out / "upload"
    upload.mkdir(parents=True)
    files = {"offline/" + k: v for k, v in whole.items() if k not in PDFS}
    for guide in GUIDES:
        files[guide] = page(whole[guide], whole)
    files["assemble.py"] = Path(__file__).with_name("assemble.py").read_bytes().replace(b"\r\n", b"\n")
    files["CITATION.cff"] = whole["CITATION.cff"] + f'doi: "{DOI}"\n'.encode()
    files["LICENSE.md"] = whole["LICENSE.md"].replace(b"](lean/", b"](offline/lean/")
    files["README.md"] = (whole["README.md"].decode().splitlines()[0] + f"""

Xu Cao · Wenxuan Xiao · Wenrui Zhao · [Zenodo v3](https://doi.org/{DOI})

Open [index.html](index.html) for the book, bilingual evidence guide and verification programs.
PDF links in the top-level guides open the two editions hosted on Zenodo.
All sources, proofs, certificates and programs are in [offline/](offline/).
To verify the extracted materials alone, run the first command below.
To read the entire book offline, download both PDFs with their original names, run the second
command with the directory containing those PDFs and open [offline/index.html](offline/index.html).
The helper uses Python 3.11 or later, checks both files before copying and makes no network requests.

~~~text
python -X utf8 -B assemble.py
python -X utf8 -B assemble.py --pdf-dir "PATH_TO_THE_TWO_PDFS"
~~~

Alternatively, copy the downloaded files by hand to the following locations.
Run the reproduction commands in [offline/README.md](offline/README.md) from the offline directory
after adding the PDFs. The full manifest there includes the two original PDFs.

""" + "".join(f"- [{name}]({RECORD}/files/{name}) → `offline/{path}`\n"
              for path, name in PDFS.items()) + """
## 中文说明

解压后打开 [index.html](index.html)。根目录导读中的 PDF 链接指向 Zenodo 上的主版和完整版。
全部研究文件在 [offline/](offline/) 下。第一条命令可单独验证本资料包。
离线阅读时，另下载两份 PDF，保留文件名，执行第二条命令并把引号内的路径换成 PDF 所在目录。
也可按上表手动放置。随后打开 [offline/index.html](offline/index.html)，在 offline 目录下按
[复核说明](offline/README.md)执行完整校验。辅助程序仅在本地核对和复制文件，不会覆盖已有文件。
""").encode()
    files["SHA256SUMS"] = sums(files)
    # 固定顺序、时间和权限，归档内不写操作系统用户信息。
    with tarfile.open(upload / MATERIALS, "w:xz", preset=7 | lzma.PRESET_EXTREME,
                      format=tarfile.PAX_FORMAT) as tar:
        for name, raw in sorted(files.items()):
            info = tarfile.TarInfo(name)
            info.size = len(raw)
            info.mtime = 1797292800
            info.mode = 0o644
            tar.addfile(info, BytesIO(raw))
    with tarfile.open(upload / MATERIALS) as tar:
        entries = tar.getmembers()
        require(sorted(files) == [item.name for item in entries], "文件清单不一致")
        for item in entries:
            require(item.isfile() and tar.extractfile(item).read() == files[item.name],
                    f"内容变化 {item.name}")
    for k, name in PDFS.items():
        (upload / name).write_bytes(whole[k])
    desc = (original / "Description.txt").read_text("utf-8")
    require(desc.count("The materials ZIP includes both PDFs, TeX") == 1, "存档说明有变")
    (out / "Description.txt").write_bytes(desc.replace(
        "The materials ZIP includes both PDFs, TeX", "The two PDFs are available separately. The materials archive (tar.xz) includes TeX").encode())
    (out / "Zenodo-fields.txt").write_bytes((original / "Zenodo-fields.txt").read_bytes())
    (out / "SHA256SUMS").write_bytes(sums({p.name: p.read_bytes() for p in upload.iterdir()}))
    print(f"资料包共 {len(files)} 项，原包除两份 PDF 外的 {len(whole)-2} 项均逐字节保留。")
    for p in sorted(upload.iterdir()):
        data = p.read_bytes()
        print(f"{p.name}，{len(data)} 字节，MD5 为 {md5(data).hexdigest()}，SHA-256 为 {digest(data)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--original", required=True, type=Path, help="完整构建目录")
    parser.add_argument("--out", required=True, type=Path, help="新目录")
    args = parser.parse_args()
    produce(args.original, args.out)
