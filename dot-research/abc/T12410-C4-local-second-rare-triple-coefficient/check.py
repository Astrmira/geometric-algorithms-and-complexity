from itertools import combinations,product,permutations
from math import comb
# Exhaust combinatorial wedge patterns for 3 colors with up to 3 demands each.
E=list(product(range(3),repeat=3))
def shared(a,b):return sum(x==y for x,y in zip(a,b))
cases=[0]*4
for T in combinations(E,3):
  S=[[shared(a,b) for b in T] for a in T]
  if not any(sum(S[i][j]>0 for j in range(3) if j!=i)==2 for i in range(3)):continue
  cnt=[len({t[c] for t in T}) for c in range(3)];n=sum(cnt)
  assert n<=7 and n>=5
  if max(cnt)==3:
    cases[0]+=1
  elif n==5:
    assert sorted(cnt)==[1,2,2]
    assert any(sum(S[i][j]==2 for j in range(3) if j!=i)==2 for i in range(3))
    cases[1]+=1
  else:
    assert n==6 and cnt==[2,2,2]
    if any(S[i][j]==2 for i,j in combinations(range(3),2)):
      i,j=next((i,j) for i,j in combinations(range(3),2) if S[i][j]==2)
      k=3-i-j
      merge={(c,T[l][c]) for c in range(3) for l in [i,j]}
      other={(c,T[k][c]) for c in range(3)}
      assert len(merge)==4 and len(merge&other)==1
      cases[2]+=1
    else:
      assert all(S[i][j]==1 for i,j in combinations(range(3),2))
      for c in range(3):assert sorted([sum(T[j][c]==x for j in range(3)) for x in set(t[c] for t in T)])==[1,2]
      assert all(sum(sum(T[j][c]==T[i][c] for j in range(3))==2 for c in range(3))==2 for i in range(3))
      cases[3]+=1
# Exhaust all simple graphs up to six vertices for deterministic wedge bound.
graphs=0
for N in range(1,7):
  P=list(combinations(range(N),2))
  for mask in range(1<<len(P)):
    ed=[e for j,e in enumerate(P) if mask>>j&1];m=len(ed)
    deg=[0]*N
    for x,y in ed:deg[x]+=1;deg[y]+=1
    W=sum(comb(d,2) for d in deg)
    nu=max(s.bit_count() for s in range(1<<N) if all(not(s>>x&1 and s>>y&1) for x,y in ed))
    assert N-m<=nu<=N-m+W
    graphs+=1
from fractions import Fraction as F
sc=0
for k in range(2,30):
  n=F(k**3);H=F(1,k**4);S=n**3*H**2;D=S*S;mu=D*H;L=mu*mu/H
  assert L==1 and S**10*H**2==D*L**2
  assert S**14*H**3==D*L**3 and H**-2*mu**5==D*L*mu**2
  assert S**12*H**3==L**3 and n**30*H**22==D*L**2
  sc+=5
print("MATCH",*cases,graphs,sc)
