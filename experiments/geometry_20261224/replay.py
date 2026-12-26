"""在独立进程复算本目录的有限证书，逐行比对保存的结论。"""
from hashlib import sha256
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
CHECKS = ("ports", "seven", "tangent", "length", "tubes", "tables",
          "phases", "bonds", "wheels", "lifts", "profiles")


def verify_data():
    files = {}
    for line in (ROOT / "certificates.sha256").read_text(encoding="utf-8").splitlines():
        digest, name = line.split("  ")
        if name in files or Path(name).name != name:
            raise ValueError("证书清单不是互异文件名")
        files[name] = digest
    folder = ROOT / "certificates"
    if set(files) != {p.name for p in folder.glob("*.json")} or len(files) != 7:
        raise ValueError("证书清单与数据不一致")
    for name, digest in files.items():
        if sha256((folder / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"证书摘要不符，文件为 {name}")


def main():
    verify_data()
    requested = sys.argv[1:] or list(CHECKS)
    if not set(requested) <= set(CHECKS):
        raise SystemExit("可选复算项有 " + "、".join(CHECKS))
    env = dict(os.environ, PYTHONHASHSEED="0")
    env.pop("PYTHONOPTIMIZE", None)
    for key in requested:
        print("正在复算", key, flush=True)
        result = subprocess.run(
            [sys.executable, "-B", "-X", "utf8", f"verify_{key}.py"],
            cwd=ROOT, stdout=subprocess.PIPE, env=env, check=True, encoding="utf-8"
        )
        saved = (ROOT / f"output_{key}.txt").read_text(encoding="utf-8")
        if result.stdout.splitlines() != saved.splitlines():
            print(result.stdout)
            raise ValueError(f"{key} 的输出与复算记录不一致")
    print(f"七份证书摘要正确，{len(requested)} 项复算结果与存档逐行相符。")


if __name__ == "__main__":
    main()
