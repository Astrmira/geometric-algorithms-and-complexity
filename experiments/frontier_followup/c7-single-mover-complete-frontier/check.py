import hashlib,json,math
from fractions import Fraction as F
from collections import Counter
from itertools import permutations
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
front=Path(sys.argv[1]) if len(sys.argv)>1 else here.parent/'c7-550-local-exact-frontier'
old=Path(sys.argv[2]) if len(sys.argv)>2 else here.parent/'c7-550-full-both'
Z=json.loads((front/'SITES.json').read_bytes())
assert hashlib.sha256((front/'SITES.json').read_bytes()).hexdigest()=='e2526f6f978a165ef22f3f00b7e7d111875fb2f4a94e341717cef769ec3a8284'
D=int(Z['D'])
I=[tuple(map(int,p)) for p in Z['P']]
assert len(I)==135 and len(set(I))==135
P=[tuple(F(x,D) for x in p) for p in I]
R=json.loads((front/'BLOCKERS.json').read_bytes())
f=(old/'FAST.jsonl').read_bytes()
assert hashlib.sha256(f).hexdigest()==R['reference_fast_sha256']
absent={tuple(x['targets']) for x in json.loads(f.splitlines()[-1])['negative']}
assert len(absent)==71 and absent=={tuple(r['target']) for r in R['traces']}
perms=[((-1)**sum(a>b for j,a in enumerate(p) for b in p[j+1:]),p) for p in permutations(range(3))]
def det(A):return sum(s*math.prod(A[i][p[i]] for i in range(3)) for s,p in perms)
def sq(p):return sum(x*x for x in p)
def signed_robust(T,S,eps):
    assert len(S)==len(set(S))==5 and set(S)<=set(range(135))
    K=[[P[j][k]-P[S[0]][k] for k in range(3)] for j in S]
    cc=[];B=[]
    for i in range(5):
        U=K[:i]+K[i+1:]
        A=[[x-y for x,y in zip(p,U[0])] for p in U[1:]]
        cc.append((-1)**i*det(A))
        m=sum(abs(A[r][c]*A[s][d]-A[s][c]*A[r][d]) for r in range(3) for s in range(r+1,3) for c in range(3) for d in range(c+1,3))
        B.append(2*m+8*eps*sum(abs(x) for p in A for x in p)+48*eps**2)
    if any(c<0 for j,c in zip(S,cc) if j in T):cc=[-c for c in cc]
    assert sum(cc)==0 and all(sum(c*p[k] for c,p in zip(cc,K))==0 for k in range(3))
    assert all((c if j in T else -c)>2*eps*b for j,c,b in zip(S,cc,B))
    L=sum(c*sq(p) for c,p in zip(cc,K))
    E=sum(b*sum((1+abs(x))**2 for x in p)+abs(c)*sum(1+2*abs(x) for x in p) for p,c,b in zip(K,cc,B))
    assert L>2*eps*E
pairs=set()
for r in R['traces']:
    T=tuple(r['target'])
    for S in r['supports']:signed_robust(T,S,F(1,2**98))
    pairs.update((T,j) for j in set.intersection(*(set(s) for s in r['supports'])))
seen=set();gains=Counter();draw=Counter()
for l in (here/'OUT.jsonl').read_text().splitlines():
    row=json.loads(l);T=tuple(row['T']);j=row['j'];key=T,j
    assert key in pairs-seen;seen.add(key)
    if 'support' in row:
        assert j not in row['support']
        signed_robust(T,row['support'],F(1,2**80))
        continue
    assert j in T
    C=[F(int(p),int(q)) for p,q in row['C']]
    assert len(C)==3
    val=[sq(p)-2*sum(x*y for x,y in zip(p,C)) for p in I]
    assert max(val[i] for i in T if i!=j)<min(val[i] for i in range(135) if i not in T and i!=j)
    gains[j]+=1;draw[T]+=1
assert seen==pairs and len(draw)==len(absent)
assert len(pairs)==220 and len(gains)==83 and sum(gains.values())==180
print(json.dumps({'checked_pairs':len(seen),'strict_negative_supports':len(seen)-sum(gains.values()),'positive_deleted_instances':sum(gains.values()),'positive_movers':len(gains),'per_mover_gain_histogram':dict(sorted(Counter(gains.values()).items())),'all_positives_require_mover_inside':True,'max_potential_gains':max(gains.values()),'robust_single_mover_excluded':135-len(gains)},sort_keys=True))
