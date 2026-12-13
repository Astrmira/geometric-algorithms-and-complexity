"""Exact integer ball realization of the full binary rectangle table (note 48)."""

from math import isqrt


def digits(value, base):
    """Read the binary expansion of a nonnegative integer in a larger base."""
    result = 0
    for j in range(value.bit_length()-1, -1, -1):
        result = base*result+((value >> j) & 1)
    return result


def grid(depth):
    """Return data rows and cell tests, including blocks of either parity.

    Row format is (level, left, bottom, xyz, margin_unit), where margin_unit
    equals the common scale times the row's horizontal unit theta.
    Test format is (column, row, center, squared_radius).
    """
    if depth < 1:
        raise ValueError("positive depth required")
    n = 1 << depth
    d = n*n
    base = 4096*d*d
    height = base**depth
    scale = 4096*d*d*height
    x = [digits(i, base) for i in range(n)]
    y = [d+digits(i, 4) for i in range(n)]
    tests = []
    for s in range(n):
        for t in range(n):
            center = (scale*x[s], scale*height*y[t], -scale*height*y[t]**2//2)
            tests.append((s, t, center, center[1]**2+center[2]**2))
    rows = []
    for i in range(depth+1):
        u = base**i
        v = 4**(depth-i)
        unit = 256*d*height*u
        for left in range(0, n, 1 << i):
            for bottom in range(0, n, n >> i):
                m = isqrt((4*y[bottom]**2-v*v)*(128*d)**2)
                p = (scale*x[left]+height*u*m, 16*u*u*y[bottom], 16*u*u)
                rows.append((i, left, bottom, p, unit))
    return rows, tests


def check(depth):
    n = 1 << depth
    rows, tests = grid(depth)
    if len({p for _, _, _, p, _ in rows}) != (depth+1)*n:
        raise ArithmeticError("not enough distinct sites")
    bound = max(abs(x).bit_length() for _, _, _, p, _ in rows for x in p)
    for i, left, bottom, (x, y, z), unit in rows:
        right = left+(1 << i)
        top = bottom+(n >> i)
        unit2 = unit*unit
        for s, t, (a, b, c), radius2 in tests:
            power = radius2-(x-a)**2-(y-b)**2-(z-c)**2
            match = left <= s < right and bottom <= t < top
            if (power if match else -power)*16 <= unit2:
                raise ArithmeticError((i, left, bottom, s, t, power))
    print(f"depth={depth}, sites={len(rows)}, tests={len(tests)}, "
          f"pairs={len(rows)*len(tests)}, site bits={bound}")
    return len(rows)*len(tests)


if __name__ == "__main__":
    total = sum(check(k) for k in range(1, 7))
    print(f"all {total} exact comparisons have the claimed strict margin")
