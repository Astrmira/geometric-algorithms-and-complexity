from fractions import Fraction as Q
for d in (2,3,4,5):
    for p in (Q(3,2),Q(2),Q(7,3),Q(4)):
        exponent_t=Q(d-1)/p
        exponent_fence=Q(d-1)-exponent_t
        exponent_repair=exponent_t*(p-1)
        assert exponent_fence==exponent_repair==Q(d-1)*(1-1/p)
        print(d,p,"t exponent",exponent_t,"weak aspect cost exponent",exponent_fence)
print("PASS: exact power balance; geometric controls in companion fenced-tree packet.")
