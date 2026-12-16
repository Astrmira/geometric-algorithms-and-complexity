"""用切口两侧的二阶投影独立排除 24、25 字母的极端候选，并复核几何下界。"""
from collections import Counter
from itertools import combinations, groupby
from pathlib import Path
from zipfile import ZipFile
import json

ARCHIVE = Path(__file__).with_name("frontiers-bdcb7db.zip")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def compress(w):
    return tuple(x for x, _ in groupby(w))


def verify_word(w):
    """只根据原始词逐对检查禁形，并逐个切口核对计数。"""
    labels = set(w)
    require(len(compress(w)) == len(w), "相邻字母重复")
    for x, y in combinations(labels, 2):
        require(len(compress(c for c in w if c in (x, y))) <= 4, "存在五项交替")
    for x in labels:
        loss = len(w) - len(compress(c for c in w if c != x))
        centers = [i for i in range(1, len(w)-1) if w[i] == x and w[i-1] == w[i+1]]
        require(loss == w.count(x) + len(centers), "删字损失不符")
        require(all(i in (w.index(x), len(w)-1-w[::-1].index(x)) for i in centers),
                "中间出现被相同字母夹住")
    for i in range(1, len(w)):
        sides = w[:i], w[i:]
        live = set(sides[0]) & set(sides[1])
        if live:
            for half in sides:
                sub = [x for x in half if x in live]
                require(len(compress(sub)) <= 2*len(live)-1, "切口投影超过二阶极值")
                require(len(sub)-len(compress(sub)) <= len(set(half)-live),
                        "切口压缩损失超限")


def candidates(n, base, excess):
    """按首次出现顺序命名。额外一次留到需要时才指定为末字母。"""
    total = n*base + 2 + excess
    stats = Counter()
    accepted = set()

    # 仅在多出一次时，允许相应字母的首次或末次出现不受夹逼。
    for special in range(n) if excess else [-1]:
        quota = [base+(x == 0)+(x == special) for x in range(n)]
        for waive_first in ([True, False] if excess else [False]):
            pos = [[] for _ in range(n)]
            word = []

            def visit(used, final, force):
                step = len(word)
                stats[step] += 1
                if step == total:
                    require(used == n and word[-1] == final, "终点或字母数错误")
                    accepted.add(tuple(word))
                    return
                live = [x for x in range(used) if len(pos[x]) < quota[x]+(x == final)]
                r = len(live)
                if r:
                    seen = sum(len(pos[x]) for x in live)
                    future = sum(quota[x]+(x == final) for x in live) - seen
                    # 末字母未指定时，future 只会低估待填次数。
                    if seen > 2*r-1+(used-r) or future > 2*r-1+(n-used):
                        return
                options = live + ([used] if used < n else [])
                if force is not None:
                    options = [force] if force in options else []
                for x in options:
                    if word and word[-1] == x:
                        continue
                    born = x == used
                    if not born and any(y < x and pos[y][-1] > pos[x][-1] for y in live):
                        # y 的首次、x 的首次、最近的 y、本步 x 和未来 y 形成禁形。
                        continue
                    pos[x].append(step)
                    word.append(x)
                    # 当且仅当恰好填满基本次数时，才可能保留最后一次出现。
                    choices = [final]
                    if final is None and len(pos[x]) == quota[x]:
                        choices.append(x)
                    for end in choices:
                        closing = len(pos[x]) == quota[x]+(x == end)
                        if closing and (x == end) != (step+1 == total):
                            continue
                        left = born and step > 0 and not (x == special and waive_first)
                        right = closing and step+1 < total and not (x == special and not waive_first)
                        visit(used+born, end, word[-2] if left or right else None)
                    word.pop()
                    pos[x].pop()

            visit(0, None, None)
    for w in accepted:
        verify_word(w)
    return accepted, stats


def small_control():
    """从原始的五项交替定义出发，不使用新剪枝，穷举小字母表。"""
    for n, base, extra in [(2, 1, 0), (3, 2, 0), (4, 2, 1), (5, 2, 1)]:
        length = base*n+2+extra
        found = set()

        def grow(w):
            if len(w) == length:
                if len(set(w)) == n:
                    verify_word(w)
                    if all(length-len(compress(b for b in w if b != a)) >= base+2
                           for a in set(w)):
                        found.add(w)
                return
            for x in range(min(n, len(set(w))+1)):
                if w and w[-1] == x:
                    continue
                child = w+(x,)
                if all(len(compress(z for z in child if z == x or z == y)) <= 4
                       for y in set(w) if y != x):
                    grow(child)

        grow(())
        require(candidates(n, base, extra)[0] == found, "小字母表与直接枚举不一致")
        print(f"{n} 字母、{length} 段的逐词对照通过，保留 {len(found)} 份", flush=True)


def geometric_control():
    with ZipFile(ARCHIVE) as z:
        cases = json.loads(z.read("cubic-extrema-twenty-three-twenty-four/WITNESSES.json"))["cases"]
    require([row["n"] for row in cases] == [23, 24, 25], "原始证书的标签数错误")
    for case, goal in zip(cases, [115, 121, 127]):
        n = case["n"]
        times, den, polynomials = case["times"], case["time_den"], case["coefficients"]
        require(len(times) == goal and den > 0 and len(polynomials) == n and
                all(x < y for x, y in zip(times, times[1:])), "探针未按要求排列")
        winners = []
        for t in times:
            vals = [a*t**3+b*t*t*den+c*t*den**2+d*den**3 for a, b, c, d in polynomials]
            require(vals.count(max(vals)) == 1, "探针出现并列")
            winners.append(vals.index(max(vals)))
        require(len(set(winners)) == n and
                "".join(chr(65+x) for x in winners) == case["word"], "获胜词错误")
        verify_word(winners)
        print(f"{n} 字母的 {goal} 段下界通过全部整数比较和切口核验", flush=True)


def main():
    small_control()
    geometric_control()
    prev = 109
    for n, lower in [(23, 115), (24, 121), (25, 127)]:
        upper = n*prev//(n-1)+2
        if n == 23:
            require(upper == lower, "二十三字母的递推错误")
        else:
            require(upper == lower+1 and upper-prev == 7, "删字损失的参数错误")
            extra = upper-5*n-2
            require(extra in (0, 1), "例外次数错误")
            survivors, stats = candidates(n, 5, extra)
            require(not survivors, "存在尚未排除的候选")
            print(f"{n} 字母的 {upper} 段搜索访问 {sum(stats.values())} 个前缀，"
                  f"最深 {max(stats)}，无可行词", flush=True)
        prev = lower


if __name__ == "__main__":
    main()
