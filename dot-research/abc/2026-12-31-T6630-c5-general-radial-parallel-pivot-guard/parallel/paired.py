"""Exact balanced affine-dependence witnesses and radial-pair safe-five guards."""
import itertools as it,json
from fractions import Fraction as F
from core import catalogue,dot,row,mask
from circuits import verify
C=it.combinations
def norm(p):return dot(p,p)
def unit(u,v):
 q=1+u*u+v*v
 return [2*u/q,2*v/q,(1-u*u-v*v)/q]
V=[unit(F(u,5),F(v,5))for u,v in ((0,0),(3,1),(1,4),(-2,3),(-4,-1),(1,-3),(4,-2),(-2,-4))]
def balanced(P,I):
 # Construct two independent rational affine null vectors and find a balanced direction on their plane.
 A=[[F(1)]*len(I)]+[[P[i][j]for i in I]for j in range(len(P[0]))]
 m=len(A);n=len(I);r=0;pv=[]
 for j in range(n):
  b=next((b for b in range(r,m)if A[b][j]),None)
  if b is None:continue
  A[b],A[r]=A[r],A[b];a=A[r][j];A[r]=[x/a for x in A[r]]
  for b in range(m):
   if b!=r:
    a=A[b][j];A[b]=[x-a*y for x,y in zip(A[b],A[r])]
  pv.append(j);r+=1
  if r==m:break
 free=[j for j in range(n)if j not in pv];assert len(free)>=2
 W=[]
 for t in free[:2]:
  v=[F(0)]*n;v[t]=1
  for j,k in enumerate(pv):v[k]=-A[j][t]
  W.append(v)
 a,b=W
 Z=sorted({-x/y for x,y in zip(a,b)if y})
 E=[None]+Z+[z-1 for z in Z[:1]]+[z+1 for z in Z[-1:]]+[(x+y)/2 for x,y in zip(Z,Z[1:])]
 for t in E:
  z=b if t is None else[x+t*y for x,y in zip(a,b)]
  z=[F(x)for x in z];pos=[i for i,x in enumerate(z)if x>0];neg=[i for i,x in enumerate(z)if x<0]
  if len(pos)>3 or len(neg)>3:continue
  assert pos and neg and sum(z)==0 and all(sum(z[j]*P[i][k]for j,i in enumerate(I))==0 for k in range(len(P[0])))
  delta=sum(z[j]*norm(P[i])for j,i in enumerate(I))
  sel,exc=(pos,neg)if delta>=0 else(neg,pos)
  J=sel+[j for j in range(n)if j not in pos and j not in neg][:3-len(sel)];assert len(J)==3 and not set(J)&set(exc)
  return tuple(sorted(I[j]for j in J)),dict(bank=I,lambda_=[str(x)for x in z],delta=str(delta),chosen=[I[j]for j in J])
 raise AssertionError('balanced existence')
def actual(P):
 T,raw,W=catalogue(P)
 Y=[row([*p,F(1),norm(p)])for p in P]+[[0,0,0,0,1]]
 G,N=verify(Y,lastplus=False);assert T==set(G)
 H=[S for S in C(range(len(P)),5)if all(mask(Q)not in T for Q in C(S,3))]
 return T,H,W,N,raw
def pair_case(common):
 A=[F(1,2),F(2,3),F(3,5),F(4,7),F(2,5),F(3,8),F(4,9),F(5,11)]
 B=[1/a for a in A]if common else[F(3,2),F(7,4),F(8,3),F(5,3),F(9,5),F(7,3),F(13,6),F(8,5)]
 P=[[t*x for x in v]for v,a,b in zip(V,A,B)for t in(a,b)]
 T,H,W,N,raw=actual(P);H=set(H)
 Q=[];cert=[];Wprod=[a*b for a,b in zip(A,B)];O=sorted(range(8),key=lambda j:Wprod[j]);assert len(set(map(tuple,P)))==16
 a,z=balanced(P,tuple(2*j for j in O[:6]));b,y=balanced(P,tuple(2*j+1 for j in O[-6:]));cert+=[z,y]
 for S in (tuple(sorted(a+tuple(2*j+1 for j in O[-2:]))),tuple(sorted(b+tuple(2*j for j in O[:2])))):
  assert S in H;Q.append(S)
 promised=set(Q);missing=[]
 if common:
  for side in (0,1):
   M=[S for S in C(range(side,16,2),3)if mask(S)not in T];missing.append(len(M));assert len(M)>=4
   for S in M:
    used={j//2 for j in S}
    for J in C([2*j+1-side for j in range(8)if j not in used],2):
     F0=tuple(sorted(S+J));assert F0 in H;promised.add(F0)
  assert len(promised)>=80
 return dict(common=common,P=[[str(x)for x in p]for p in P],products=list(map(str,Wprod)),strict_triples=len(T),safe_fives=len(H),predicted_safe_fives=len(promised),missing_side_triples=missing,certificates=cert,safe_sets=sorted(promised),circuits=N,raw_score_checks=raw,actual_distance_checks=len(T)*len(P),balls=W)
def forced_case(ap):
 A=[F(1,3),F(3,5),F(4,7),F(7,8)];w=F(2)if ap else F(6)
 B=[w/a for a in A];L=[1,2,3]if ap else[1,2,3,4]
 P=[[t*x for x in V[j]]for j,(a,b)in enumerate(zip(A,B))for t in(a,b)]+[[t*x for x in V[4]]for t in L]+([[F(0)]*3]if ap else[])
 T,H,W,N,raw=actual(P);H=set(H)
 near=(0,2,4,6,8,11 if ap else 9)
 far=tuple(i for i in range(12)if i not in near)
 z,C0=balanced(P,near);assert mask(z)not in T
 y,C1=balanced(P,far);assert mask(y)not in T
 # Construct forcing five for an arbitrary absent within-group triple.
 # labels >=8 are specials, short pair indices are 0..3.
 safe=[]
 for side,Q in enumerate((z,y)):
  used={i//2 for i in Q if i<8};opposite=[2*j+1-side for j in range(4)if j not in used]
  if len(used)==3:
   J=[opposite[0],(9 if ap else 10)if side==0 else 8]
  else:J=opposite[:2]
  S=tuple(sorted(Q+tuple(J)));assert S in H;safe.append(S)
 return dict(apex=ap,P=[[str(x)for x in p]for p in P],common_product=str(w),strict_triples=len(T),safe_fives=len(H),forced_safe_fives=safe,certificates=[C0,C1],circuits=N,raw_score_checks=raw,actual_distance_checks=len(T)*len(P),balls=W)
if __name__=='__main__':
 a=[]
 for b in (False,True):
  z=pair_case(b);a.append(z);print('PAIR',b,z['strict_triples'],z['safe_fives'],z['predicted_safe_fives'],z['missing_side_triples'],z['circuits'],flush=True)
 for ap in (0,1):
  z=forced_case(ap);a.append(z);print('FORCED',ap,z['strict_triples'],z['safe_fives'],z['forced_safe_fives'],z['circuits'],flush=True)
 with open('replay.json','w')as f:json.dump(a,f,indent=2,sort_keys=True)
