"""用整数逐词核对等距采样的正例和两组不可行证书。"""
import json
import lzma
from itertools import combinations, groupby
from pathlib import Path

HERE = Path(__file__).resolve().parent


def check(ok, message):
    if not ok:
        raise ValueError(message)


def words(n):
    # 最近出现顺序决定哪些二字母投影会增加一段。每对字母首次相遇时已有两段。
    runs = [[0] * n for _ in range(n)]
    alphabet = "0123456789"

    def extend(word, recent):
        used = len(recent)
        if used == n and (n < 6 or len(word) >= 19):
            yield word
        for x in range(min(used + 1, n)):
            if recent and recent[0] == x:
                continue
            if x == used:
                for y in recent:
                    runs[x][y] = runs[y][x] = 2
                yield from extend(word + alphabet[x], (x,) + recent)
                continue
            i = recent.index(x)
            newer = recent[:i]
            if any(runs[x][y] == 4 for y in newer):
                continue
            for y in newer:
                runs[x][y] += 1
                runs[y][x] += 1
            yield from extend(word + alphabet[x], (x,) + newer + recent[i + 1:])
            for y in newer:
                runs[x][y] -= 1
                runs[y][x] -= 1

    yield from extend("", ())


def compare(word, polys, times):
    check(len(polys) == len(set(word)) and all(len(p) == 4 for p in polys),
          "多项式数目或次数不符")
    check(len(word) == len(times), "缺少采样时刻")
    total = 0
    for x, t in zip(word, times):
        values = [a + t * (b + t * (c + t * d)) for a, b, c, d in polys]
        for j, value in enumerate(values):
            if j != x:
                check(values[x] > value, f"严格胜出条件失败，词 {word}，时刻 {t}")
                total += 1
    return total


def exhaustive():
    total = 0
    with lzma.open(HERE / "words.xz", "rt", encoding="ascii") as rows:
        for n, target in enumerate((3, 27, 525, 17421, 11418), start=2):
            count = 0
            for w in words(n):
                fields = rows.readline().split()
                check(len(fields) == 1 + 4 * (n - 1) and fields[0] == w, f"等距采样缺少词 {w}")
                coeff = list(map(int, fields[1:]))
                polys = [[0] * 4] + [coeff[i:i + 4] for i in range(0, len(coeff), 4)]
                total += compare(tuple(map(int, w)), polys, range(1 - len(w), len(w), 2))
                count += 1
            check(count == target, "规范词数量不符")
            print(f"{n} 字母已核对 {count} 个规范词" + ("，限长度至少 19" if n == 6 else ""))
        check(not rows.read(), "证书含多余的词")
    check(total == 1924117, "严格比较次数不符")
    print(f"所有 {total} 个整数差均为正")


def obstructions():
    pairs = json.loads((HERE / "obstructions.json").read_text("utf-8"))
    for key, n, expected in [("five", 5, "ABCADACEBECDE"), ("six", 6, "ABCADACEBFBFECDE")]:
        cert = pairs[key]
        w, t = cert["word"], cert["times"]
        check(w == expected and len(set(w)) == n and all(x != y for x, y in zip(w, w[1:])),
              "反例词不合法")
        for a, b in combinations(sorted(set(w)), 2):
            parts = groupby(x for x in w if x in (a, b))
            check(sum(1 for _ in parts) <= 4, "反例含长度五的禁止交错")
        check(len(t) == 13 and all(i < j for i, j in zip(t, t[1:])), "时刻表不严格递增")
        # 六字母证书使用全等距表的一部分行，五字母证书使用给定的非等距时刻。
        labels = [ord(x) - ord("A") for x in w]
        if n == 6:
            check(t[0] >= 0 and t[-1] < len(w), "等距表下标越界")
            require_winners = [labels[i] for i in t]
        else:
            require_winners = labels
            compare(labels, cert["polynomials"], range(-6, 7))
        sums = [[0] * 4 for _ in range(n)]
        check(len(cert["relations"]) == 17, "线性组合长度不符")
        for i, x, y, weight in cert["relations"]:
            check(0 <= i < len(t) and x == require_winners[i] and x != y
                  and 0 <= y < n and weight > 0, "线性组合行不合法")
            for d in range(4):
                sums[x][d] += weight * t[i]**d
                sums[y][d] -= weight * t[i]**d
        check(not any(map(any, sums)), "正权矩条件不满足")
        print(f"{n} 字母反例通过，17 个严格不等式的正权和恒为零")


if __name__ == "__main__":
    obstructions()
    exhaustive()
