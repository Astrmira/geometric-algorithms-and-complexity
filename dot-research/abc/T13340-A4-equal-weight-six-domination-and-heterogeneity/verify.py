"""Self-contained exact rank-3 dual sign enumeration for six equal-weight sites."""
from itertools import combinations, permutations
from functools import cmp_to_key
import json
I=tuple(range(7))
K=tuple(range(6))
T=list(combinations(I,3))
F=[t for t in T if t[0]!=0]
idx={t:i for i,t in enumerate(F)}
def parity(t):
    return -1 if sum(a>b for i,a in enumerate(t) for b in t[i+1:])%2 else 1
def chi(code,t):
    q=idx.get(tuple(sorted(t)))
    return parity(t)*(1 if q is None or code>>q&1 else -1)
def enc(t):
    i=idx.get(tuple(sorted(t)))
    return (0,parity(t)) if i is None else (1<<i,-parity(t))
GP=[]
for a in I:
    for b,c,d,e in combinations([i for i in I if i!=a],4):
        pairs=[((a,b,c),(a,d,e)),((a,b,d),(a,c,e)),((a,b,e),(a,c,d))]
        G=[]
        for j,(u,v) in enumerate(pairs):
            m,s=enc(u); n,t=enc(v)
            G.append((m^n,s*t*(-1 if j==1 else 1)))
        GP.append(G)
assert len(GP)==105
def signed(code,x):
    m,s=x
    return s*(-1 if (code&m).bit_count()%2 else 1)
def accept(code):
    for x,y,z in GP:
        a=signed(code,x)
        if a==signed(code,y) and a==signed(code,z):
            return False
    return True
survivors=[c for c in range(1<<20) if accept(c)]
assert len(survivors)==908
def orbit(code):
    R=set()
    for a in I:
        for b in I:
            if a==b: continue
            for sa in (-1,1):
                for sb in (-1,1):
                    s=[sa if j==a else sb if j==b else sa*sb*chi(code,(a,b,j)) for j in I]
                    def re(x,y,z):
                        return chi(code,(x,y,z))*s[x]*s[y]*s[z]
                    rest=sorted([j for j in I if j not in (a,b)],key=cmp_to_key(lambda i,j: -re(a,i,j) if i!=j else 0))
                    p=[a,b]+rest
                    assert all(re(*[p[j] for j in t])==1 for t in T if t[0]==0)
                    out=sum(1<<i for i,t in enumerate(F) if re(*[p[j] for j in t])==1)
                    R.add(out)
    return R
seen=set(); reps=[]; orbit_sizes=[]
for c in survivors:
    if c in seen: continue
    R=orbit(c)
    assert not seen&R and R<=set(survivors)
    seen|=R; reps.append(c); orbit_sizes.append(len(R))
assert len(seen)==908 and len(reps)==11
witnesses={"0":{"t":[0,3,8,13,42,56],"z":[-45,-11,24,44,46,3]},"1":{"t":[0,8,27,45,49,65],"z":[-4,3,20,33,31,22]},"3":{"t":[0,30,57,74,104,112],"z":[-28,-14,30,44,6,-37]},"19":{"t":[0,30,34,39,63,75],"z":[-21,4,16,30,-3,-28]},"23":{"t":[0,23,39,58,70,88],"z":[32,19,38,43,39,-43]},"31":{"t":[0,23,32,54,81,86],"z":[27,-6,30,43,26,-32]},"1055":{"t":[0,12,19,21,48,75],"z":[-40,-49,2,44,28,-50]},"1087":{"t":[0,26,37,38,61,81],"z":[-13,-42,9,34,48,24]},"1151":{"t":[0,24,54,62,84,107],"z":[33,-34,5,43,37,17]},"3088":{"t":[0,14,28,50,61,80],"z":[-50,-28,-17,26,15,-24]},"3120":{"t":[0,12,40,41,58,88],"z":[-17,-3,-4,28,46,-45]}}
witnesses={int(k):v for k,v in witnesses.items()}
def det(a,b,c):
    return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
for code in reps:
    v=witnesses[code]
    B=[(0,0,1)]+[(1,t,z) for t,z in zip(v["t"],v["z"])]
    assert all(det(*(B[i] for i in t))*chi(code,t)>0 for t in T)
def dual(code,t):
    j=[i for i in I if i not in t]
    return parity(tuple(t)+tuple(j))*chi(code,j)
def subs(m):
    a=[0]
    for i in I:
        if m>>i&1: a += [v|1<<i for v in a]
    return a
raw={}; raw_count=0; chart_count=0
for code in reps:
    cs=[]
    for Z in T:
        z=sum(1<<i for i in Z)
        p=sum(1<<i for i in I if i not in Z and dual(code,Z+(i,))>0)
        cs.extend(((z,p),(z,127^z^p)))
    topes={p|s for z,p in cs for s in subs(z)}
    assert len(topes)==84
    for a in I:
        # dict preserves the discovery order of orientations
        orientations=dict.fromkeys(p|s for z,p in cs if z>>a&1 for s in subs(z^(1<<a)))
        assert len(orientations)==32
        chart_count+=len(orientations)
        for p in orientations:
            for sign in (0,1):
                r=(127^p^(1<<a))|(sign<<a)
                masks=tuple(sorted((q&((1<<a)-1))|((q>>(a+1))<<a) for v in topes if not ((q:=v^r)>>a&1)))
                assert len(masks)==42
                if masks not in raw: raw[masks]=(code,a,r)
                raw_count+=1
def pm(p,m):
    return sum(1<<p[i] for i in K if m>>i&1)
perms=list(permutations(K))
maps=[tuple(pm(p,m) for m in range(64)) for p in perms]
def key(a,p=None):
    return sum(1<<(p[m] if p is not None else m) for m in a)
all_seen=set(); fam=[]
for a in raw:
    if key(a) in all_seen: continue
    visible=all(1<<i in a for i in K)
    fam.append((a,visible))
    for p in maps: all_seen.add(key(a,p))
assert raw_count==4928 and chart_count==2464
assert len(raw)==2432 and len(fam)==1221 and sum(v for a,v in fam)==174
assert len(all_seen)==871680
pairs=[(1<<i)|(1<<j) for i,j in combinations(K,2)]
def depths(a):
    return tuple(min(m.bit_count() for m in a if m&e==e) for e in pairs)
# The pair map for each site permutation; invert so vector output order is fixed.
pair_maps=[]
for p in maps:
    q=[pairs.index(p[e]) for e in pairs]
    pair_maps.append(tuple(q.index(i) for i in range(15)))
V=[]; vseen=set()
for i,(a,visible) in enumerate(fam):
    if not visible: continue
    D=depths(a)
    for j,p in enumerate(pair_maps):
        d=tuple(D[k] for k in p)
        if d not in vseen:
            vseen.add(d); V.append((i,j,d))
wins=[]; tests=0
for i,(a,visible) in enumerate(fam):
    if visible: continue
    D=depths(a)
    for j,k,d in V:
        tests+=1
        if all(x<=y for x,y in zip(d,D)):
            wins.append((i,j,k)); break
    else:
        raise AssertionError(("hidden class not dominated",i,D))
assert len(V)==15957 and len(wins)==1047
print(json.dumps(dict(gp=len(GP),survivors=len(survivors),reps=reps,orbit_sizes=orbit_sizes,raw_count=raw_count,chart_count=chart_count,unique_raw=len(raw),classes=len(fam),labeled=len(all_seen),visible=sum(v for a,v in fam),visible_profiles=len(V),hidden_dominated=len(wins),tests=tests),sort_keys=True))
