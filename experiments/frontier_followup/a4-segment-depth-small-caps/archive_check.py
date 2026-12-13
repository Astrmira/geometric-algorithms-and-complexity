from fractions import Fraction as F
from math import comb
from itertools import combinations
import os,sys
beta0=F(19,250)
def r(s): return F(3*s-6,comb(s,2))
assert (1-beta0)**9>r(11)==F(27,55)
assert all((1-beta0)**(s-2)<r(s) for s in range(6,15) if s!=11)
assert F(13,14)>1-beta0  # r(s+1)/r(s) ≥ 1−1/s for s≥14
def certify(n,s,j):
    return F(comb(n-j,s-2),comb(n-2,s-2))>r(s)
assert certify(9,9,2)
assert not any(certify(9,s,3) for s in range(6,10))
assert [max(j for j in range(2,n-1) if any(certify(n,s,j) for s in range(6,n+1)))
        for n in (9,18,27,28,45,56,100)]==[2,2,3,3,4,5,9]
print('finite sample thresholds verified; unrestricted beta',1-float(r(11))**(1/9))
if len(sys.argv)>1:
    sys.path.insert(0,os.path.join(sys.argv[1],'experiments'))
    from exp08d_3d_egsw_final import run_compact_egsw_3d
    run_compact_egsw_3d(1)
