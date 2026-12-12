from fractions import Fraction as Q
from itertools import combinations, combinations_with_replacement as multisets

PRIME = 101
INPUT = (
    (14, 61, 40, 6, 60), (52, 10, 13, 34, 42), (65, 74, 22, 15, 48),
    (9, 46, 15, 1, 40), (17, 37, 71, 6, 62), (8, 51, 60, 58, 4),
    (49, 72, 30, 63, 26), (71, 28, 70, 65, 21), (72, 57, 27, 41, 37),
)
COORD_PAIRS = list(combinations(range(6), 2))


def residue(value):
    value = Q(value)
    return value.numerator * pow(value.denominator, -1, PRIME) % PRIME


def reduce_matrix(rows, columns):
    matrix = [[residue(value) for value in row] for row in rows]
    pivots = []
    for column in range(columns):
        row = len(pivots)
        pivot = next((j for j in range(row, len(matrix)) if matrix[j][column]), None)
        if pivot is None:
            continue
        matrix[row], matrix[pivot] = matrix[pivot], matrix[row]
        factor = pow(matrix[row][column], -1, PRIME)
        basis = [(v * factor) % PRIME for v in matrix[row]]
        matrix[row] = basis
        for j, other in enumerate(matrix):
            if j != row and other[column]:
                factor = other[column]
                matrix[j] = [(v - factor * b) % PRIME for v, b in zip(other, basis)]
        pivots.append(column)
        if len(pivots) == len(matrix):
            break
    return matrix, pivots


def build_input():
    constraints = []
    for i, near in enumerate(INPUT, start=1):
        h = Q(i, 500)
        k = Q(near[0], 10**10)
        q = 1 + Q(near[1], 10**8)
        b = 1 + Q(near[2], 10**10)
        slope = Q(near[3], 10**6)
        sag = Q(near[4], 10**11)
        intercept = k + b - slope*h - sag
        constraints.append((h, k, q, b, slope, intercept))
    return constraints


def check_chords(parameters):
    for i, (h, _, _, _, slope, intercept) in enumerate(parameters):
        left, right = h-Q(1, 4000), h+Q(1, 4000)
        for j, (hj, kj, qj, bj, _, _) in enumerate(parameters):
            def score(x):
                return qj*(x-hj)**2 + (slope*x + intercept-kj)**2 - bj**2

            if i == j:
                assert score(left) > 0 and score(h) < 0 and score(right) > 0
            else:
                minimum = (qj*hj - slope*(intercept-kj))/(qj+slope**2)
                assert score(max(left, min(right, minimum))) > 0


def verify():
    parameters = build_input()
    check_chords(parameters)
    # 两个六元向量分别表示原二次型和弦线的平方。
    rows = []
    for h, k, q, b, slope, intercept in parameters:
        outer = (q, 1, q*h*h+k*k-b*b, 0, -q*h, -k)
        square = (slope*slope, 1, intercept*intercept, -slope, slope*intercept, -intercept)
        rows.append([outer[i]*square[j] - outer[j]*square[i] for i, j in COORD_PAIRS])
    reduced, pivots = reduce_matrix(rows, 15)
    assert len(pivots) == 9
    free = [j for j in range(15) if j not in pivots]
    # 用自由变量表示每个 Plücker 坐标。
    linear = {}
    for j, pair in enumerate(COORD_PAIRS):
        if j in free:
            linear[pair] = [int(a == j) for a in free]
        else:
            linear[pair] = [-reduced[pivots.index(j)][a] for a in free]
    degree_two = list(multisets(range(6), 2))
    degree_four = list(multisets(range(6), 4))
    position = {monomial: i for i, monomial in enumerate(degree_four)}
    # 将每条 Plücker 二次关系乘以全部二次单项式。
    quartics = []
    for i, j, k, l in combinations(range(6), 4):
        quadratic = dict.fromkeys(degree_two, 0)
        for first, second, sign in [((i,j),(k,l),1), ((i,k),(j,l),-1), ((i,l),(j,k),1)]:
            for a, va in enumerate(linear[first]):
                for b, vb in enumerate(linear[second]):
                    key = tuple(sorted((a,b)))
                    quadratic[key] += sign * va * vb
        for multiplier in degree_two:
            row = [0] * len(degree_four)
            for monomial, coeff in quadratic.items():
                row[position[tuple(sorted(multiplier + monomial))]] = coeff % PRIME
            quartics.append(row)
    _, quartic_pivots = reduce_matrix(quartics, len(degree_four))
    print('真弦与其他八枚外圆锥的严格分离全部通过。')
    print('九条线性约束的模秩', len(pivots), '四次关系的模秩', len(quartic_pivots), '四次单项式数', len(degree_four))
    assert len(quartic_pivots) == len(degree_four) == 126


if __name__ == '__main__':
    verify()
