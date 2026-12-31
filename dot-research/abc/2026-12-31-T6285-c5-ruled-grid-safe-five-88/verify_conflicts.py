# Independent exact enumeration: choose undominated vertex, branch by first selected closed neighbor.
import itertools,collections,json,sys
from pathlib import Path
D=Path(__file__).resolve().parent;C=itertools.combinations;G=list(itertools.product(range(4),repeat=2));N=16
def match(I):return len({G[i][0]for i in I})==len(I)==len({G[i][1]for i in I})
T=[I for I in C(range(16),3)if match(I)];TI={t:i for i,t in enumerate(T)}
def crossing_pairs(a,b):
 # Combinatorial crossing predicate via the two row/column intersections, independent of the primary O-loop.
 if len(set((*a,*b)))!=4:return False
 for p,r in [(a[0],a[1]),(a[1],a[0])]:
  i,j=G[p];u,v=G[r]
  if i==u or j==v:continue
  # Intersection O=(i,v): p on row i, r on column v. Seek opposite pair s,t on these lines.
  for s,t in [b,b[::-1]]:
   k,l=G[s];w,z=G[t]
   if k!=i or z!=v or l==v or w==i:continue
   if (j-v)*(l-v)<=0 or (u-i)*(w-i)<=0:continue
   if (abs(j-v)-abs(l-v))*(abs(u-i)-abs(w-i))<0:return True
 return False
E=[]
for i,j in C(range(len(T)),2):
 if any(crossing_pairs(a,b) for a in C(T[i],2)for b in C(T[j],2)):E.append((i,j))
F=[]
for I in C(range(16),5):
 if any((G[i][0]==G[j][0]and abs(G[i][1]-G[j][1])==1)or(G[i][1]==G[j][1]and abs(G[i][0]-G[j][0])==1)for i,j in C(I,2)):continue
 F.append((I,[TI[J]for J in C(I,3)if J in TI]))
assert len(T)==96 and len(E)==898 and len(F)==304
# compare graph reconstructed by independently generated crossing configurations
S=json.loads((D/'conflicts2.json').read_text());assert [list(t)for t in T]==S['T'] and [list(e)for e in E]==[x[:2]for x in S['edges']];assert [[list(I),L]for I,L in F]==S['F']
A=[1<<i for i in range(len(T))];B=[0]*len(T)
for i,j in E:A[i]|=1<<j;A[j]|=1<<i
for i,(I,L) in enumerate(F):
 for j in L:B[j]|=1<<i
full=(1<<len(T))-1;cnt=collections.Counter();nodes=0;best=305;bestS=0

def rec(av,dom,cover,chosen):
 global nodes,best,bestS
 nodes+=1
 if dom==full:
  m=len(F)-cover.bit_count();cnt[m]+=1
  if m<best:best=m;bestS=chosen
  return
 unknown=full&~dom;p=0;k=100
 while unknown:
  b=unknown&-unknown;i=b.bit_length()-1;unknown^=b;q=A[i]&av;c=q.bit_count()
  if not c:return
  if c<k:k=c;p=q
  if c==1:break
 while p:
  b=p&-p;v=b.bit_length()-1;p^=b
  rec(av&~A[v],dom|A[v],cover|B[v],chosen|b)
  av^=b
rec(full,0,0,0)
# Independent proof of exact agreement with BK distribution (histogram not merely minimum).
lines=(D/'exact.out').read_text().splitlines();expected={int(x.split()[0]):int(x.split()[1])for x in lines[2:]};assert dict(cnt)==expected
# Check witness independent and maximal, check its actual uncovered count.
chosen=[i for i in range(len(T))if bestS>>i&1];assert all(not(A[i]>>j&1)for i,j in C(chosen,2));assert (lambda a: a)(sum(cnt.values()))==44620;coverage=0
for i in chosen:coverage|=B[i]
assert len(F)-coverage.bit_count()==best==88
# Simple direct 20-disjoint-pairs certificate, independent of optimization used to find it.
M=S['matching'];assert len(M)==20 and len({i for e in M for i in e})==40
for i,j in M:assert all(tuple(sorted((a,b)))in E for a,b in itertools.product(F[i][1],F[j][1]))
print(json.dumps({'nodes':nodes,'maximal_sets':sum(cnt.values()),'minimum_uncovered':best,'histogram':dict(sorted(cnt.items())),'witness_ids':chosen,'witness_matching_triples':[T[i]for i in chosen],'matching_certificate':[[F[i][0],F[j][0]]for i,j in M]},indent=2,sort_keys=True))
