#!/usr/bin/env python3
"""Independent exact verification; no optimizer or third-party library."""
from pathlib import Path
from fractions import Fraction
import json

def verify(payload):
    assert set(payload) == {"2", "3", "4"}
    checks = 0
    for k in (2, 3, 4):
        cert = payload[str(k)]
        N, den = cert["N"], cert["den"]
        assert N == 120 and den == 10**9
        residual = [Fraction(2*i-1, 2*N) for i in range(1, N+1)]
        seen = set()
        for row in cert["dual"]:
            assert all(isinstance(x, int) for x in row[1:])
            assert row[-1] > 0
            tag, *indices, numerator = row
            assert tuple(row[:-1]) not in seen
            seen.add(tuple(row[:-1]))
            lam = Fraction(numerator, den)
            def subtract(i, coeff):
                nonlocal checks
                assert 1 <= i <= N
                residual[i-1] -= lam * coeff
                checks += 1
            if tag == "m":
                (i,) = indices
                assert 1 <= i < N
                subtract(i+1, 1)
                subtract(i, -1)
            else:
                assert tag == "s"
                i,j = indices
                assert 1 <= j <= i and i+j <= N
                subtract(i+j, 1)
                if i == j:
                    subtract(j, -2**k)
                else:
                    q = (i-1)//j
                    r = i-q*j
                    assert q >= 1 and 1 <= r <= j
                    c = (q+1)**k-q**k
                    d = (q+2)**k-2*(q+1)**k+q**k
                    assert c > 0 and d >= 0
                    subtract(i, -1)
                    subtract(j, -c)
                    subtract(r, -d)
        L = min(residual)
        ceiling = 2*(1-L)
        assert all(x >= L for x in residual)
        assert str(L) == cert["lower"] and str(ceiling) == cert["energy_upper"]
        assert 0 < L < 1
        print(f"k={k} N={N} rows={len(seen)} L={L} ceiling={ceiling}")
    print(f"coefficient updates={checks} residual cells={3*N} MATCH")

if __name__ == "__main__":
    verify(json.loads(Path(__file__).with_name("certificate.json").read_text()))
