"""枚举至多五个字母的三阶序列，核对笔记 347、348、350 的端位与压缩计数。"""

from collections import Counter
from itertools import combinations
from verify_local_cuttings import check


def sequences(word=(), n=0):
    # 按第一次出现排序，免去同构重标号。加入新尾项时只须检查以它结尾的五次交替。
    if word:
        yield word, n
    for x in range(min(n+1, 5)):
        if word and word[-1] == x:
            continue
        bad = False
        if x < n:
            for y in range(n):
                if x == y:
                    continue
                found = 0
                for c in word:
                    if c == (x if found % 2 == 0 else y):
                        found += 1
                        if found == 4:
                            bad = True
                            break
                if bad:
                    break
        if not bad:
            yield from sequences(word+(x,), max(n, x+1))


def check_word(word, n, totals):
    first = [word.index(x) for x in range(n)]
    last = [len(word)-1-word[::-1].index(x) for x in range(n)]
    marks = set(first+last)
    prev, gaps = {}, []
    for r, x in enumerate(word):
        if x in prev:
            l = prev[x]
            inside = set(word[l+1:r])
            depth = sum(l < j < r for j in marks)
            check(inside and x not in inside and depth > 0, "间隔内没有可用端位")
            gaps.append((l, r, x, sum(1 << y for y in inside), depth))
        prev[x] = r
    for i, j in combinations(range(len(word)+1), 2):
        # 本地字母不可能跨过任一贯穿字母再次出现。
        through = {x for x in range(n) if first[x] < i and last[x] >= j}
        local = mid = 0
        letters = set()
        for x in word[i:j]:
            if x in through:
                mid += 1
            else:
                local += 1
            letters.add(x)
        check(mid-len(through & letters) <= local, "贯穿字母的重复过多")
        check(j-i-len(letters) <= 2*local, "块内间隔总数过多")
        totals["连续子串"] += 1
    for mask in range(1, 1 << n):
        # 统计全部组内丢失间隔，并确认留下的长间隔各开启一个不同的新连续段。
        kept = [x for x in word if mask >> x & 1]
        size = 1+sum(a != b for a, b in zip(kept, kept[1:]))
        missing = []
        paid = 0
        for l, r, x, inner, length in gaps:
            if mask >> x & 1:
                if mask & inner:
                    paid += 1
                else:
                    if missing:
                        check(l >= missing[-1][1], "同组被压掉的间隔交叠")
                    missing.append((l, r, length))
        check(size == paid+mask.bit_count(), "压缩后的面长未按间隔结算")
        check(sum(x[2] for x in missing) <= len(marks), "同组端位负载过大")
        totals["非空限制"] += 1
    # 所有对子各占 1/(n-1)，完整覆盖。将间隔缺额和负载都乘 n-1 后核对。
    if n >= 2:
        paid = residual = 0
        loads = Counter()
        for l, r, x, inner, length in gaps:
            paid += inner.bit_count()
            deficit = n-1-inner.bit_count()
            residual += deficit
            for t in marks:
                if l < t < r:
                    loads[t] += deficit
        check(paid+residual == (len(word)-n)*(n-1), "分数覆盖的缺额错误")
        check(all(2*v <= n*(n-1) for v in loads.values()), "分数覆盖的端位负载过大")
        totals["分数覆盖"] += 1
    totals["间隔"] += len(gaps)
    totals["序列"] += 1
    totals["最长"] = max(totals["最长"], len(word))


def main():
    totals = Counter()
    for word, n in sequences():
        check_word(word, n, totals)
    print("，".join(f"{k} {totals[k]}" for k in sorted(totals)))


if __name__ == "__main__":
    main()
