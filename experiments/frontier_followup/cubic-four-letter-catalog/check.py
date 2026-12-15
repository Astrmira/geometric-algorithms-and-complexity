"""Verify the complete four-letter stable cubic envelope catalog.

Only standard-library integer arithmetic. No LP or symbolic solver.
"""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from pathlib import Path

BASE = Path(__file__).resolve().parent
ABC = "ABCD"
PAIRS = list(combinations(ABC, 2))


def allowed_word(word, alphabet=ABC):
    for a, b in combinations(alphabet, 2):
        switches = 0
        last = None
        for c in word:
            if c not in (a, b):
                continue
            switches += last != c
            last = c
        if switches > 4:
            return False
    return True


def expected_words():
    result = set()
    level = {"A"}
    while level:
        result |= {w for w in level if len(set(w)) == 4 and w[0] != w[-1]}
        next_level = set()
        for w in level:
            k = min(4, len(set(w))+1)
            for c in ABC[:k]:
                if c != w[-1] and allowed_word(w+c):
                    next_level.add(w+c)
        level = next_level
    return result


def P(c, x):
    return c[0]+x*(c[1]+x*(c[2]+x*c[3]))


def DP(c, x):
    return c[1]+x*(2*c[2]+3*x*c[3])


def cubic_positive_finite(c, l, r, zero_l, zero_r):
    # Degree-three Bernstein coordinates multiplied by 3.
    b = [3*P(c,l), 3*P(c,l)+(r-l)*DP(c,l),
         3*P(c,r)-(r-l)*DP(c,r), 3*P(c,r)]
    assert (b[0] == 0 if zero_l else b[0] > 0), b
    assert (b[3] == 0 if zero_r else b[3] > 0), b
    assert b[1] > 0 and b[2] > 0, b


def cubic_positive_ray(c, v, direction, zero_v):
    # Ordinary Taylor coefficients of c(v+direction*s), s>=0.
    b = [P(c,v), direction*DP(c,v), c[2]+3*v*c[3], direction*c[3]]
    assert (b[0] == 0 if zero_v else b[0] > 0), b
    assert min(b[1:]) > 0, b


def check(word, coeff, tx=None):
    m = len(word)
    alpha = sorted(set(word))
    assert len(coeff) == 4*(len(alpha)-1)
    pc = {a: (0,0,0,0) if not i else coeff[4*i-4:4*i]
          for i,a in enumerate(alpha)}
    if tx is None:
        tx = [2*i-m for i in range(1,m)]
    assert len(tx) == m-1 and all(a < b for a,b in zip(tx,tx[1:]))
    done = 0
    for j, a in enumerate(word):
        for b in alpha:
            if a == b:
                continue
            c = [u-v for u,v in zip(pc[a],pc[b])]
            if j == 0:
                cubic_positive_ray(c, tx[0], -1, b == word[1])
            elif j == m-1:
                cubic_positive_ray(c, tx[-1], 1, b == word[-2])
            else:
                cubic_positive_finite(c, tx[j-1], tx[j], b == word[j-1], b == word[j+1])
            done += 1
    return done


def row(a, b, t, alpha):
    return [(int(a == u)-int(b == u))*t**i for u in alpha[1:] for i in range(4)]


def rank(rows):
    R = [list(map(Fraction,v)) for v in rows]
    r = 0
    for j in range(len(R[0])):
        i = next((i for i in range(r,len(R)) if R[i][j]), None)
        if i is None:
            continue
        R[r],R[i] = R[i],R[r]
        v = R[r][j]
        for i in range(r+1,len(R)):
            if R[i][j]:
                b = R[i][j]/v
                for k in range(j,len(R[0])):
                    R[i][k] -= b*R[r][k]
        r += 1
    return r


def equality(word, ts):
    return [row(a,b,t,sorted(set(word))) for a,b,t in zip(word,word[1:],ts)]


def five():
    w, st, *pc = (BASE/"five-positive.txt").read_text().splitlines()
    assert w == "ABACDADBEBCED" and allowed_word(w,"ABCDE")
    tx = list(map(int,st.split()))
    num = check(w,[int(v) for v in " ".join(pc).split()], tx)
    assert rank(equality(w,tx)) == 12
    test = [("B","C",7,210),("B","E",10,648),("C","A",4,950),
            ("C","D",11,174),("D","C",6,287)]
    assert all(a in {w[t-1],w[t]} and z>0 for a,b,t,z in test)
    cuts = [row(a,b,t,"ABCDE") for a,b,t,z in test]
    eq = equality(w,range(1,len(w)))
    weights = [88,135,-340,300,780,217,-42,-108,-432,445,432,108]
    assert all(sum(z*c[j] for z,c in zip(weights,eq)) ==
               sum(data[-1]*c[j] for data,c in zip(test,cuts))
               for j in range(16))
    assert rank(eq) == 12 and rank(eq+cuts) == 16
    print("five-label stretched positive comparisons:",num)
    print("five-label equal-time obstruction: five positive weights and ranks 12, 16")


def main():
    C = {}
    total = 0
    for ln in (BASE/"cert.tsv").read_text().splitlines():
        if ln.startswith("#"):
            continue
        w,div,*coeff = ln.split()
        assert w not in C and int(div) == 1
        C[w] = list(map(int,coeff))
        total += check(w,C[w])
        assert rank(equality(w,[2*i-len(w) for i in range(1,len(w))])) == len(w)-1
    assert set(C) == expected_words()
    print("complete distinct-tail four-label catalog:",len(C))
    print("histogram by run count:",dict(sorted(Counter(map(len,C)).items())))
    print("exact cubic positivity certificates checked:",total)
    print("maximum primitive coefficient magnitude:",max(abs(c) for p in C.values() for c in p))
    print("subdivisions used: none")
    print("four-label equality matrices all have full row rank")
    five()


if __name__ == "__main__":
    main()

