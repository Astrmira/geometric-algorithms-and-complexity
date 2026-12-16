#!/usr/bin/env python3
"""逐项核对顶点覆盖预算的线性规模、唯一扩展与计数。"""
from itertools import combinations, product


class Circuit:
    def __init__(self, n):
        self.last = n
        self.operations = []
        self.clauses = []
        self.zero = self.fresh()
        self.clauses.append((-self.zero,))

    def fresh(self):
        self.last += 1
        return self.last

    def gate(self, op, a, b):
        z = self.fresh()
        if op == "xor":
            clauses = ((a, b, -z), (-a, -b, -z),
                       (-a, b, z), (a, -b, z))
        elif op == "and":
            clauses = ((-a, -b, z), (a, -z), (b, -z))
        elif op == "or":
            clauses = ((a, b, -z), (-a, z), (-b, z))
        else:
            raise ValueError(op)
        self.clauses.extend(clauses)
        self.operations.append((op, a, b, z))
        return z

    def add(self, a, b):
        out = []
        carry = self.zero
        width = max(len(a), len(b))
        for i in range(width):
            x = a[i] if i < len(a) else self.zero
            y = b[i] if i < len(b) else self.zero
            p = self.gate("xor", x, y)
            out.append(self.gate("xor", p, carry))
            carry = self.gate("or", self.gate("and", x, y),
                              self.gate("and", p, carry))
        return out + [carry]

    def encode_count(self, n):
        if not n:
            return [self.zero]
        words = [[i] for i in range(1, n + 1)]
        while len(words) > 1:
            words = [
                self.add(words[i], words[i + 1])
                if i + 1 < len(words) else words[i]
                for i in range(0, len(words), 2)
            ]
        return words[0]

    def budget_clauses(self, word, k):
        if k < 0:
            return [()]
        if k >= (1 << len(word)) - 1:
            return []
        equal, greater = -self.zero, self.zero
        for i in reversed(range(len(word))):
            b = word[i]
            ki = (k >> i) & 1
            if not ki:
                greater = self.gate("or", greater, self.gate("and", equal, b))
            equal = self.gate("and", equal, b if ki else -b)
        return [(-greater,)]

    def evaluate(self, bits):
        vals = [False, *bits, False] + [False] * (self.last - len(bits) - 1)

        def lit(i):
            return vals[i] if i > 0 else not vals[-i]

        for f, a, b, z in self.operations:
            x, y = lit(a), lit(b)
            vals[z] = x ^ y if f == "xor" else x and y if f == "and" else x or y
        return vals, lit


def check_gate_tables():
    cases = 0
    for op in ("xor", "and", "or"):
        for sa, sb in product((-1, 1), repeat=2):
            c = Circuit(2)
            z = c.gate(op, sa, 2 * sb)
            for x, y in product((False, True), repeat=2):
                vals, lit = c.evaluate((x, y))
                expect = vals[z]
                for out in (False, True):
                    vals[z] = out
                    assert all(any(lit(i) for i in q) for q in c.clauses) == (out == expect)
                    cases += 1
    return cases


def exhaustive():
    formulae = assignments = 0
    for n in range(6):
        edges = tuple(combinations(range(1, n + 1), 2))
        for k in range(-1, n + 2):
            c = Circuit(n)
            count_word = c.encode_count(n)
            budget = c.budget_clauses(count_word, k)
            evaluated = []
            for bits in product((False, True), repeat=n):
                vals, lit = c.evaluate(bits)
                assert sum(vals[i] << j for j, i in enumerate(count_word)) == sum(bits)
                assert all(any(lit(i) for i in q) for q in c.clauses)
                evaluated.append((bits, all(any(lit(i) for i in q) for q in budget)))
            for edge_mask in range(1 << len(edges)):
                selected = [e for i, e in enumerate(edges) if (edge_mask >> i) & 1]
                deg = [sum(v in e for e in selected) for v in range(1, n + 1)]
                if max(deg, default=0) > 3:
                    continue
                formulae += 1
                for bits, passes in evaluated:
                    cover = all(bits[u - 1] or bits[v - 1] for u, v in selected)
                    active = [i for i, bit in enumerate(bits, 1) if bit]
                    assert cover == all(u in active or v in active for u, v in selected)
                    assert passes == (len(active) <= k)
                    assert (passes and cover) == (sum(bits) <= k and cover)
                    assignments += 1
    return formulae, assignments


def main():
    print("门真值表核对项数", check_gate_tables())
    print("次三度图预算公式数与选择总数", *exhaustive())
    for n in (1, 2, 3, 5, 17, 257, 4097):
        c = Circuit(n)
        w = c.encode_count(n)
        c.budget_clauses(w, n // 2)
        assert len(w) <= (n - 1).bit_length() + 1
        assert c.last <= 25 * n + 8
        assert len(c.clauses) <= 85 * n + 22
        print("顶点数、位宽、总变量数与逻辑子句数", n, len(w), c.last, len(c.clauses))


if __name__ == "__main__":
    main()
