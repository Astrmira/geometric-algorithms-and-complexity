"""Exact physical witness and full height-chamber control for the five-site counterexample."""
from itertools import combinations
from functools import cmp_to_key
import json
P=[[-3,18],[-26,37],[4,27],[-30,13],[25,-12]]
W=[15,5,19,25,19]
Z=[[0,0,0,-11,-9],[0,0,0,6,1]]
BANK=[[[[0,1],[0,1,2],[2,4,-52,4],39],[[0,2],[0,1,2],[2,4,-52,4],39],[[0,3],[0,1,3],[-2,0,1,2],45],[[0,4],[0,4],[2,-2,44,2],34],[[1,2],[1,2],[0,2,-51,2],24],[[1,3],[1,3],[-2,0,-29,2],30],[[1,4],[1,2,4],[4,6,-98,8],43],[[2,3],[2,3],[2,4,-99,10],44],[[2,4],[2,4],[2,0,-1,2],38],[[3,4],[3,4],[0,0,-9,2],44]],[[[0,1],[0,1],[-2,0,-3,10],20],[[0,2],[0,2],[2,2,-27,2],34],[[0,3],[0,1,3],[-2,0,1,2],45],[[0,4],[0,4],[0,-2,37,2],34],[[1,2],[1,2],[0,2,-45,2],24],[[1,3],[1,3],[-2,0,-27,2],30],[[1,4],[0,1,4],[-2,-2,52,16],39],[[2,3],[1,2,3],[-2,2,-44,2],49],[[2,4],[2,4],[2,0,-1,2],38],[[3,4],[3,4],[-2,-4,41,4],44]]]
checks=0
def ck(x):
    global checks
    assert x, checks
    checks+=1
def area(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def residual(z,t):
    a,b,c,d=t
    return [a*x+b*y+c-d*z[i] for i,(x,y) in enumerate(P)]
def trace(z,t):
    r=residual(z,t); ck(all(r)); return [i for i,v in enumerate(r) if v>0]
I4=list(combinations(range(5),4)); C=[]
ck(all(area(*(P[i] for i in I))!=0 for I in combinations(range(5),3)))
for I in I4:
    r=[0]*5
    for j,i in enumerate(I): r[i]=(-1)**j*area(*(P[k] for k in I if k!=i))
    ck(sum(r)==0 and all(dot(r,[p[d] for p in P])==0 for d in range(2)))
    C.append(r)
ck(C[:3]==[[-760,-208,628,340,0],[-960,462,158,0,340],[1420,-950,0,158,-628]])
for z,bank in zip(Z,BANK):
    for pair,T,t,m in bank:
        ck(trace(z,t)==T); ck(set(pair)<=set(T)); ck(sum(W[i] for i in T)==m)
ck(trace(Z[1],(0,-2,37,62))==[0])
ck(max(r[-1] for r in BANK[0])==45 and max(r[-1] for r in BANK[1])==49)
def traces(z):
    forbidden=[]
    for r in C:
        im=sum(1<<i for i,x in enumerate(r) if x); plus=sum(1<<i for i,x in enumerate(r) if x>0); v=dot(r,z)
        ck(v!=0); forbidden.append((im,plus if v>0 else im^plus))
    return [m for m in range(32) if not any(m&im==bad for im,bad in forbidden)]
def pair_values(L):
    return [min(sum(W[i] for i in range(5) if m>>i&1)
                 for m in L if m&(1<<a|1<<b)==(1<<a|1<<b))
            for a,b in combinations(range(5),2)]
H=traces(Z[0]); V=traces(Z[1]); ck(max(pair_values(H))==45); ck(max(pair_values(V))==49)
ck(1 not in H and all(1<<i in H for i in range(1,5)))
ck(all(1<<i in V for i in range(5)))
# Every generic height chamber modulo affine height has an interior ray
# between two consecutive rays from the five circuit lines in R².
rays=[v for r in C for v in ((r[4],-r[3]),(-r[4],r[3]))]
def hp(a): return int(not (a[1]>0 or (a[1]==0 and a[0]>=0)))
def orient(a,b): return a[0]*b[1]-a[1]*b[0]
def cmp(a,b):
    if hp(a)!=hp(b): return hp(a)-hp(b)
    q=orient(a,b); return -1 if q>0 else 1 if q<0 else 0
rays.sort(key=cmp_to_key(cmp)); ck(all(orient(a,b)>0 for a,b in zip(rays,rays[1:]+rays[:1])))
ch=[]
for a,b in zip(rays,rays[1:]+rays[:1]):
    z=[0,0,0,a[0]+b[0],a[1]+b[1]]; S=traces(z)
    key=''.join('1' if dot(r,z)>0 else '0' for r in C)
    ch.append(dict(key=key,z=z[3:],value=max(pair_values(S)),visible=all(1<<i in S for i in range(5))))
ck(len(set(t['key'] for t in ch))==10)
ck(min(t['value'] for t in ch if t['visible'])==49)
print(json.dumps(dict(assertions=checks,hidden_values=pair_values(H),all_visible_values=pair_values(V),
    chamber_count=len(ch),visible_chambers=sum(t['visible'] for t in ch),
    chamber_values=sorted([[t['key'],t['value'],t['visible']] for t in ch])),sort_keys=True))
