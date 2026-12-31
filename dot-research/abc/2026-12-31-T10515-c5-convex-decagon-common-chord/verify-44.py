
from itertools import combinations as C
from hashlib import sha256
import json
n=10;a,c=0,5
def mask(T):return sum(1<<i for i in T)
T=list(map(mask,C(range(n),3)));F=list(map(mask,C(range(n),5)))
e=mask((a,c));U=mask(range(1,5));L=mask(range(6,10))
allowed=[t for t in T if t&e or t&U==t or t&L==t]
cyc={mask((i,(i+1)%n,(i+2)%n))for i in range(n)}
assert cyc<=set(allowed)
def weak(x,y):
 # A and B are disjoint signed differences. Alternating four labels
 # in cyclic order have exactly the two possible A/B sign strings.
 A=x&~y;B=y&~x
 return not any(((A>>i)&1 and (B>>j)&1 and (A>>k)&1 and (B>>l)&1)or
   ((B>>i)&1 and (A>>j)&1 and (B>>k)&1 and (A>>l)&1)for i,j,k,l in C(range(n),4))
assert all(weak(x,y)for x in cyc for y in allowed)
V=[t for t in allowed if t not in cyc]
# Sort by numeric mask for deterministic cross-language bank.
V=sorted(V);m=len(V);ALL=(1<<m)-1
adj=[sum(1<<j for j,v in enumerate(V)if i!=j and weak(w,v))for i,w in enumerate(V)]
# Enumerate via Bron-Kerbosch with the least available pivot, independently
# from the discovery implementation's maximum-degree pivot.
cl=[]
def bk(R,P,X):
 if not P|X:
  cl.append(R);return
 pivot=((P|X)&-(P|X)).bit_length()-1
 cand=P&~adj[pivot]
 while cand:
  b=cand&-cand;cand^=b;i=b.bit_length()-1
  bk(R|b,P&adj[i],X&adj[i])
  P^=b;X|=b
bk(0,ALL,0);cl.sort()
assert len(cl)==len(set(cl)) and all(x.bit_count()==12 for x in cl)
for x in cl:
 # Explicit maximality and clique validity independent of search state.
 ext=ALL
 z=x
 while z:
  b=z&-z;z^=b;i=b.bit_length()-1
  assert x&~(adj[i]|b)==0
  ext&=adj[i]
 assert not ext
assert len(cl)==22888
bank=sha256(b''.join(x.to_bytes(8,'little')for x in cl)).hexdigest()
# Each clique plus all ten cyclic intervals yields a family of allowed triples.
# For each clique compute its exact five-set safety mask; then invert it.
def covered(t):
 return sum(1<<j for j,s in enumerate(F)if s&t==t)
cov=[covered(t)for t in V]
cc=0
for t in cyc:cc|=covered(t)
NF=(1<<len(F))-1;safe=[]
inv=[0]*len(F)
for i,x in enumerate(cl):
 z=x;v=cc
 while z:
  b=z&-z;z^=b;v|=cov[b.bit_length()-1]
 S=NF^v;safe.append(S)
 z=S
 while z:
  b=z&-z;z^=b;inv[b.bit_length()-1]|=1<<i
safe_sha=sha256(b''.join(x.to_bytes(32,'little')for x in safe)).hexdigest()
# Distinct exact global coverage check, not pairwise discovery loop:
# every second clique must share a safe-five label with each first.
N=(1<<len(cl))-1;bad=0;single=0;two=0;min_safe=252;exact_two=None
for ii,S in enumerate(safe):
 z=S;seen=0;twice=0;thrice=0
 while z:
  b=z&-z;z^=b;X=inv[b.bit_length()-1]
  thrice|=twice&X;twice|=seen&X;seen|=X
 bad+=len(cl)-seen.bit_count()
 single+=(seen&~twice).bit_count()
 e2=twice&~thrice;two+=e2.bit_count()
 if exact_two is None and e2:
  jj=(e2&-e2).bit_length()-1;exact_two=[ii,jj,[(F[k])for k in range(len(F))if ((safe[ii]&safe[jj])>>k)&1]]
 min_safe=min(min_safe,S.bit_count())
print(json.dumps(dict(n=n,split=[4,4],allowed=len(allowed),noninterval=m,maximal_cliques=len(cl),clique_extra_size=12,unordered_pairs=len(cl)*(len(cl)+1)//2,ordered_pairs=len(cl)**2,no_common_safe_ordered=bad,single_common_safe_ordered=single,two_common_safe_ordered=two,example_exact_two=exact_two,min_single_family_safe=min_safe,bank_sha256=bank,safety_sha256=safe_sha)))
assert not bad
