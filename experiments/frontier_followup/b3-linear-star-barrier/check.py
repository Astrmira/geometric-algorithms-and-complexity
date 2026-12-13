import itertools,json,math
from fractions import Fraction as F
p=F(13,25); q=1-p
f=(F(0),F(25,13),F(25,169),F(3925,2197))
# Centered coordinate divided by p. Variance=q/p, and f=1+product of these coordinates.
def s(z):return (z-p)/p
def wt(z,E):
    w=p**sum(z)*q**(len(z)-sum(z))
    for e in E:w*=f[sum(z[i] for i in e)]
    return w
cases=[(6,[(0,1,2),(2,3,4)]),(6,[(0,1,2),(0,1,3)]),
       (8,[(0,1,2),(0,1,3),(3,4,5),(5,6,7)]),(8,[(0,1,2),(1,3,4),(0,4,5)])]
nchecks=0
for n,E in cases:
    M=[(z,wt(z,E)) for z in itertools.product((0,1),repeat=n)]
    assert sum(w for z,w in M)==1
    for i in range(n):
        assert sum(w*s(z[i]) for z,w in M)==0
        assert sum(w*s(z[i])**2 for z,w in M)==q/p
        for j in range(i+1,n):
            c=sum({i,j}==set(x)^set(y) for x,y in itertools.combinations(E,2))
            assert sum(w*s(z[i])*s(z[j]) for z,w in M)==c*(q/p)**4
            nchecks+=1
def transcript(g):
    reveal=[(e,z) for e,z in enumerate(g) if 0 in z]
    if reveal:
        pivot=next(v for v in reveal[0][1] if v!=0)
        return (0,pivot),tuple((e,z) for e,z in enumerate(g) if 0 in z or pivot in z)
    a=g[0];pv=a[0]
    return (0,pv),tuple((e,z) for e,z in enumerate(g) if e==0 or pv in z)
V=list(itertools.combinations(range(5),3));n=5;m=2
T={}
for g in itertools.product(V,repeat=m):
    key=transcript(g);T[key]=T.get(key,0)+1
lc=0
for z in itertools.product((0,1),repeat=n):
    if not sum(z):continue
    full=sum(f[sum(z[i] for i in e)] for e in V)
    mass={}
    for g in itertools.product(V,repeat=m):
       key=transcript(g);a=math.prod(f[sum(z[i] for i in e)]/full for e in g)
       mass[key]=mass.get(key,F(0))+a
    for (S,R),null in T.items():
        u=[e for e in V if not(set(S)&set(e))]
        W=math.prod(f[sum(z[i] for i in e)] for _,e in R)
        Z=sum(f[sum(z[i] for i in e)] for e in u)
        assert mass[S,R]==W*Z**(m-len(R))/full**m;lc+=1
assert 512**20*F(1,2**200)==F(1,2**20)
assert 48*F(1,128)<F(1,2)
print(json.dumps(dict(pair_moment_controls=nchecks,adaptive_negative_slot_controls=lc,
  alpha_exponent=200,query_fraction_exponent=207,limiting_branch_factor=24),sort_keys=True))
