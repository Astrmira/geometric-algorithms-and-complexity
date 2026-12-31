"""Exact neighboring-sum pivot guards on arbitrary parallel complete lines."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from paired import balanced
from core import catalogue,dot,row,mask
from circuits import verify
import json
D=Path(__file__).parent
def check(A):
 n=sum(map(len,A));r=len(A);assert n-r>=8
 events=sorted((a[i]+a[i+1],j,i)for j,a in enumerate(A)for i in range(len(a)-1));p=[0]*r
 for X,j,i in events[:6]:assert p[j]==i;p[j]+=1
 T=events[5][0];N=[];F0=[];G=[];P=[];k=0
 for j,a in enumerate(A):
  o=(3*j-7,(j*j+2*j)%17-8)
  assert all(x<y for x,y in zip(a,a[1:]))
  for t in a:P.append([F(o[0]),F(o[1]),F(t)])
  g=p[j];G.append(k+g)
  for i,t in enumerate(a):
   if i<g:assert t+a[g]<=T;N.append(k+i)
   if i>g:assert t+a[g]>=T;F0.append(k+i)
  k+=len(a)
 assert len(N)==6 and len(F0)==n-r-6>=2 and not set(N+F0)&set(G)
 Q,B=balanced(P,tuple(N));S=tuple(sorted(Q+tuple(F0[:2])))
 Z,raw,W=catalogue(P);Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
 U,nc=verify(Y,lastplus=False);assert Z==set(U)
 H=[I for I in C(range(n),5)if all(mask(J)not in Z for J in C(I,3))]
 assert S in H
 return dict(profile=[len(a)for a in A],P=[[str(x)for x in p]for p in P],cut=T,sorted_events=events,guard_labels=G,near_bank=N,far_pool=F0,balanced=B,protected_safe_five=S,traces=len(Z),actual_safe_fives=len(H),circuits=nc,raw_score_checks=raw,physical_distance_checks=len(Z)*n)
if __name__=='__main__':
 A=[
 [[-8,-1,2],[-5,9],[-4,3],[-9,-3,4],[-2,7],[-1,8]],
 [[-8,-3,1],[-5,9],[-4,3],[-9,-3,4],[-2,7],[-1,8],[-7,6]],
 [[-8],[-4],[-7,-1],[-2,7],[-5,2],[-8,5],[-1,9],[-9,-4,3,7]],
 [[-1,1]]*8,
 [[-7,-4,-3,2,4],[-8,-1,9]], # n-r=6 is insufficient; omit this low example
 ]
 A=A[:-1]
 A.append([[-9,-5,-1,3,7],[-8,-4,2,5,8],[-7,0],[1,4]]) # n14,r4, total10 candidates
 O=[]
 for a in A:
  q=check(a);O.append(q);print(len(a),sum(map(len,a)),q['traces'],q['actual_safe_fives'],q['circuits'],q['protected_safe_five'],flush=True)
 (D/'replay.json').write_text(json.dumps(O,indent=2,sort_keys=True))
