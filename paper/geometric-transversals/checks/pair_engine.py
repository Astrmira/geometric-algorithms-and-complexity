"""仅从通过摘要核验的固定源包构造十六点复算程序。"""

import re
import subprocess
from pathlib import Path

from followup_sources import load, require


class Tools:
    def __init__(self, directory, compiler, msvc=False):
        self.source = load()
        self.root = Path(directory).resolve()
        self.compiler = compiler or ("clang-cl" if msvc else "g++")
        self.msvc = msvc
        for filename in ("base.cpp", "guard.hpp"):
            self.copy("h55-k4-exterior32/" + filename, filename)
        self.copy("h54-eight-site-one-clique/shell.hpp", "shell.hpp")
        self.copy("h53-mid32/color.hpp", "color.hpp")

    def read(self, name):
        return self.source["c5-" + name].decode("utf-8")

    def copy(self, name, dst):
        (self.root / dst).write_bytes(self.source["c5-" + name])

    def build(self, tag, text):
        src = self.root / (tag + ".cpp")
        exe = self.root / (tag + ".exe")
        if self.msvc:
            # MSVC 标准库不带 GNU 的两个位集扫描扩展，仍依次访问同一批置位下标。
            text = re.sub(
                r"for\(int j=cand\._Find_first\(\);j<(\d+)&&j<=l;j=cand\._Find_next\(j\)\)\{",
                r"for(int j=0;j<\1&&j<=l;j++){if(!cand[j])continue;", text)
            require("_Find_" not in text, tag)
            src.write_text("#include <string>\n" + text, encoding="utf-8")
            obj = self.root / (tag + ".obj")
            cmd = [self.compiler, "--driver-mode=cl", "--target=x86_64-pc-windows-msvc",
                   "/nologo", "/EHsc", "/std:c++17", "/O2", "/arch:AVX2", "/MT",
                   "/D_CRT_SECURE_NO_WARNINGS", "-Wno-unqualified-std-cast-call",
                   "/c", str(src), "/Fo" + str(obj)]
            subprocess.run(cmd, cwd=self.root, check=True)
            cmd = ["link.exe", "/NOLOGO", "/STACK:16777216", "/OUT:" + str(exe), str(obj)]
        else:
            src.write_text(text, encoding="utf-8")
            cmd = [self.compiler, "-std=c++17", "-O3", "-march=native", str(src), "-o", str(exe)]
        subprocess.run(cmd, cwd=self.root, check=True)

    def post_source(self):
        text = self.read("h54-tight33/gf.cpp")
        text = re.sub(r"(?ms)^bool iso\(.*?^L tag\(.*?\n", '#include "color.hpp"\n', text)
        text = re.sub(r"(?m)^ init\(17\);.*\n", "", text)
        text = replace(text, ("if(!caps(g,16))continue;cs[4]++;", "cs[4]++;"))
        require("caps(g,16)" not in text and "init(17)" not in text, "仍有专用条件")
        return text

    def post(self, export=False):
        src = self.post_source()
        self.build("post", src)
        if export:
            text = re.sub(
                r'(?m)^  cout<<"SURVIVOR".*$',
                '  for(int i=0;i<16;i++)for(int j=0;j<i;j++)for(int s=F[i][j];s;s&=s-1)'
                'cout<<((1<<i)|(1<<j)|(s&-s))<<" ";cout<<endl;', src)
            require(text != src, "导出强制三元组的替换失败")
            self.build("export", text)
            self.build("cell", self.read("h56-four-packing-star/cell.cpp"))
            split = self.read("h52-binary-split/split.py").replace("i+16)", "i)")
            (self.root / "split.py").write_text(split, encoding="utf-8")

    def run(self, name, *args, stdin=b""):
        proc = subprocess.run([str(self.root / (name + ".exe")), *map(str, args)],
                              cwd=self.root, input=stdin, capture_output=True, check=True)
        return proc.stdout.replace(b"\r\n", b"\n"), proc.stderr.decode("utf8").splitlines()


def replace(text, *changes):
    for a, b in changes:
        require(text.count(a) == 1, ("原始程序不符", a))
        text = text.replace(a, b)
    return text


def options(parser):
    parser.add_argument("--cxx", help="编译器路径，默认使用 g++，MSVC 模式默认用 clang-cl")
    parser.add_argument("--msvc", action="store_true", help="在已设置 MSVC 环境的 Windows 终端使用 LLVM")
    return parser.parse_args()
