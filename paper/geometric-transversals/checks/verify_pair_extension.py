"""重算 52 条缺失边、十二点极值 32、十三点极值至多 37 时的十一点界。"""

import argparse
import tempfile

from pair_engine import Tools, options, replace, require


def main():
    args = options(argparse.ArgumentParser(description=__doc__))
    with tempfile.TemporaryDirectory() as directory:
        t = Tools(directory, args.cxx, args.msvc)
        path = "h52-q36-e32-min3/"
        t.build("core", t.read(path + "r11.cpp"))
        # 同时放宽三个子集上界。只在某顶点度为四的时候要求其他点在删去它后至少六度。
        src = replace(t.read(path + "ex11.cpp"), ("29,32,36,41,47", "29,32,37,42,48"),
                      ("if(pc(g[x])==5)for", "if(pc(g[x])==4)for"))
        t.build("extend", src)
        t.post()
        cores, _ = t.run("core")
        require(len(cores.splitlines()) == 940, "十一点核心数不符")
        labels, log = t.run("extend", 1, stdin=cores)
        require(log[-1].split() == "1 940 66897 1169364 10334037 343643 309297 309297".split(),
                ("逐层访问数不符", log[-1]))
        require(len(labels.splitlines()) == 309297, "标号图总数不符")
        survivors, counts = t.run("post", stdin=labels)
        require(not survivors and counts[-1].split() == "309297 222395 12 0 0 0".split(),
                ("仍有候选或同构类计数不符", counts[-1]))
        print("十一点极值至多 28。重算核心 940 个，标号图 309297 个，同构类 222395 个，"
              "闭包后 12 类，奇偶检查后 0 类。")


if __name__ == "__main__":
    main()
