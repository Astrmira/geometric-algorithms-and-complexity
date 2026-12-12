"""Congruent balls tangent to a line realizing the entire binary grid (note 49).

All returned sites and centers are integers, and all balls have the same
integer radius. Divide every coordinate by that radius for unit balls.
"""


def directions(depth, concentration):
    """Return integer circle points with a common radius H.

    The jth bit from the left either rotates by (u+i)^2/(u^2+1), with
    u=concentration*8**j, or leaves the direction unchanged.
    """
    orbit = [(1, 0)]
    height = 1
    for j in range(1, depth+1):
        u = concentration*8**j
        a, b, c = u*u-1, 2*u, u*u+1
        orbit = [w for x, y in orbit for w in ((c*x, c*y), (a*x-b*y, b*x+a*y))]
        height *= c
    return orbit, height


def horizontal(value, base):
    return sum(base**j for j in range(value.bit_length()) if value & (1 << j))


def grid(depth, concentration=1):
    """Produce all (row, site), (cell, center) records and the common radius."""
    if min(depth, concentration) < 1:
        raise ValueError("positive integer depth and concentration required")
    n = 1 << depth
    d = concentration*8**depth
    base = 4096*d*d
    radius = d*base**depth
    orbit, height = directions(depth, concentration)
    scale = 512*radius*d*d*height
    axis = [scale*horizontal(s, base) for s in range(n)]
    r = radius*scale
    tests = [((s, t), (axis[s], r//height*y, r//height*z))
             for s in range(n) for t, (y, z) in enumerate(orbit)]
    rows = []
    for i in range(depth+1):
        u, v = base**i, 8**(depth-i)
        offset = (scale//(64*d*d))*u*(4*d*d-v*v)
        margin = scale//(16*d)*u*v
        for left in range(0, n, 1 << i):
            for bottom in range(0, n, n >> i):
                y, z = orbit[bottom]
                p = (axis[left]+offset, d*d*u*u*y, d*d*u*u*z)
                rows.append(((i, left, bottom), p, margin))
    return rows, tests, r


def check(depth, concentration=1):
    n = 1 << depth
    rows, tests, r = grid(depth, concentration)
    if len({p for _, p, _ in rows}) != n*(depth+1):
        raise ArithmeticError("sites")
    if len({c for _, c in tests}) != n*n:
        raise ArithmeticError("centers")
    for _, (a, b, c) in tests:
        if b*b+c*c != r*r:
            raise ArithmeticError("tangency")
        if 9*concentration**2*(a*a+(b-r)**2+c*c) >= r*r:
            raise ArithmeticError("center concentration")
    r2 = r*r
    for (i, left, bottom), (x, y, z), margin in rows:
        right = left+(1 << i)
        top = bottom+(n >> i)
        unit2 = margin*margin
        for (s, t), (a, b, c) in tests:
            power = r2-(x-a)**2-(y-b)**2-(z-c)**2
            inside = left <= s < right and bottom <= t < top
            if (power if inside else -power)*3 <= unit2:
                raise ArithmeticError((i, left, bottom, s, t, power))
    print(f"depth={depth}, concentration={concentration}, rows={len(rows)}, "
          f"centers={len(tests)}, pairs={len(rows)*len(tests)}, radius bits={r.bit_length()}")
    return len(rows)*len(tests)


if __name__ == "__main__":
    total = sum(check(k) for k in range(1, 7))
    total += check(4, 1000)
    print(f"tangency, common radius and all {total} strict comparisons verified")
