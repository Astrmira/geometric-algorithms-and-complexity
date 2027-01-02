from pathlib import Path
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import json
P=Path(__file__).resolve().parent
def sg(z):return(z>0)-(z<0)
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def det(a,b,c):return cr(sub(b,a),sub(c,a))
def check(r):
 U=r['labels'];Q=dict(zip(U,r['points']));assert 0 in Q and 3 in Q;d=sub(Q[3],Q[0]);D=sum(x*x for x in d);assert D>0;S={};C={};cnt=Counter()
 for i in U:
  if i in(0,3):continue
  w=sub(Q[i],Q[0]);h=cr(d,w);j=sum(a*b for a,b in zip(d,w));assert h
  u,v=F(j,h),F(D-j,h);s=sg(h);assert s*(u+v)>0 and F(u,u+v)==F(j,D)and F(1,u+v)==F(h,D)
  S[i]=s;C[i]=(u,v);cnt['inverse']+=1
 W=[i for i in U if i not in(0,3)];Z=[i for i in U if i>=6];assert len(W)==len(C)
 for i,j in combinations(W,2):
  a,b=C[i],C[j];assert S[i]*S[j]*sg(a[0]-b[0])==sg(det(Q[0],Q[i],Q[j]))
  assert -S[i]*S[j]*sg(a[1]-b[1])==sg(det(Q[3],Q[i],Q[j]))
  cnt['two_gate_signs']+=2
 for i,j,k in combinations(W,3):
  assert -S[i]*S[j]*S[k]*sg(det(C[i],C[j],C[k]))==sg(det(Q[i],Q[j],Q[k]));cnt['finite_triple']+=1
 for i in W:assert S[i]==sg(det(Q[0],Q[3],Q[i]));cnt['gate_triple']+=1
 X=sorted(Z,key=lambda i:C[i][0]);Y=sorted(Z,key=lambda i:C[i][1]);assert X==Y
 assert all(C[i][0]<C[j][0]and C[i][1]<C[j][1]for i,j in zip(X,X[1:]))
 assert [S[i]for i in X]==sorted(S[i]for i in X)
 cnt['inner_pair_chain']+=len(list(combinations(Z,2)))
 V0=[i for i in X if S[i]<0][::-1]+[i for i in X if S[i]>0][::-1]
 assert all(det(Q[0],Q[i],Q[j])>0 and det(Q[3],Q[i],Q[j])<0 for i,j in combinations(V0,2))
 if all(i in Q for i in range(6)):
  assert [S[i]for i in (1,2,4,5)]==[-1,-1,1,1]
  for i in Z:
   u,v=C[i];s=S[i]
   for a in (1,5):assert s*(u-C[a][0])>0
   for a in (2,4):assert s*(v-C[a][1])>0
   for a,b in ((1,2),(4,5)):assert -s*det(C[a],C[b],C[i])>0
   # Original hull edge orientations are positive; converse uses the preceding six inequalities.
   assert all(det(Q[a],Q[(a+1)%6],Q[i])>0 for a in range(6));cnt['outer_cell_checks']+=6
  cnt['full_hull_stocks']+=1
 cnt['stocks']+=1;return cnt
if __name__=='__main__':
 A=json.loads((P/'actual-stocks.json').read_text());C=Counter()
 for r in A:C+=check(r)
 print('MATCH projective inverse, sign identities, two total orders and hull halfplane cells',dict(C),flush=True)
