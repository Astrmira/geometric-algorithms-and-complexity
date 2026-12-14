"""All-pole upper uses integer circuits only; optional census filters maximal complements."""
from pathlib import Path
from itertools import combinations, product
import sys
p=Path(__file__).resolve().parent
r=p.parent if len(sys.argv)<2 else Path(sys.argv[1])
X=[tuple(map(int,l.split())) for l in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
V=[[*x,sum(v*v for v in x),1] for x in X]
def det(M):
 if len(M)==1:return M[0][0]
 return sum((-1)**j*x*det([row[:j]+row[j+1:] for row in M[1:]]) for j,x in enumerate(M[0]))
C=[]
for line in (p/'all-circuits.txt').read_text().splitlines():
 *v,k=map(int,line.split())
 assert len(set(v))==len(v)==6 and min(v)>=0 and max(v)<135 and k in (2,3)
 W=[V[i] for i in v]
 b=[(-1)**i*det(W[:i]+W[i+1:]) for i in range(6)]
 assert all(b) and all((x*b[0]>0)==(i<k) for i,x in enumerate(b))
 assert all(sum(v*w for v,w in zip(col,b))==0 for col in zip(*W))
 C.append((tuple(sorted(v[:k])),set(v[k:])))
F={frozenset(map(int,l.split())) for l in (p/'nets.txt').read_text().splitlines()}
assert len(F)==16
for U in F:
 assert len(U)==48 and U<=set(range(135))
 K={t for t,B in C if set(t)<=U and U.isdisjoint(B)}
 for t in combinations(sorted(U),3):
  assert t in K or any(a in K for a in combinations(t,2))
print(len(C),'signed circuits;',len(F),'universal 87-site nets; checked',16*17296,'triples')
print('Common net sites',135-len(set.union(*map(set,F))),'common omitted sites',len(set.intersection(*map(set,F))))
E=[]
for row in (p/'outside.txt').read_text().splitlines():
 a,b,c,x,y,z=map(int,row.split())
 T={a,b,c}
 q=[sum((10**6*v-w)**2 for v,w in zip(t,[x,y,z])) for t in X]
 assert len(T)==3 and min(q[i] for i in T)>max(q[i] for i in range(135) if i not in T)
 E.append(T)
print(len(E),'strict exterior triples')
if len(sys.argv)>2:
 G=list(map(int,(r/'c7-grid-strong-net-75/groups.txt').read_text().split()))
 A=[[i for i in range(135) if G[i]==g] for g in range(5)]
 Q=[[0,1,2,3,2],[1,0,1,1,2],[2,1,0,0,2],[3,1,0,0,3],[2,2,2,3,0]]
 D=[a for a in product(range(16),repeat=5) if sum(a)==15 and all(a[i]+a[j]>=Q[i][j] for j in range(5) for i in range(j))]
 assert len(D)==1744 and max(map(max,D))==11
 rows=Path(sys.argv[2]).read_text().splitlines()
 assert rows[-1]=='deficit 15 patterns 1744 nodes 1055021'
 H=set()
 for row in rows[:-1]:
  masks=list(map(int,row.split()))
  assert len(masks)==5 and all(0<=m<2**27 for m in masks)
  U=frozenset(i for g,m in enumerate(masks) for j,i in enumerate(A[g]) if m>>j&1)
  assert len(U)==48 and U not in H
  H.add(U)
 assert len(H)==10033 and F=={U for U in H if not any(t<=U for t in E)}
 print('1744 profiles;',len(H),'base survivors;',len(F),'signed optima')
U=frozenset(map(int,(p/'nets.txt').read_text().splitlines()[0].split()))
M={8,9,19,29,30,52,57,58,61,64,70,71,72,74,76,77,82,85,89,98,113,116,123}
assert len(M)==23 and not M&U
K={t for t,B in C if set(t)<=U and (M|U).isdisjoint(B)}
for t in combinations(sorted(U),3):
 assert t in K or any(a in K for a in combinations(t,2))
print(len(M),'arbitrary simultaneous movers; fixed core 112; selected 64; covered 17296 triples')
