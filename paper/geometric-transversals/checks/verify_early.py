"""重放首批归档中与几何推导配套的 110 个独立核验。图枚举沿用专门的证书程序。"""

import argparse
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory

from followup_sources import ROOT, changed, load, require


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--jobs", type=int, default=2, help="同时重放的程序数")
    args = parser.parse_args()
    require(args.jobs > 0, "并发进程数须为正")
    archive = load()
    delta = changed()
    programs = sorted(
        p for p in archive if p not in delta and p.endswith(".py")
        and p.startswith(("a4-", "c1-", "c2-", "c3-", "c4-", "c6-", "cubic-envelope-words/"))
    )
    require(len(programs) == 110, "早期核验清单数量不符")

    def run(name):
        path = PurePosixPath(name)
        folder = str(path.parent)
        with TemporaryDirectory(prefix="geo-earlier-") as tmp:
            for entry, content in archive.items():
                relative = PurePosixPath(entry)
                if relative.parent == path.parent:
                    (Path(tmp) / relative.name).write_bytes(content)
            argv = [sys.executable, "-I", "-B", "-X", "utf8", path.name]
            if folder == "c1-contact-dictionary":
                argv.append(str(ROOT / "experiments" / "verify_congruent_balls.py"))
            result = subprocess.run(argv, cwd=tmp, timeout=1800, capture_output=True)
            require(result.returncode == 0, (name, result.stderr[-700:]))
            if path.name == "archive_check.py":
                # 原记录第二行调用仓库外层的额外示例，此处只比较程序独立运行的第一行。
                expected = archive[folder + "/ARCHIVE.txt"].splitlines()[:1]
            elif folder == "cubic-envelope-words":
                # 这份早期归档只带断言，没有另附预期输出。
                require(result.stdout.startswith(b"Verified: all six"), name)
                return "断言"
            elif folder + "/RESULTS.json" in archive:
                require(json.loads(result.stdout) == json.loads(archive[folder + "/RESULTS.json"]), name)
                return "结构化输出"
            else:
                expected = archive[folder + "/CHECK.txt"].splitlines()
            require(result.stdout.splitlines() == expected, (name, result.stdout[-300:], expected[-2:]))
            return "第一行" if path.name == "archive_check.py" else "文本输出"

    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        jobs = [(name, pool.submit(run, name)) for name in programs]
    counts = {}
    for name, job in jobs:
        if job.exception():
            print("重放不一致", name, job.exception(), flush=True)
        else:
            counts[job.result()] = counts.get(job.result(), 0) + 1
    require(sum(counts.values()) == len(jobs), "有程序未通过重放")
    print("早期几何核验全部通过", counts)


if __name__ == "__main__":
    main()
