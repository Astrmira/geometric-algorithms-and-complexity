#!/usr/bin/env python3
"""Exact necessary ordered orientation patterns for arbitrary occupied subset of 2x2 middle types."""
import itertools,json,collections,pathlib
T=[0,1,3,5,7,15]
def rect(u,c):return sum(1<<(2*i+j) for i in range(u) for j in range(c))
def comp(t):return 15^sum(1<<(3-i) for i in range(4) if t>>i&1)
def dp(order,mask,subset=None,reverse=False):
 n=len(order);I={t:i for i,t in enumerate(itertools.combinations(range(n),3))};S=list(range(n)) if subset is None else list(subset);S=S[::-1] if reverse else S;U={};H={};O={i:0 for i in S}
 for j in reversed(range(len(S))):
  for i in range(j):
   x,y=S[i],S[j];u=c=1
   for k in range(j+1,len(S)):
    z=S[k];bit=mask>>I[tuple(sorted((x,y,z)))]&1
    if bit:u=max(u,1+U[y,z])
    else:c=max(c,1+H[y,z])
   if u>2 or c>2:return None
   U[x,y]=u;H[x,y]=c;O[x]|=rect(u,c)
 return O,U,H
R=[];stats=collections.Counter()
for m in range(1,7):
 for X in itertools.combinations(T,m):
  for o in itertools.permutations(X):
   if any(o[j]&~o[i]==0 for i in range(m) for j in range(i)):continue
   # larger nested types before smaller: forbidden smaller before strict superset
   I={t:i for i,t in enumerate(itertools.combinations(range(m),3))}
   for s in range(1<<len(I)):
    stats[m,'all']+=1
    if any(sum(a!=b for a,b in zip(z,z[1:]))>1 for q in itertools.combinations(range(m),4) for z in [[s>>I[t]&1 for t in itertools.combinations(q,3)]]):continue
    stats[m,'signotope']+=1
    A=dp(o,s);B=dp(o,s,reverse=True)
    if A is None or B is None:continue
    O,U,H=A;inc=B[0]
    if any(O[i]&~o[i] or o[i]&~comp(inc[i]) for i in range(m)):continue
    if any(not any((o[i]&~o[j])>>z&1 and z//2+1>=u and z%2+1>=H[i,j] for z in range(4)) for (i,j),u in U.items()):continue
    stats[m,'rank']+=1
    ok=True
    for i,t in enumerate(o):
     L=[j for j,q in enumerate(o) if not(q&~t)];Upp=[j for j,q in enumerate(o) if not(t&~q)]
     if set(o[j] for j in L)=={q for q in T if not(q&~t)}:
      if dp(o,s,L)[0][i]!=t:ok=False
     if set(o[j] for j in Upp)=={q for q in T if not(t&~q)}:
      if comp(dp(o,s,Upp,True)[0][i])!=t:ok=False
    if not ok:continue
    R.append(dict(order=o,mask=s));stats[m,'retained']+=1
# full case must exactly match prior twenty-signature bank
Q=json.load(open('central-full-middle-signotope20.json'));assert { (tuple(q['order']),q['mask']) for q in R if len(q['order'])==6}=={(tuple(q['order']),q['mask']) for q in Q}
pathlib.Path('partial-middle-pattern-catalogue.json').write_text(json.dumps(R,separators=(',',':')))
print(dict(stats));print('TOTAL',len(R))
