"""Finite exact controls for the long-starts lemma. Run without -O."""
from fractions import Fraction as F

# Floors for the subpower calendars r=1/m. Probe both extremes of
# the nearest-eighth cells; monotonicity covers their interior.
def floorpower(x, m):
    # x^(m/(m-1))
    y = x ** m
    low, high = 0, 1
    while high ** (m-1) <= y:
        high *= 2
    while high-low > 1:
        mid = (high+low)//2
        if mid ** (m-1) <= y:
            low = mid
        else:
            high = mid
    return low

cells = 0
for m in (4, 8, 16, 32):
    for b in (9, 11):
        for j in range(8):
            x = F(2**(b*(m-1))*8+j, 8)
            q = floorpower(x,m)
            D = floorpower(x+1,m)-q
            assert F(2,5)*D+q <= floorpower(x+F(3,5)-F(1,16),m)
            assert floorpower(x+F(3,5)+F(1,16),m)+1 <= q+F(4,5)*D
            cells += 1

# Conservative endpoint constant from (1−2/h)^(2h)≥1/256 for
# h≥4 by monotonicity, using a factor of >2 on expectation.
rho = F(1,4096)
xi = gamma = rho**2/2**18
assert 3*4*2 < 32  # 3/4 union bound for the three light budgets
assert F(1-3*F(1,16),3)-F(1,32) > F(1,5)
assert F(1,5*256)>2*rho
assert 1024*(xi+gamma)<F(1,2)
assert 640*xi+1024*gamma < rho**2/16
checks = 0
for h in (4, 16, 257, 4096):
    for K in (1, 8, 127, 2**16):
        A = 16*h*K
        assert F(3*A//4-1,3*h)-F(K,2) >= 3*K
        assert F(16*h*K,1)*32*gamma/K*2/h == 1024*gamma
        checks += 1
print(f"OK: {cells} calendar cells, light/slice/deletion budgets, {checks} middle-column checks")
