from random import Random
from itertools import product
rng=Random(88)
tot=[0]*5
def words(d):
 return [''.join(x) for x in product('01',repeat=d)]
def audit(d,chains,F,L,full):
 D=d+1
 for f in range(0,D,L):
  e=min(d,f+L-1)
  for y in words(f):
   for chain in chains:
    first={}
    bad={}
    for a in chain:
     h=lambda i:max(d-i-a,0)
     C={}
     for s,t in F[a]:
      if t[:f]==y:
       for j in range(h(e),h(f)+1):
        C.setdefault(s[:j],set()).add(t[:e])
     G={z:[] for z in words(h(e))}
     for u in words(h(f)):
      z=u[:h(e)]
      if C.get(z,set())==C.get(u,set()):G[z].append(u)
     for X in words(d):
      z=X[:h(e)];v=X[:h(f)]
      for t in C.get(z,set()):
       key=X,t
       first.setdefault(key,a)
       if t not in C.get(v,set()):
        assert a-first[key]<L
        tot[0]+=1
       tot[1]+=1
      for i in range(f,e+1):
       if X[d-i:]!='0'*i or (not full and rng.randrange(3)):continue
       if not any(u[:h(i)]==X[:h(i)] for u in G[z]):
        assert C.get(v,set())<C.get(z,set())
        key=X,i
        bad[key]=bad.get(key,0)+1
        assert bad[key]<=L*2**(e-f)
        tot[2]+=1
     for s,t in F[a]:
      if t[:f]!=y:continue
      z=s[:h(e)]
      ok=[i for i in range(f,e+1) if any(u[:h(i)]==s[:h(i)] for u in G[z])]
      if ok:
       assert ok==list(range(min(ok),e+1))
       u=next(u for u in G[z] if u[:h(ok[0])]==s[:h(ok[0])])
       assert all(u[:h(i)]==s[:h(i)] for i in ok)
       assert any(x[:h(f)]==u and v[:e]==t[:e] for x,v in F[a])
       tot[3]+=1
      tot[4]+=1
for d in [1,2]:
 pairs=list(product(words(d),repeat=2))
 if d==1:
  for times in product(range(3),repeat=4):
   F=[[q for q,b in zip(pairs,times) if b<=a] for a in range(2)]
   audit(d,[[0,1]],F,2,True)
 else:
  for mask in range(1<<16):
   F=[[q for j,q in enumerate(pairs) if mask>>j&1]]*3
   audit(d,[[0,1,2]],F,3,True)
for d in range(3,8):
 for _ in range(10):
  D=d+1;m=rng.randrange(1,D+1)
  chains=[list(range(i,D,m)) for i in range(m)]
  F=[[] for i in range(D)]
  for chain in chains:
   for s,t in product(words(d),repeat=2):
    if rng.randrange(2**(d-1)):continue
    for a in chain[rng.randrange(len(chain)+1):]:
     F[a].append((s,t))
  audit(d,chains,F,rng.randrange(1,D+1),False)
print("PASS loss windows, appearances, bad padded cells, nonempty suffixes, paths:",*tot)
