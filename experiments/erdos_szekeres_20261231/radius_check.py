"""把实际路径与全部有序解代入半径公式。核对不能去掉的捷径条件。"""

from itertools import combinations
from math import comb
from bin_paths import above, drop
from odd_cycle import starts, solutions, relation, ordered, NEAR, NEAR_WORD
from level_cost import local
from radius import make
from verify_shortcuts import require

PLAIN = [
    (0, 0, 0),
    (1, 0, 0),
    (1, 1, 0),
    (1, 1, 1),
    (2, 0, 0),
    (2, 1, 0),
    (3, 0, 0),
    (2, 2, 0),
    (2, 2, 2),
    (4, 0, 0),
    (3, 1, 1),
    (3, 2, 0),
    (3, 2, 1),
    (4, 1, 0),
    (4, 2, 1),
    (4, 3, 1),
    (5, 3, 1),
    (5, 4, 0),
    (5, 5, 0),
    (3, 3, 2),
    (3, 3, 3),
    (4, 3, 2),
    (4, 3, 3),
    (4, 4, 2),
    (4, 4, 3),
    (4, 4, 4),
    (5, 2, 2),
    (5, 3, 2),
    (5, 3, 3),
    (5, 4, 2),
    (5, 4, 3),
    (5, 4, 4),
    (5, 5, 2),
    (5, 5, 3),
    (5, 5, 4),
    (5, 5, 5),
]
PLAIN_WORD = (
    "111111111111111111111111111111111112211111111111111111111111111111111311"
    "111111111111111111111111111111111111111111111111111111111111112122111111"
    "111122111111111111111123111111111122111111111111111221222111111222222211"
    "111111113111311111122111111111111111111111111122111111111111111222222111"
    "222222221111111112212211122222221111111111313211122222221111111111111111"
    "232322211111111112221122222222111111111211122232223111111111111333322231"
    "111111112233332223332222222233333333333332222333333333333333333111111111"
    "111111111111111111111322211111111112221111111111331111111111311111111111"
    "111111111222222222322222222222222332222322222222333333"
)


TIGHT = [
    (0, 0, 0),
    (1, 0, 0),
    (2, 0, 0),
    (1, 1, 0),
    (2, 1, 0),
    (1, 1, 1),
    (3, 1, 1),
    (4, 0, 0),
    (2, 2, 1),
    (4, 1, 0),
    (3, 2, 0),
    (4, 4, 0),
    (2, 2, 2),
    (3, 2, 2),
    (3, 3, 3),
    (4, 3, 2),
    (4, 3, 3),
    (4, 4, 2),
    (4, 4, 3),
    (4, 4, 4),
]
TIGHT_WORD = (
    "1111111111111111111"
    "121211212222222222"
    "22221212222222222"
    "1311111111311222"
    "331212233322222"
    "11111111211111"
    "1212222322222"
    "322233333233"
    "11133323223"
    "2233333233"
    "133333333"
    "33333333"
    "1311222"
    "322222"
    "11111"
    "3233"
    "222"
    "33"
    "3"
)


def crossing():
    P = TIGHT
    R = ordered(P, TIGHT_WORD)
    S = starts(P, R)
    require(len(P) == comb(6, 3) and not relation(P, S, 4))
    S = starts(P, local(P, R, 2))
    require(4 in S[11][0] and 7 in S[15][0])
    witness(4, 2, 0, *make(4, 2, 0), P, R)
    require(above(P[4][:2], (2, 1)) and above(P[7][:2], (3, 0)))
    require(
        all(above(P[i][:2], tuple(max(v - 1, 0) for v in P[j][1:])) for i, j in [(4, 15), (7, 11)])
    )
    print("二十点取等例中，两个方向的门槛比较构成二环")
    base = [
        (3, 0, 0),
        (1, 1, 0),
        (2, 1, 0),
        (1, 1, 1),
        (3, 1, 1),
        (2, 2, 2),
        (4, 3, 2),
        (4, 3, 3),
        (4, 4, 1),
    ]
    R = ordered(base, "222222221313132313132131323132132322")
    for b in range(4, 14):
        copies = [(i, k) for i in range(len(base)) for k in range(4, b + 1 if i in (6, 8) else 5)]
        Q = [(k,) + base[i][1:] if k > 4 else base[i] for i, k in copies]
        V = {
            (i, j): 0 if copies[i][0] == copies[j][0] else R[copies[i][0], copies[j][0]]
            for i, j in combinations(range(len(Q)), 2)
        }
        require(V == ordered(Q, "".join(str(1 + k) for k in V.values())))
        S = starts(Q, V)
        require(not relation(Q, S, b))
        require(
            {(i, j) for j, p in enumerate(Q) if p[0] == b for i in S[j][0]}
            == {(0, b + 2), (1, 2 * b), (2, 2 * b)}
        )
        S = starts(Q, local(Q, V, 2))
        require(0 in S[b + 2][0] and 2 in S[2 * b][0])
    print("高度四至十三的两组反向比较通过")


def plain():
    P = PLAIN
    require(len(P) == 36 and len(PLAIN_WORD) == comb(len(P), 2))
    R = {e: int(c) - 1 for e, c in zip(combinations(range(len(P)), 2), PLAIN_WORD)}
    require(all(P[i][k] < P[j][k] for (i, j), k in R.items()))
    require(not relation(P, starts(P, R), 5))
    num = 0
    for i, j, k in combinations(range(len(P)), 3):
        x, y = sorted([R[i, j], R[j, k]])
        num += int(not x <= R[i, k] <= y)
    require(num > 0)
    print("不要求捷径列号时，全部边仍不能配出一对。违反捷径的三点组数", num)


def witness(b, radius, excess, F, G, P, R):
    require(len(P) == comb(b + 2, 3) + excess)
    J = {G.index(p): j for j, p in enumerate(P)}
    S = starts(P, local(P, R, radius))
    require(not relation(P, S, b))
    W = {x: solutions(P, S, i) for x, i in J.items()}
    taken = {q for L in W.values() for q in L}

    def flag(i, k, t):
        return i in J and any(above(P[s][:2], t) for s in S[J[i]][k])

    def less(i, j, l):
        if i not in J or j not in J:
            return (i not in J, i) < (j not in J, j)
        x, y = J[i], J[j]
        return R[x, y] < l if x < y else R[y, x] >= l

    # 输入总数与编码余量分开计算，再分别给出每个二分区间的真值。
    allbad = [i for i, p in enumerate(G) if b > p[0] > p[1] > p[2] > 0]
    allcodes = []
    for key in F.names:
        if key[0] == "未占用":
            allcodes.append(key[1])
    require(len(allcodes) == comb(b + 2, 3))
    missing = [int(i not in J) for i in range(len(G))]
    charge = [int(len(W.get(i, [])) >= 2) for i in range(len(G))]
    charge.extend(int(q not in taken) for q in allcodes)
    charge.extend(int(i not in J or bool(W[i])) for i in allbad)

    def calc(key):
        tag, *U = key
        if tag in ("缺", "亏数"):
            l, h, k = U[-3:]
            return sum((missing if tag == "缺" else charge)[l:h]) >= k
        if tag == "保留":
            return U[0] in J
        if tag == "列号":
            i, j, k = U
            return i in J and j in J and R.get((J[i], J[j])) == k
        if tag == "排列":
            return less(*U)
        if tag == "通过":
            return flag(*U)
        if tag == "解":
            return U[1] in W.get(U[0], [])
        if tag == "无解":
            return U[0] in J and not W[U[0]]
        if tag == "多解":
            return len(W.get(U[0], [])) >= 2
        if tag == "未占用":
            return U[0] not in taken
        if tag == "循环":
            i, d = U
            if i not in J:
                return False
            p = G[i]
            for k in range(3):
                for z in [1, -1]:
                    X = tuple(h - int(t == (k + z * d) % 3) for t, h in enumerate(p))
                    if flag(i, k, drop(X, k)) != (z == 1):
                        return False
            return True
        raise ValueError("不认识这个变量")

    values = {x if calc(K) else -x for K, x in F.names.items()}
    require(all(any(l in values for l in c) for c in F.clauses))


def test():
    plain()
    crossing()
    R = ordered(NEAR, NEAR_WORD)
    witness(5, 1, 1, *make(5, 1, 1), NEAR, R)
    print("半径一的三十六点反例逐条代入通过")
    for b, rad in [(4, 1), (5, 2), (6, 2), (7, 2)]:
        F, G = make(b, rad, 0)
        for t, priority in [(0, (0, 1, 2)), (b // 2, (1, 2, 0)), (b, (2, 1, 0))]:
            P = sorted([h for h in G if t not in h], key=lambda h: tuple(h[k] for k in priority))
            R = {
                (i, j): next(k for k in priority if P[i][k] != P[j][k])
                for i, j in combinations(range(len(P)), 2)
            }
            witness(b, rad, 0, F, G, P, R)
        print("高度", b, "三种取等模型逐条代入通过")


if __name__ == "__main__":
    test()
