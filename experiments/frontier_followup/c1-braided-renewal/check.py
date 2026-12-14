from fractions import Fraction as Q
from itertools import product
# Exact renewal probability, not Monte Carlo.
starts={20:Q(1)}
for i in range(20,251):
    p=starts[i]
    if i>=40:
        assert p*i<=8
        assert sum(starts[j] for j in range((i+1)//2,i))<=4
    for j in range(i+1,2*i+1):starts[j]=starts.get(j,0)+p/i
assert Q(1366,50000)<Q(1,32)
assert Q(1366,256*64)<Q(1,8)
caps=0
for i in range(20,181):
    D=1<<i
    a=D//64
    for prev in ((512,1366) if i>20 else (1,)):
        for split in (1,i):
            ratio=Q(prev,split*(a//2 if i>20 else 1))
            p=ratio.numerator.bit_length()-ratio.denominator.bit_length()
            log=p-int(ratio< Q(2)**p)
            d=(D//2 if i>20 else D)+log-7
            t=ratio*Q(2)**(7-log)
            assert 128<=t<256 and D<=3*d<=3*D
            assert d-a-1>=4*a
            assert 512<=t*4<=t*16/3<1366
            caps+=1
# Unequal radix subtrees: counts at every intermediate cylinder.
routing=0
def go(indices,N,m,depth):
    global routing
    assert len(indices) in (N//m,(N+m-1)//m)
    routing+=1
    if depth:
        radix=2+(m+depth)%4
        for j in range(radix):go([x//radix for x in indices if x%radix==j],N,m*radix,depth-1)
for N in (8,259,10007):go(list(range(N)),N,1,5)

# Reduced radix and perturbation for this finite check. Small variable widths, child guard shift and inherited suffix.
# Exact powers for one bank-1 circle and one composable child column.
K=2**8; d1=7; d2=11; a2=2
B=4096*K**(2*d2+1); lam=Q(1,B**(2*a2+1))
def hor(h,z):return sum(Q(b,B**j) for j,b in enumerate(z,1)) + Q(1,B**(2*h))
def ang(bits):return sum(Q(b,K**j) for j,b in enumerate(bits,1))
def lift(x):
    return (Q(1-x*x,1+x*x),2*x/(1+x*x))
def norm(v):return sum(y*y for y in v)
# In the meridian chart F=r+b z, Q=C0+C1 x+C2 x².
# The phase is zero. A small positive dyadic makes all lift signs strict.
eta=Q(1,B**16)
sites=[]
for h in (1,2):
    for a in product((0,1),repeat=h-1):
        w=a+(0,)
        digits=sum(((v,0) for v in w),())
        x0=hor(h,digits)
        for bit in (0,1):
            y=ang((bit,)); x=x0+lam*y
            T=1+y; U=Q(1,B**(2*h)); V=Q(1,K**(d2-h))
            r=2*T*U**2; z=-(T**2-V**2/4)*U**2
            p=(eta*z/(1+x*x),)+tuple((1-eta*r/(1+x*x))*c for c in lift(x))
            sites.append((w,bit,p,x))
count=0
for u in product((0,1),repeat=2):
    for v in (0,1):
        X=sum(Q(b,B**(2*j+1)) for j,b in enumerate(u))
        T=1+ang((v,)); b=1/T
        A=-(Q(1,B**(8*d1))*b*b+T*X*X); C=-T; H=2*T*X
        center=(b,eta*(A-C)/2,eta*H/2)
        radius2=1+norm(center)+eta*(A+C)
        for w,bit,p,x in sites:
            gap=radius2-norm([a-c for a,c in zip(p,center)])
            assert gap and (gap>0)==(u[:len(w)]==w and bit==v)
            count+=1
# Every actual circle site stays much closer to its own guard than any
# other guard. This does not stand in for a large asymptotic chart.
for w,bit,p,x in sites:
    for w2,bit2,p2,x2 in sites:
        if w!=w2: assert abs(x-x2)>lam
print('renewal levels',231,'capacity checks',caps,'routing nodes',routing,'rational ball powers',count)
