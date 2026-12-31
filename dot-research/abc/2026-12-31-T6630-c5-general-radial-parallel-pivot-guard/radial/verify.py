"""Exact pivot-guard selection for arbitrary profiles, tie events, and actual ball controls."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import catalogue,row,dot,mask,det
from circuits import verify
from paired import balanced
import json,math
D=Path(__file__).parent
# At most 8 occupied rays in 3D. Rational unit directions; all pair products literal.
def direction(j,d=3):
 u=[F(j+1,11)]+[F((j+2)*(k+1)%13-6,13)for k in range(d-2)]
 q=1+sum(x*x for x in u);return [2*x/q for x in u]+[(2-q)/q]
def stock(A,ap,d=3):
 V=[direction(j,d)for j in range(len(A))];assert all(dot(v,v)==1 for v in V)and len(set(map(tuple,V)))==len(V)
 P=[];G=[];T=[]
 for j,a in enumerate(A):
  assert all(0<x<y for x,y in zip(a,a[1:])) and a[0]>0
  for t in a:P.append([t*x for x in V[j]]);G.append(j);T.append(t)
 if ap:P.append([F(0)]*d);G.append(-1);T.append(0)
 assert len(set(map(tuple,P)))==len(P)
 return P,G,T
def choose(A,ap,d=3):
 n=sum(map(len,A))+ap;r=len(A);q=6 if d==3 else 7
 assert n-r>=q+2
 events=sorted((a[i]*a[i+1],j,i)for j,a in enumerate(A)for i in range(len(a)-1))
 h=q-ap;p=[0]*r
 for W,j,i in events[:h]:assert p[j]==i;p[j]+=1
 T=events[h-1][0] if h else F(0)
 near=[];far=[];guards=[];start=0
 for j,a in enumerate(A):
  k=p[j];g=a[k];guards.append(start+k)
  assert not k or a[k-1]*g<=T
  assert k+1==len(a)or g*a[k+1]>=T
  for i,x in enumerate(a):
   if i<k:assert x*g<=T;near.append(start+i)
   if i>k:assert x*g>=T;far.append(start+i)
  start+=len(a)
 if ap:near.append(n-1)
 assert len(near)==q and len(far)==n-r-q>=2 and len(guards)==r
 assert len(set(near+far+guards))==n
 P,_,_=stock(A,ap,d);Q,cert=balanced(P,tuple(near));S=tuple(sorted(Q+tuple(far[:2])))
 # Every mixed triple contains a lower-R and higher-R constraint, and Q has independent balanced proof.
 assert len(S)==5 and not(set(S)&set(guards))
 return P,S,dict(events=[[str(W),j,i]for W,j,i in events],cut=str(T),pivots=p,guards=guards,near_bank=near,far_pool=far,balanced=cert,protected_safe_five=S)
def general_circuit(Y,triples):
 # Dimension-independent exact signed minimal dependence checker for only the requested triple scores.
 # Y includes the last ball coefficient sign row; strict feasibility is Gordan's alternative.
 n=len(Y);D=len(Y[0]);A=[]
 for k in range(2,D+2):
  for I in C(range(n),k):
   M=[Y[i]for i in I];w=[]
   for J in C(range(D),k-1):
    w=[(-1)**r*det([[M[i][j]for j in J]for i in range(k)if i!=r])for r in range(k)]
    if any(w):break
   if not any(w)or not all(w):continue
   if any(sum(w[i]*M[i][j]for i in range(k))for j in range(D)):continue
   p=mask(I[i]for i in range(k)if w[i]>0);q=mask(I[i]for i in range(k)if w[i]<0);A.append((p,q))
 for Q in triples:
  t=mask(Q) # last ball-sign row must be strictly negative for ordinary ball coefficient
  assert any(((p&t)==p and not(q&t))or((q&t)==q and not(p&t))for p,q in A)
 return len(A)
def one(A,ap,d=3):
 A=[[F(x)for x in a]for a in A];P,S,X=choose(A,ap,d);n=len(P)
 Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0]*(d+1)+[1]]
 if d==3:
  Z,raw,W=catalogue(P);G,N=verify(Y,lastplus=False);assert Z==set(G)
  H=[I for I in C(range(n),5)if all(mask(J)not in Z for J in C(I,3))];assert S in H
  q=dict(actual_triples=len(Z),all_safe_five_count=len(H),raw_score_checks=raw,circuits=N,physical_distance_checks=len(Z)*n)
 else:
  N=general_circuit(Y,C(S,3));q=dict(circuits=N,protected_triples_all_absent=10)
 return dict(A=[[str(x)for x in a]for a in A],apex=ap,dimension=d,N=n,rays=len(A),P=[[str(x)for x in p]for p in P],**X,**q)
def main():
 S=[
 # Previously exceptional seven-ray profiles, all now covered by arbitrary pivot guards.
 ([[1,4],[2,3],[3,5],[1,7],[4,9],[1,2,10],[2,8,11]],0,3),
 ([[1,2]]*6+[[1,2,3,4]],0,3),
 ([[1,2]]*6+[[1,2,3]],1,3),
 # General eight-ray profiles including singleton and higher multiplicities and complete product ties.
 ([[1],[2],[1,5],[2,6],[3,8],[4,9],[2,7],[1,3,5,9]],0,3),
 ([[1],[2],[1,5],[2,6],[3,8],[4,9],[2,5,7],[1,3,9]],0,3),
 ([[1]]+[[1,2]]*7,1,3),
 ([[1,2]]*8,0,3),
 # Sharper six/seven-ray thresholds at N=r+8.
 ([[1,3],[2,5],[1,7],[4,6],[1,2,8],[2,5,9]],0,3),
 ([[1,3],[2,5],[1,7],[4,6],[1,2,8],[2,5]],1,3),
 ([[1,3]]*6+[[1,2,3]],0,3),
 # The R4 balanced-seven / two-far version at N=r+9.
 ([[1,3],[2,5],[1,7],[4,6],[2,9],[1,2,8],[2,5,9]],0,4)]
 O=[]
 for A,ap,d in S:
  z=one(A,ap,d);O.append(z)
  print(d,ap,z['N'],z['rays'],z.get('actual_triples'),z.get('all_safe_five_count'),z['circuits'],z['protected_safe_five'],flush=True)
 (D/'replay.json').write_text(json.dumps(O,indent=2,sort_keys=True))
if __name__=='__main__':main()
