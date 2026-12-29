from fractions import Fraction as F
from collections import Counter
from itertools import combinations,product
from math import comb
import random,json
R=random.Random(43620261229); C=Counter()

# Exact conditional neighbor distributions and repetition-event binomial domination.
for k in range(4,9):
 for a in range(2,k):
  for p in (F(1,4),F(1,8)):
   atom={1:(1-p)**(a-2)}
   atom.update({b:p*(1-p)**(a-b-1) for b in range(2,a)})
   assert sum(atom.values())==1 and all(v<=p for b,v in atom.items() if b!=1)
   lit=Counter()
   for bits in product((0,1),repeat=a-2):
    b=max([1]+[i+2 for i,q in enumerate(bits) if q])
    lit[b]+=p**sum(bits)*(1-p)**(len(bits)-sum(bits))
    C['literal_neighbor_atoms']+=1
   assert dict(lit)==atom
   for r in range(1,5):
    mass=Counter()
    for seq in product(atom,repeat=r):
     seen=set();rep=0;v=F(1)
     for b in seq:
      v*=atom[b]
      if b==1:continue
      if b in seen:rep+=1
      seen.add(b)
     mass[rep]+=v
     C['conditional_repetition_sequences']+=1
    assert sum(mass.values())==1
    for d in range(1,r+1):
     assert sum(v for j,v in mass.items() if j>=d)<=comb(r,d)*(r*p)**d
     C['exact_tail_bounds']+=1
   C['conditional_neighbor_distributions']+=1

def edge(a):return set(zip(a,a[1:]))
def present(a,S):return any(x in S and y in S for x,y in zip(a,a[1:]))
for t,reps in ((2,8),(3,4),(4,2)):
 m=t**3;k=t**4;den=t**2
 for z in range(reps):
  P={};Q={};colors=[];maxD=0
  for i in range(m):
   cnt=Counter();ret=Counter()
   for j in range(m):
    if i==j:continue
    p=[1]+[x for x in range(2,k) if R.randrange(den)==0]+[k];P[i,j]=p
    cnt.update(zip(p,p[1:]));ret.update(p)
   M={e for e,n in cnt.items() if n>=2 and e[1]-e[0]>=2}
   A={x:set() for x in range(2,k)}
   for a,b in M:
    if a!=1 and b!=k:A[a].add(b);A[b].add(a)
   D=max(map(len,A.values()),default=0);maxD=max(maxD,D)
   col={}
   for a in A:col[a]=next(z for z in range(D+1) if z not in {col[b] for b in A[a] if b in col})
   assert len(set(col.values()))<=D+1 and all(col[a]!=col[b] for a in A for b in A[a])
   colors.append(col);C['collision_graph_coloring_edges']+=sum(map(len,A.values()))//2
   # Literal neighbor repetition independently contains every collision.
   seen={a:[Counter(),Counter()] for a in range(2,k)}
   for j in range(m):
    if i==j:continue
    old=P[i,j]
    for a,b in zip(old,old[1:]):
     if a!=1 and b!=k:seen[a][1][b]+=1;seen[b][0][a]+=1
    new=[1]
    for a,b in zip(old,old[1:]):new.extend(range(a+1,b+1) if (a,b) in M else [b])
    assert new==sorted(set(new))
    E=edge(new);O=edge(old)
    assert O-M<=E and not E&M
    Q[i,j]=new;C['literal_refinement_paths']+=1;C['original_edge_preservation_checks']+=len(O)
   for a,L in seen.items():
    repetitions=sum(max(0,n-1) for c in L for n in c.values())
    assert len(A[a])<=repetitions
    assert sum(sum(c.values()) for c in L)<=2*ret[a]
    C['literal_neighbor_repeat_degree_checks']+=1
   count2=Counter(e for j in range(m) if i!=j for e in zip(Q[i,j],Q[i,j][1:]))
   assert all(b-a==1 or n==1 for (a,b),n in count2.items())
   C['temporal_unique_edge_checks']+=len(count2)
  for trial in range(5):
   S=[{x for x in range(1,k+1) if R.randrange(3)==0} for _ in range(m)]
   for i,j in combinations(range(m),2):
    if present(Q[i,j],S[i]) and present(Q[j,i],S[j]):
     for a,b in zip(Q[i,j],Q[i,j][1:]):
      if a in S[i] and b in S[i]:S[i].remove(b)
   for i,j in combinations(range(m),2):assert not(present(Q[i,j],S[i]) and present(Q[j,i],S[j]))
   co=Counter(colors[i][a] for i,s in enumerate(S) for a in s if a in colors[i])
   if not co:continue
   z=max(co,key=co.get)
   Z=[{a for a in s if colors[i].get(a)==z} for i,s in enumerate(S)]
   assert sum(map(len,Z))*(maxD+1)>=sum(map(len,S))-2*m
   for i,j in combinations(range(m),2):
    assert not(present(P[i,j],Z[i]) and present(P[j,i],Z[j]))
    C['literal_color_transfer_pairs']+=1
   C['literal_color_transfer_samples']+=1
  C['complete_random_systems']+=1
print(json.dumps(C,indent=2,sort_keys=True))
