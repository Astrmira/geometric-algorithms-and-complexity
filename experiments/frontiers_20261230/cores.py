"""核对 C5 的固定坐标，组装分散的证书。加 --run 才执行档内的 Node.js 核验程序。"""
import argparse
import base64
import gzip
import json
import subprocess
import tempfile
from pathlib import Path
from zipfile import ZipFile

from sources import HERE, checked_file, inventory, original, read_json, require, safe, sha

CASES = {
    "A0864": [8193],
    "A0868": [8208, 12288, 49152],
    "A0928": [32772],
    "A0937": [32769],
    "A0940": [32800],
    "A0947": [32770],
    "A0955": [32832],
    "A0961": [36864],
    "A0969": [33792],
    "A0972": [9216],
    "A0980": [40960],
}


def collect(z, tag):
    data = {original(tag, row): checked_file(z, tag, name)
            for name, row in inventory()[tag].items()}
    if "data-archive-manifest.json" in data:
        meta = json.loads(data["data-archive-manifest.json"])
        blob = base64.b64decode(b"".join(data[n].strip() for n in meta["chunks"]), validate=True)
        require(sha(blob) == meta["archive_sha256"], f"压缩包摘要有误 {tag}")
        entries = {item["filename"]: item for item in meta["entries"]}
    elif "archive-01.b64" in data:
        meta = json.loads(data["manifest.json"])
        chunks = sorted(n for n in data if n.startswith("archive-") and n.endswith(".b64"))
        blob = base64.b64decode(b"".join(data[n].strip() for n in chunks), validate=True)
        entries = {item["alias"]: item for item in meta["files"]}
    else:
        return data
    records = json.loads(gzip.decompress(blob))
    require(entries.keys() == records.keys(), f"分片清单与数据不符 {tag}")
    for name, value in records.items():
        raw = value.encode("utf-8")
        require(sha(raw) == entries[name]["sha256"] and len(raw) == entries[name]["bytes"],
                f"内部记录不符 {tag}/{name}")
        # 外层说明经过编辑。核验只使用逐字节一致的程序和数据，不混用两版说明。
        if name != "proof.md":
            require(name not in data or data[name] == raw, f"出现同名冲突 {tag}/{name}")
            data[name] = raw
    return data


def dependencies(z):
    # 把 A0928 引用的早期证书按总账要求的原名放在同一临时目录。
    out = {}
    for tag in ("A0896", "A0914", "A0920", "A0921", "A0926"):
        for name, raw in collect(z, tag).items():
            if tag == "A0896" and name not in ("ordinary-inputs.json", "normalized-root.json"):
                continue
            if tag == "A0926":
                if name == "unknown12/result.json":
                    name = "unknown12-result.json"
                elif name.startswith("split/atlas-"):
                    name = "split-" + name.removeprefix("split/")
                elif name == "split/pair-reg-split-audit-results.json":
                    name = name.removeprefix("split/")
                else:
                    continue
            if (name in {"root.json", "lp-results.json", "normalized-root.json", "ordinary-inputs.json",
                         "lift-lp.js", "physical-qp.js", "joint-replay.js", "single-replay.js",
                         "pair-rebuild-base.js", "pair-conditioned-literals.js",
                         "pair-conditioned-center-regions.js", "pair-reg-audit.js",
                         "pair-reg-audit-results.json", "pair-reg-split-audit-results.json",
                         "unknown12-result.json"}
                    or name.startswith(("physical-chunk-", "pair-physical-prefix-remain-",
                                        "pair-cond-single-", "pair-cond-remain-", "split-atlas-"))):
                if name in out and name in ("normalized-root.json", "ordinary-inputs.json"):
                    # A0920 副本多一个换行。沿用原合并邻域证明 A0896 中的文件。
                    require(json.loads(raw) == json.loads(out[name]), "合并邻域输入不一致")
                    continue
                require(name not in out or out[name] == raw, f"依赖不一致 {tag}/{name}")
                out[name] = raw
    return out


def identify(tag, data, seed):
    if tag == "A0864":
        inputs = [json.loads(data["root-input.json"])]
    elif tag == "A0868":
        inputs = json.loads(data["root-inputs.json"])
    else:
        inputs = [json.loads(data.get("root.json") or data["root-sharded.json"])]
    got = []
    for item in inputs:
        pts = item["P"]
        require(pts == [p for p in seed if p in pts] and len(pts) == 14, f"坐标或顺序不符 {tag}")
        got.append(sum(1 << i for i, p in enumerate(seed) if p not in pts))
    require(got == CASES[tag], f"核心与删点掩码不符 {tag}")


def replay(tag, data):
    entry = ("exact-replay.js" if tag in ("A0864", "A0868") else
             "replay.js" if tag == "A0928" else "global-replay.js")
    ref = json.loads(data["root-native.json" if tag == "A0928" else "results.json"])
    if tag == "A0864":
        ref = dict(ref["R"], duplicate=ref["D"])
    with tempfile.TemporaryDirectory(prefix="c5-") as tmp:
        for name, raw in data.items():
            if name.endswith((".js", ".json", ".txt")):
                require(safe(name) and "/" not in name, f"非法文件名 {name}")
                with (Path(tmp) / name).open("xb") as f:
                    f.write(raw)
        run = subprocess.run(["node", "--permission", "--allow-fs-read=.", entry],
                             cwd=tmp, stdout=subprocess.PIPE, check=True)
    require(json.loads(run.stdout) == ref, f"复算输出不符 {tag}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", action="store_true", help="在临时目录中执行已核对的原始脚本")
    parser.add_argument("--only", choices=list(CASES), help="只复算所选一批。仍会核对全部核心坐标")
    args = parser.parse_args()
    seed = read_json("A0983", "seed.json")["P"]
    source = read_json("A0298", "results.json")["R"]["Pr"]
    require([list(map(int, p)) for p in source] == seed, "母样本与原始证书不符")
    remaining = set(read_json("A0983", "all-120-results.json")["remaining"])
    with ZipFile(HERE / "abc.zip") as z:
        for tag, masks in CASES.items():
            data = collect(z, tag)
            if tag == "A0928":
                data.update(dependencies(z))
            identify(tag, data, seed)
            for mask in masks:
                require(mask in remaining, f"重复或不属例外表的掩码 {mask}")
                remaining.remove(mask)
            if args.run and args.only in (None, tag):
                print(f"正在复算 {tag} 的掩码 {masks}", flush=True)
                replay(tag, data)
                print(f"{tag} 的全部输出与核验记录相符", flush=True)
    require(remaining == {32784}, "尚缺证明的清单不符")
    print("13 个例外核心均已对齐原始坐标。剩余掩码 32784，删除原标号 4 和 15")


if __name__ == "__main__":
    main()
