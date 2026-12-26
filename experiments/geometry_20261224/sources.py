"""核对接收清单。给出原卷目录时逐件比对，不把路径、对话或附件写进工作区。"""
from collections import Counter
from csv import DictReader
from hashlib import sha256
from io import BytesIO, StringIO
from pathlib import Path
import sys
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent
HEADER = "source\tvolume\tbytes\tsha256"
VOLUMES = ["00-目录与校验.zip"]
VOLUMES += [f"01-ABC-history-part{i:02}.zip" for i in range(1, 4)]
VOLUMES += [f"02-B2-NP-research-part{i:02}.zip" for i in range(1, 5)]


def require(ok, message):
    if not ok:
        raise ValueError(message)


def entry_name(z):
    if z.flag_bits & 0x800:
        return z.filename
    for codec in ("utf8", "gb18030"):
        try:
            return z.filename.encode("cp437").decode(codec)
        except UnicodeError:
            pass
    return z.filename


def archive_rows(folder):
    # 先核对八个外层文件，再在内存中按原始清单顺序查找每一项。
    volumes = []
    for name in VOLUMES:
        payload = (folder / name).read_bytes()
        volumes.append((len(payload), sha256(payload).hexdigest()))
    with ZipFile(folder / VOLUMES[0]) as z:
        require(z.testzip() is None, "目录卷校验失败")

        def text(name):
            return z.read(name).decode("utf-8-sig")

        sums = dict(line.split("  ")[::-1] for line in text("SHA256SUMS.txt").splitlines() if line)
        for i, name in enumerate(VOLUMES[1:], 1):
            require(sums.get(name) == volumes[i][1], f"第 {i} 卷摘要不同")
        abc = list(DictReader(StringIO(text("ABC-original-archive-index.csv"))))
        b2 = list(DictReader(StringIO(text("B2-NP-local-evidence-index.csv"))))

    records = {}
    volume_rows = []
    counts = Counter()
    for i, (length, digest) in enumerate(volumes):
        volume_rows.append(f"V{i}\t{i}\t{length}\t{digest}")
        if not i:
            continue
        with ZipFile(folder / VOLUMES[i]) as z:
            for item in z.infolist():
                name = entry_name(item)
                require(name not in records, "分卷内容重名")
                data = z.read(item)
                records[name] = (i, len(data), sha256(data).hexdigest())
                if name.startswith("增量证据/") or i >= 4:
                    with ZipFile(BytesIO(data)) as sub:
                        require(sub.testzip() is None, "内层校验失败")
                        if i >= 4:
                            counts["内层条目"] += len(sub.infolist())
                            counts["内层文件"] += sum(not x.is_dir() for x in sub.infolist())

    def receipt(row, name, code):
        i, length, digest = records.pop(name)
        require((str(length), digest) == (row["bytes"], row["sha256"]), f"{code} 与来源表的字节或摘要不一致")
        return f"{code}\t{i}\t{length}\t{digest}"

    serial = Counter()
    for row in abc:
        name = row["original_entry"]
        if name.startswith("成果证明/") and name.endswith(".md"):
            group = "P"
        elif name.startswith("增量证据/"):
            group = name.split("/")[1]
        else:
            group = "F"
        code = f"{group}-{serial[group]:03}"
        serial[group] += 1
        volume_rows.append(receipt(row, name, code))
    for j, row in enumerate(b2, 1):
        require(int(row["local_index"]) == j, "补充分卷序号不连贯")
        require(VOLUMES[records[row["entry"]][0]] == row["volume"], "补充分卷编号不符")
        volume_rows.append(receipt(row, row["entry"], f"S-{j:04}"))
    require(not records, "存在未登记的分卷文件")
    require(counts == {"内层条目": 17390, "内层文件": 17387}, "补充分卷条目数不符")
    print("已逐件核对八个分卷、728 份增量材料和 833 份补充材料，补充材料内层文件共", counts["内层文件"])
    return [HEADER, *volume_rows]


def inventory(lines):
    require(lines[0] == HEADER, "清单字段不符")
    rows = list(DictReader(lines, delimiter="\t"))
    require(len({row["source"] for row in rows}) == len(rows), "来源编号重名")
    require(all(int(row["bytes"]) >= 0 and len(bytes.fromhex(row["sha256"])) == 32 for row in rows),
            "来源长度或摘要格式错误")
    require(Counter(row["volume"] for row in rows) ==
            {str(i): n + 1 for i, n in enumerate((0, 1, 124, 788, 292, 214, 251, 76))},
            "按卷计数不一致")
    for lo, hi, unique in [(1, 3, 897), (4, 7, 833)]:
        source = [r for r in rows if lo <= int(r["volume"]) <= hi and not r["source"].startswith("V")]
        require(len({r["sha256"] for r in source}) == unique, "去重统计不一致")
    print("接收清单含八个外层摘要、913 个历史条目和 833 个补充条目。")


if __name__ == "__main__":
    stored = (ROOT / "sources.tsv").read_text(encoding="utf-8").splitlines()
    inventory(stored)
    if len(sys.argv) == 2:
        require(stored == archive_rows(Path(sys.argv[1])), "本地分卷与接收清单不符")
    elif len(sys.argv) > 2:
        raise SystemExit("请只传入一个含原始分卷的目录。")
