"""以有理算术复核普通切块的共同正四阶导引和双端 Hermite 三次。"""

from fractions import Fraction
from itertools import accumulate
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from src.fat_ellipses_unconditional_op2b import _build_nivasch_z_blocks


def guide(x, atoms):
    value = Fraction(x**4, 10**20)
    slope = Fraction(4 * x**3, 10**20)
    for knot, weight in atoms:
        displacement = max(x - knot, 0)
        value += weight * displacement**3
        slope += 3 * weight * displacement**2
    return value, slope


def hermite(x, a, b, data):
    length = b - a
    z = Fraction(x - a, length)
    fa, da = data[a]
    fb, db = data[b]
    return ((2*z+1)*(z-1)**2*fa + z*(z-1)**2*length*da
            + (3-2*z)*z**2*fb + (z-1)*z**2*length*db)


def verify(d, m, step, atoms):
    blocks, flags, count = _build_nivasch_z_blocks(d, m)
    rows = [row[j:j + m] for row, flag in zip(blocks, flags) if not flag
            for j in range(0, len(row), m)]
    xs = [0, *accumulate(step)]
    assert len(xs) == len(rows) and all(s > 0 for s in step)
    occurrences = [[xs[i] for i, row in enumerate(rows) if e in row] for e in range(count)]
    endpoints = [(o[0], o[-1]) for o in occurrences]
    data = {x: guide(x, atoms) for x in xs}
    comparisons = 0
    for x,row in zip(xs,rows):
        values = [hermite(x, a, b, data) for a, b in endpoints]
        # 正四阶背景还保证每条三次只在自己的两枚端点接触导引。
        for (a, b), value in zip(endpoints, values):
            assert (value == data[x][0]) == (x == a or x == b)
            assert value <= data[x][0]
        yes = set(row)
        false = set(range(count)) - yes
        assert min(values[e] for e in yes) > max(values[f] for f in false)
        comparisons += len(yes)*len(false)
    print(f"正四阶双端导引通过：Z_{d}({m}) 的 {len(xs)} 个有序普通小块、"
          f"{count} 列和 {comparisons} 对真假比较全部严格。")


def verify_uniform_impossibility():
    blocks, flags, count = _build_nivasch_z_blocks(2, 3)
    rows = [row[j:j+3] for row, flag in zip(blocks, flags) if not flag
            for j in range(0, len(row), 3)]
    occurrences = [[i for i, row in enumerate(rows) if e in row] for e in range(count)]
    endpoints = [(o[0], o[-1]) for o in occurrences]
    terms = ((10,2,7,2),(10,2,10,3),(17,9,2,1),(17,9,10,1))
    for x,e,f,weight in terms:
        assert weight > 0 and e in rows[x] and f not in rows[x]
    knots = sorted({endpoint for _,e,f,_ in terms for g in (e,f) for endpoint in endpoints[g]})

    def functional(t, derivative):
        if derivative:
            jets = {x: (-3*max(x-t,0)**2, -6*max(x-t,0)) for x in knots}
        else:
            jets = {x: (max(x-t,0)**3, 3*max(x-t,0)**2) for x in knots}
        return sum(weight*(hermite(x,*endpoints[e],jets)-hermite(x,*endpoints[f],jets))
                   for x,e,f,weight in terms)

    for a,b in zip(knots,knots[1:]):
        step = Fraction(b-a,3)
        left,right = functional(a,False),functional(b,False)
        # 整个节点间隙上的三次核是四个 Bernstein 基函数的非正组合。
        controls = (left,left+step*functional(a,True),right-step*functional(b,True),right)
        assert max(controls) <= 0
        for j,value in enumerate(controls):
            boundary_zero = (a == knots[0] and j <= 1) or (b == knots[-1] and j >= 2)
            assert (value == 0) == boundary_zero
    print(f"等距反证通过：四项真优于假经正权相加，其原子核在 {len(knots)-1} 个整段上均非正。")


def local_jets(x, atoms, side):
    value = slope = 0
    for t,weight in atoms:
        if side == "左":
            gap = max(x-t, 0)
            value += weight*gap**3
            slope += 3*weight*gap**2
        else:
            gap = max(t-x, 0)
            value += weight*gap**3
            slope -= 3*weight*gap**2
    return value,slope


def all_probe_differences(ports, edges, probes, atoms, guards=False):
    data = {p:local_jets(p,atoms,"左") for p in ports}
    for x,yes in probes:
        values = {e:hermite(x,ports[e[0]],ports[e[1]],data) for e in edges}
        lowest = min(values[e] for e in yes)
        if any(score >= lowest for e,score in values.items() if e not in yes):
            return False
        if guards:
            for side in ("左","右"):
                difference = data
                shift = 0
                if side == "右":
                    difference = {p:local_jets(p,atoms,side) for p in ports}
                    shift = sum(w*(x-t)**3 for t,w in atoms)
                if any(shift + f + (x-p)*s >= lowest for p,(f,s) in difference.items()):
                    return False
    return True


def integer_double(module):
    ports,edges,probes,atoms = module
    size = len(ports)
    low = min([*ports,*(t for t,_ in atoms)])-1
    high = max([*ports,*(t for t,_ in atoms)])+1
    mass = 2
    while True:
        padded = [*atoms,(low,mass),(high,mass)]
        if all_probe_differences(ports,edges,probes,padded,guards=True):
            break
        mass *= mass

    left = [sum(w*max(t-p,0)**2 for t,w in padded) for p in ports]
    right = [sum(w*max(p-t,0)**2 for t,w in padded) for p in ports]
    def chord(i,j):
        return Fraction(right[j]-right[i],left[j]-left[i])
    fractions = []
    for i in range(size):
        for j in range(i,size):
            if i < j:
                slope = chord(i,j)
            elif size == 1:
                slope = -1
            elif i == 0:
                slope = chord(0,1)/2
            elif i == size-1:
                slope = 2*chord(i-1,i)
            else:
                slope = (chord(i-1,i)+chord(i,i+1))/2
            yes = {(u,size+u) for u in range(i,j+1)}
            fractions.append((Fraction(1,1-slope),yes))
    def move(e):
        return e[0]+size,e[1]+size
    parent_edges = edges|{move(e) for e in edges}|{(u,size+u) for u in range(size)}

    separation = max(4,(high-low+1)**2)
    while True:
        parent_ports = ports+[p+separation for p in ports]
        parent_atoms = padded+[(t+separation,w) for t,w in padded]
        parent_probes = [*probes,*[(separation*x,s) for x,s in fractions],
                         *[(x+separation,{move(e) for e in s}) for x,s in probes]]
        if (all(ports[-1] < separation*x < separation+ports[0] for x,_ in fractions)
                and all_probe_differences(parent_ports,parent_edges,parent_probes,parent_atoms)):
            return parent_ports,parent_edges,parent_probes,parent_atoms
        separation *= separation


def verify_all_intervals(m):
    module = ([0],set(),[],[])
    for _ in range(m):
        module = integer_double(module)
    ports,edges,probes,atoms = module
    assert len(ports) == 2**m and len(edges) == m*2**(m-1)
    assert all_probe_differences(ports,edges,probes,atoms)
    raw,flags,n_letters = _build_nivasch_z_blocks(2,m)
    specials = [row for row,is_special in zip(raw,flags) if is_special]
    key = [tuple(i for i,row in enumerate(specials) if e in row) for e in range(n_letters)]
    assert set(key) == edges and len(key) == len(edges)
    blocks = [row[j:j+m] for row,flag in zip(raw,flags) if not flag for j in range(0,len(row),m)]
    visits = [[i for i,row in enumerate(blocks) if e in row] for e in range(n_letters)]
    centres = {frozenset(yes):x for x,yes in probes}
    tiny = Fraction(1,(2+ports[-1])**4)
    while True:
        pairs = [(ports[a]+tiny,ports[b]-tiny) for a,b in key]
        anchors = {v for a,b in pairs for v in (a,b)}
        jets = {}
        for v in anchors:
            val,slope = local_jets(v,atoms,"左")
            jets[v] = (val+tiny*v**4,slope+4*tiny*v**3)
        last_x = None
        valid = True
        for i,row in enumerate(blocks):
            if all(i == visits[e][0] for e in row):
                x = pairs[row[0]][0]
                assert all(pairs[e][0] == x for e in row)
            elif all(i == visits[e][-1] for e in row):
                x = pairs[row[0]][1]
                assert all(pairs[e][1] == x for e in row)
            else:
                x = centres[frozenset(key[e] for e in row)]
            values = [hermite(x,a,b,jets) for a,b in pairs]
            if ((last_x is not None and x <= last_x)
                    or min(values[e] for e in row) <= max(values[e] for e in range(n_letters) if e not in row)):
                valid = False
                break
            last_x = x
        if valid:
            break
        tiny *= tiny
    print(f"任意切段拼接通过：{len(ports)} 叶、{len(edges)} 列、{len(probes)} 个中央子段，"
          f"最大端口横位为 {ports[-1].bit_length()} 位整数；分开各叶端口后，"
          f"原词生成器的 {len(blocks)} 个普通小块依序逐行通过。")


def verify_multiple_source_ports():
    """直接用有理系数的实际三次，核验多源替换和原词的全部首侧小块。"""
    from collections import Counter

    def roles(d, m):
        if d == 1:
            return ["端", "其", "端"]
        if m == 1:
            return (["其", "端", "活"] + ["冻"] * (d-2)
                    + ["其"] * d + ["端", "活"])
        inner = roles(d, m-1)
        outer = roles(d-1, inner.count("端"))
        result = []
        for tag in outer:
            if tag == "端":
                result.extend(inner)
            else:
                result.append("冻" if tag == "活" else tag)
        return result

    blocks, _, outer_count = _build_nivasch_z_blocks(3, 2)
    tags = roles(3, 2)
    assert len(blocks) == len(tags)
    sites = [row for row, tag in zip(blocks, tags) if tag == "端"]
    old_rows = [row[s:s+2] for row, tag in zip(blocks, tags) if tag == "冻"
                for s in range(0, len(row), 2)]
    far = {}
    for j, row in enumerate(old_rows):
        x = 2 + Fraction(4**j, 4**len(old_rows))
        for e in row:
            assert e not in far
            far[e] = x
    assert len(far) == outer_count

    t = Fraction(1, 10**160)
    eps = Fraction(1, 10**120)
    r = Fraction(1, 10**80)
    local_atoms = [(1, 1000), (5, 1), (9, 1000)]
    ports = [2, 4]
    pairs = {}
    atoms = []
    probes = [(far[row[0]], tuple(row)) for row in old_rows]
    extra = []
    for j, row in enumerate(sites, 1):
        p = Fraction(j, len(sites)+1)
        gap = Fraction(1, 3*(len(sites)+1))
        z = p + gap
        atoms.extend((p+eps*v, t**(2*j)*mass) for v, mass in local_atoms)
        atoms.append((z, t**(2*j+1)))
        local_col = outer_count + j-1
        pairs[local_col] = p+2*eps, p+7*eps
        probes.extend((p+eps*u, (local_col,)) for u in (3, 6))
        group = []
        for i, e in enumerate(row):
            u = ports[i]
            new_start = e not in pairs
            members = ([local_col] if i == 0 else []) + ([e] if new_start else [])
            if members:
                probes.append((p+eps*u, tuple(members)))
            if new_start:
                pairs[e] = p+eps*u, far[e]
                curvature = 3*gap*((far[e]-z)/(far[e]-p))**2
                loss = sum(weight*max(v-u, 0)**2 for v, weight in local_atoms)
                group.append((e, curvature, loss))
        if group:
            probes.append((p+r, tuple(item[0] for item in group)))
        if len(group) == 2:
            (e, c, l), (f, d, h) = group
            assert c < d and l > h
            cut = 3*(l-h)/(d-c)
            extra.extend(((p+2*r*cut, (e,)), (p+r*cut/2, (f,))))

    parent_blocks, _, total = _build_nivasch_z_blocks(4, 2)
    parent_tags = roles(4, 2)
    assert len(parent_blocks) == len(parent_tags)
    expected = Counter(tuple(sorted(row[s:s+2])) for row, tag in zip(parent_blocks, parent_tags)
                       if tag in ("活", "冻") for s in range(0, len(row), 2))
    assert Counter(tuple(sorted(members)) for _, members in probes) == expected
    background = t**(2*len(sites)+2)
    data = {}
    for x in set(v for pair in pairs.values() for v in pair):
        y, slope = local_jets(x, atoms, "左")
        data[x] = y+background*x**4, slope+4*background*x**3
    checks = 0
    for x, members in probes + extra:
        yes = set(members)
        values = [hermite(x, *pairs[e], data) for e in range(total)]
        assert min(values[e] for e in yes) > max(values[e] for e in range(total) if e not in yes)
        checks += len(yes)*(total-len(yes))
    print(f"多源替换通过：{len(sites)} 个外端口、{total} 列、{len(probes)} 个原词首侧小块、"
          f"{len(extra)} 个另外分切的小块，共 {checks} 个有理严格比较。")


if __name__ == "__main__":
    verify_uniform_impossibility()
    verify(2, 3, [3*j for j in (1000,15,2,1,1,567,1000,1000,945,1000,1000,1,
                                  1000,451,4,1000,29,5,1000,656,68)],
           [(2000,180032),(4191,490644),(5758,146751),(6758,133758),
            (23047,94034),(27019,4972),(30063,4650),(30719,2581)])
    verify(3, 2, [3]*34,
           [(1,6568),(24,53),(37,124),(38,96),(64,96),(65,124),(78,53),(101,6568)])
    verify_all_intervals(4)
    verify_multiple_source_ports()
