from functools import lru_cache

instances = arcs = maxhop = 0
for mask in range(1 << 9):
    points = [0] + [i+1 for i in range(9) if mask >> i & 1] + [10]
    if max(y-x for x, y in zip(points, points[1:])) > 4:
        continue
    points = points + [10+i for i in points[1:]] + [20+i for i in points[1:]]
    neighbors = {x: tuple(y for y in points if abs(y-x) <= 10) for x in points}
    for q in range(31):
        score = lambda y: (abs(q-y), y)
        answer = min(points, key=score)

        @lru_cache(None)
        def worst(x):
            global arcs
            if abs(q-x) <= 8:
                assert min(neighbors[x], key=score) == answer
                return 0
            best = min(abs(q-y) for y in neighbors[x])
            successors = [y for y in neighbors[x] if abs(q-y) <= best+4]
            arcs += len(successors)
            assert all(abs(q-x)-abs(q-y) >= 2 for y in successors)
            return 1 + max(map(worst, successors))

        for x in points:
            steps = worst(x)
            assert steps <= max(0, (abs(q-x)-8+1)//2)
            instances += 1
            maxhop = max(maxhop, steps)
assert (instances, arcs, maxhop) == (234329, 424018, 4)
print(instances, arcs, maxhop)

cases, minhop = 0, 10**4
for m in [8, 9, 10, 31, 32, 99]:
    for e in [1, 3, 17]:
        points = [1000*j+a for j in range(m+1) for a in [0, e]]
        neighbors = {x: tuple(y for y in points if abs(x-y) <= 2500) for x in points}
        for q in range(1000*m-250, 1000*m+1):
            def walk(quantize):
                x, trace = 0, [0]
                while abs(q-x) > 2000:
                    x = min(neighbors[x], key=lambda y: (abs(q-quantize(y)), y))
                    trace.append(x)
                return trace, min(neighbors[x], key=lambda y: (abs(q-y), y))

            u, i = walk(lambda y: y)
            v, j = walk(lambda y: y//1000*1000)
            assert u[1] == 2000+e and v[1] == 2000 and set(u[1:]).isdisjoint(v[1:])
            assert i == j == m*1000
            cases += 1
            minhop = min(minhop, len(u)-1, len(v)-1)
assert (cases, minhop) == (4518, 3)
print(cases, minhop)
