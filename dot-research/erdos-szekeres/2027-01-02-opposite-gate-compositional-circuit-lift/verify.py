from pathlib import Path
from itertools import combinations
from collections import Counter
import json,hashlib
P=Path(__file__).resolve().parent
A=json.loads((P/'parent-signs.json').read_text());B=json.loads((P/'extension-signs.json').read_text());R=json.loads((P/'lift-circuit-result.json').read_text())
I=dict(zip(combinations(range(11),3),A));J=dict(zip(combinations(range(12),3),B));assert len(I)==165 and len(J)==220
v=R['parent_deleted'];a,b=R['split'];mp={u:x for u,x in zip([i for i in range(12)if i not in(a,b)],[i for i in range(11)if i!=v])};mp[a]=v;mp[b]=v
def sgn(C,t):return C[tuple(sorted(t))]*(-1)**sum(t[i]>t[j]for i in range(3)for j in range(i+1,3))
def check_ineq(C,Z,big,small):
 assert big in(0,1,2)and small in(0,1,2)and big!=small
 S=[sgn(C,p)*sgn(C,q)*(-1 if k==1 else 1)for k,(p,q)in enumerate(Z)];assert S.count(S[big])==1
for t in combinations([u for u in range(12)if u not in(a,b)],3):assert sgn(J,t)==sgn(I,tuple(mp[x]for x in t))
F0,F1=Counter(),Counter();G0,G1=Counter(),Counter();D=Counter();D_B=Counter();W=Counter();transfers=[];C=Counter()
for row,cat in zip(R['rows'],R['categories']):
 m,x,p,q,r,s,big,small=row;assert type(m)==int and m==1 and len({x,p,q,r,s})==5 and all(0<=u<12 for u in(x,p,q,r,s))
 Z=[((x,p,q),(x,r,s)),((x,p,r),(x,q,s)),((x,p,s),(x,q,r))];check_ineq(J,Z,big,small)
 for u in Z[big]:F0[tuple(sorted(u))]+=m
 for u in Z[small]:F1[tuple(sorted(u))]+=m
 if cat=='old':
  assert len({mp[u]for u in(x,p,q,r,s)})==5
  A0=[tuple(tuple(mp[u]for u in t)for t in Q)for Q in Z];check_ineq(I,A0,big,small)
  for t in A0[big]:G0[tuple(sorted(t))]+=m
  for t in A0[small]:G1[tuple(sorted(t))]+=m
  for k,sg in((big,1),(small,-1)):
   for t in Z[k]:
    if a in t:D[tuple(sorted(u for u in t if u!=a))]+=m*sg
    if b in t:D_B[tuple(sorted(u for u in t if u!=b))]+=m*sg
  C['A' if a in (x,p,q,r,s) else'B' if b in (x,p,q,r,s)else'unchanged']+=1
 else:
  assert cat=='transfer' and {a,b}<={x,p,q,r,s}
  # The two chosen products project to the same ordered determinant-pair multiset.
  M0=[tuple(sorted(mp[u]for u in t))for t in Z[big]];M1=[tuple(sorted(mp[u]for u in t))for t in Z[small]]
  assert all(len(set(t))==3 for t in M0+M1)and Counter(M0)==Counter(M1)
  # One factor uses A and one B on each side, and the swapped A pairs are distinct.
  Q0=[tuple(sorted(u for u in t if u!=a))for t in Z[big]if a in t];Q1=[tuple(sorted(u for u in t if u!=a))for t in Z[small]if a in t];assert len(Q0)==len(Q1)==1 and Q0[0]!=Q1[0]
  e,f=Q0[0],Q1[0];W[e]+=m;W[f]-=m;transfers.append((e,f,m));C['transfer']+=1
assert F0==F1 and sum(F0.values())==62
assert G0==G1 and sum(G0.values())==58
assert all(D[k]+D_B[k]==0 and D[k]+W[k]==0 for k in set(D)|set(D_B)|set(W))
assert C=={'A':10,'B':4,'unchanged':15,'transfer':2}
assert {(e,f,m)for e,f,m in transfers}=={((2,5),(4,5),1),((2,8),(5,8),1)}
assert {k:v for k,v in D.items()if v}=={(2,5):-1,(4,5):1,(2,8):-1,(5,8):1}
print('MATCH exact split lift old29 strict unit GP rows, new31 strict unit rows; 58/62 determinants each side',flush=True)
print('MATCH A/B row assignment',C,'A-layer residual',{k:v for k,v in D.items()if v},'transfer edges',transfers,flush=True)
# The previous independent full minor-minimal packet verifies the actual 12 proper deletions.
# This packet directly verifies the nonrealizable parent and extension without requiring that certificate.
print('MATCH exact determinant-ratio compositional circuit lift',flush=True)
