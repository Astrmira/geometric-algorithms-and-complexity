"""Sign obstruction at sixteen sites, with one point at infinity (note 62).

Each bit is a sign, never a coordinate. No solver or numeric approximation
is used here. The ten inequalities at the end rule out a real matrix.
"""

from collections import Counter
from itertools import combinations

from lower import require

POLE = 16
# Five-subsets by increasing integer mask. Within each hex digit use the
# low bit first. One denotes a positive determinant on the sorted list.
SIGN_BITS = (
    '4ac42cf3f683e7ef973c1fb7a9ef323bf7ed07cf2795085330bc208b9912332982de6bda3abee123f1d57'
    'f099f7887f1d57f0999733730ee08fbf7ed07cf2f97085339fc308b99323329fc30cb912cd128b99ff68a'
    '822cb991237eb74cb10b74cb117b2390381e781604cdc0c0302e66e8cc80c0300e66610193e66e738a429'
    '2b66eecc6cd99d44ed99d8cfd2c0300e66e1009f300270c3002f8deb2222738393d44b663f4c5d57f499f'
    'aeab7accf74cbfaeab7accc8b3400778cde9e2bf8cdf7ccbfe897bbff8973220faeab7eccc8b3480778cd'
    '80778400910768cddfef643d4dc1111338026609b126601722166409bddcd64cc02e4727ec48f7ed07cf0'
    '695007330bc208b91af5890b8728b1952a76b04fcc4aa822ca99b33a977643dd57e433b19080e78f18722'
    '76f44ecc4f4cec229da44eccce6e6d07af7acc346fc68cc98968ce9573b6acc289c6c4f0893bfffdffc34'
    '51548133774cbfe887bbfec967422fe8973319994dc6cc8446488c9137842213102f910960b1c493c0cb1'
    'e60060ed07304f303160ed0730b0cfc618f9996da69a52157b13be636abbe6366632160ed0730f0cfce18'
    'f999e18f9542b519e999ddcdadc4b3ce060cf9d08f333d08f3be6694ad3339989e10f76fdfafed5ca5f04'
    '34eae6366dd6c477dd6cc84469d48463b3b9abd89198c8039735ecdc46668dc330030f68b1850e76b0cfc'
    '02a84fcc466a84eccde6c60f30089dccca9fcf103d4626ad4fffb229337bb1b1632309189aade6bdaa2be'
    'c923f5d77e499fecc665956b49991339126623b9bc2be199fecc6ed99d04ed99dcc6c65956b4b99133913'
    '6623353662b8563266233b393da6bd29633266274cc46734cc4ee4424cc4e62723da899cd9e4e49901943'
    '9498c49958923b08c923b25bbd3273084464215735a67b53e6fca8827bbdbd7bfcebac2b5adc8899c0133'
    '9560332999cc013391219398639333999943d5ecc689c4c4b9e6876544d8446428c6f1a60aa5965adaa94'
    'ec01bc956439c999c4a1259563b3b8629333998943d52dcb99c4c4b946af698099fcfe3bd7f1ae0439c99'
    '9c4c4b9eb9fc241c3'
)


def signs():
    vertices = range(POLE+1)
    sets = sorted(combinations(vertices, 5), key=lambda s: sum(1 << i for i in s))
    bits = (1 if int(x, 16) >> j & 1 else -1 for x in SIGN_BITS for j in range(4))
    return dict(zip(sets, bits, strict=True))


def relation(table, base, others):
    """Sorted brackets. The three terms share the ordering correction."""
    a, b, c, d = others
    result = {}
    for x, y, z, w, sign in ((a, b, c, d, 1), (a, c, b, d, -1), (a, d, b, c, 1)):
        u = tuple(sorted((*base, x, y)))
        v = tuple(sorted((*base, z, w)))
        result[frozenset((u, v))] = sign*table[u]*table[v]
    return result


def check_signs(table):
    n = 0
    for base in combinations(range(POLE+1), 3):
        rest = sorted(set(range(POLE+1))-set(base))
        for others in combinations(rest, 4):
            terms = relation(table, base, others)
            require(set(terms.values()) == {-1, 1}, "three-term sign condition")
            n += 1
    return n


def boundary(table, vertices):
    facets = set()
    for q in combinations(vertices, 4):
        side = {table[tuple(sorted((*q, x)))]*(-1)**sum(y > x for y in q)
                for x in vertices if x not in q}
        if len(side) == 1:
            facets.add(q)
    triangles = Counter(t for f in facets for t in combinations(f, 3))
    require(set(triangles.values()) == {2}, "triangle multiplicity")
    edges = {e for f in facets for e in combinations(f, 2)}
    require(len(edges)-len(vertices) == len(facets), "Euler count")
    return edges, set(triangles), facets


def candidates(table, vertices):
    forbidden = set()
    count = 0
    for q in combinations(vertices, 6):
        count += 1
        right = {x for i, x in enumerate(q)
                 if table[q[:i]+q[i+1:]]*(-1)**i > 0}
        for side in (right, set(q)-right):
            require(2 <= len(side) <= 4, "convex-position sign condition")
            if len(side) == 2:
                for x in vertices:
                    if x not in q:
                        forbidden.add(tuple(sorted((*side, x))))
            if len(side) == 3:
                forbidden.add(tuple(sorted(side)))
    traces = set(combinations(vertices, 3))-forbidden
    edges, triangles, facets = boundary(table, vertices)
    require(triangles <= traces, "missing boundary triangle")
    for t in traces:
        e = sum(x in edges for x in combinations(t, 2))
        require(e == 2 or t in triangles, "induced path condition")
    return traces, count, len(facets)


# Each three-digit group abbreviates the sorted bracket together with 0,7.
# Digits are hexadecimal. Each row claims |uv| > |wz|.
CYCLE = (
    "26d 36a 26a 36d",
    "58a 8ce 58c 8ae",
    "39c 9ae 39a 9ce",
    "28a 5ad 2ad 58a",
    "26a 8ae 28a 6ae",
    "39a 6ae 36a 9ae",
    "3cd 58c 38c 5cd",
    "38c 9ce 39c 8ce",
    "2ad 56d 26d 5ad",
    "36d 5cd 3cd 56d",
)


def impossible(table):
    left_count, right_count = Counter(), Counter()
    for row in CYCLE:
        entries = [tuple(sorted((0, 7, *(int(d, 16) for d in t)))) for t in row.split()]
        u, v, w, z = entries
        base = set.intersection(*map(set, entries))
        union = set.union(*map(set, entries))
        require(len(base) == 3 and len(union) == 7 and POLE not in union,
                "wrong determinant indices")
        signs = relation(table, base, sorted(union-base))
        left, right = frozenset((u, v)), frozenset((w, z))
        require(left != right and left in signs and right in signs,
                "not two terms in a single relation")
        require(all(s == -signs[left] for term, s in signs.items() if term != left),
                "left product does not strictly dominate")
        left_count.update(left)
        right_count.update(right)
    require(left_count == right_count and len(left_count) == 20
            and set(left_count.values()) == {1}, "products do not cancel")
    return len(set.union(*map(set, left_count)))


def verify():
    table = signs()
    gp = check_signs(table)
    large, n6, nf = candidates(table, range(17))
    small, _, nf0 = candidates(table, range(16))
    traces = {t for t in large if POLE not in t}
    require(traces <= small, "restriction failed")
    multiplicities = Counter(sum(t in traces for t in combinations(u, 3))
                             for u in combinations(range(16), 5))
    require(0 not in multiplicities and len(traces) == 209, "uncovered five-set")
    free = sum(all(t not in traces for t in combinations(u, 3))
               for u in combinations(range(16), 4))
    support = impossible(table)
    print(f"{len(table)} signs, {gp} relations, {n6} circuits")
    print(f"facets with and without the extra site: {nf}, {nf0}")
    print(f"{len(traces)} triples, {free} free four-sets, "
          f"{sum(multiplicities.values())} covered five-sets")
    print("multiplicities:", sorted(multiplicities.items()))
    print(f"{len(CYCLE)} inequalities on {support} sites multiply to a contradiction")


if __name__ == "__main__":
    verify()
