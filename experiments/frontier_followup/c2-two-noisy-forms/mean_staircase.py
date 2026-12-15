"""Finite arithmetic checks for mean-staircase.md; standard library only."""
from fractions import Fraction as F
from itertools import product


def alpha(m):
    return 3 if m == 2 else 2 if m <= 7 else F(3, 2) if m <= 9 else 1 if m <= 12 else F(1, 2)


rms = [15-m for m in range(2, 14) if 2*alpha(m)>1]
assert rms == list(range(13, 2, -1)) and 2*alpha(13) == 1
print("supercritical RMS indices:", *rms, "; critical index: 2")

# Encode the moment in units gamma at q=1/alpha. Include the zeros,
# exact dyadic endpoints and the two adjacent half-step values.
points = [F(), F(1,2)]
for j in range(15):
    points.extend(2**j+z for z in (-F(1,2), 0, F(1,2)))


def layer(d):
    j = 0
    while d>2**j:
        j += 1
    return j


count = 0
for J in range(1,10):
    assert 2*F(1,3) + J*F(1,3*J) == 1
    for mass in (points, [F(0)]*5, points[::3], points[1::3], points[2::3]):
        for stride in (1, 2, 3, 4):
            sample = mass[::stride]
            moment = sum(sample)
            positive = sum(2**layer(d) for d in sample if layer(d))
            assert positive <= 2*moment
            tail = sum(layer(d)>J for d in sample)
            assert tail*2**J <= moment
            bill = sum(3 if layer(d)==0 else 3*J*2**layer(d) if layer(d)<=J
                       else 3*2**J for d in sample)
            assert bill <= 3*len(sample) + (6*J+3)*moment
            count += 1
print("critical-moment layer and tail tests:", count)

# Check both spectral inequalities on diagonal evaluation maps:
# the last m coordinate axes are the minimum-operator-norm m-space.
checks = 0
for m, n, slope in product(range(2,14), (3,8,13,14,30), (1,2,5)):
    diag = [max(0,16-i*slope) if i<n else 0 for i in range(14)]
    s2 = F(diag[14-m]**2,n)
    M2 = F(sum(x*x for x in diag[14-m:]),n)
    delta2 = max(x*x for x in diag[14-m:])
    assert M2 <= m*s2 and s2 <= m*delta2
    checks += 1
print("spectral budget checks:", checks)
