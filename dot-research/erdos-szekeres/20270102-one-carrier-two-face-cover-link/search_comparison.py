from pathlib import Path
from fractions import Fraction as Q
from itertools import combinations
from math import lcm
from random import Random
import json,time
P=Path(__file__).resolve().parent;R=Random(89827)
p=(Q(4),Q(2));B=(Q(2),Q(0));E=(Q(0),Q(1));N=(-1,0);base0=(Q(0),Q(0));base1=(Q(2),Q(1))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def f(z):return -cross(sub(z,p),sub(B,p))/cross(sub(z,p),E)
def c1(z):return add(B,mul(E,f(z)))
def y(z,r,s):
 a=sub(z,r);b=sub(c1(z),s);return add(r,mul(a,cross(sub(s,r),b)/cross(a,b)))
def hom(p):
 d=lcm(*(Q(x).denominator for x in p));return (int(p[0]*d),int(p[1]*d),d)
def hs(a,b,c):return sgn(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))

FAC=[tuple(i for i in range(4)if i!=j)for j in range(4)];k=4;m=4
r=Q(1,10**4);eps=Q(1,10**18);delta=Q(1,10**36);tdelta=Q(1,10**30);slab=Q(1,10**32);expand=Q(1,10**21);L=Q(20)
def mapfin(q):return (q[1]/(q[0]+L),1/(q[0]+L))
def mapz(u,v):return (u/(1+L*v),v/(1+L*v))
def Y(i,u,v,t):
 s,b=SB[i];x=(t-b)/(u-b*v-s);return (x,t+s*x)
# Generic base x_i>1 and b_i<0 in A, >0 in B.
BY=[(Q(2),Q(-2)),(Q(16,5),Q(-13,2)),(Q(13,5),Q(3)),(Q(41,10),Q(67,10))]
SB=[(b/x,b)for x,b in BY];refs=[mapfin((0,b))for s,b in SB]
def pc(i,j):
 si,bi=SB[i];sj,bj=SB[j];X=(bj-bi)/(sj-si);return (X,bi+X*sj)
CROSS=[(i,j)for i in range(2)for j in range(2,4)]
base_new=[(Q(0),Q(0))]+list(map(mapfin,BY));assert all(det(*q)!=0 for q in combinations(base_new,3))
Z=[(-r+Q(2*j,k-1)*r,Q(0))for j in range(k)]
W=[]
for j,(u,v) in enumerate(Z):
 T={0:mapz(u,-delta)}
 for i in FAC[j]:
  t=u+(-tdelta if i<2 else tdelta);T[i+1]=mapfin(Y(i,u,-delta,t))
 W.append(T)
uv=(Z[1][0]+Z[2][0])/2;vv=1000*r*r
WV={0:mapz(uv,vv)}
for i,(s,b)in enumerate(SB):
 t=uv-b*vv+(Q(1,100)*vv if i<2 else -Q(1,100)*vv)
 WV[i+1]=mapfin(Y(i,uv,vv,t))
states=W+[WV]
S=[(Q(-10),Q(0)),(Q(20),Q(0)),(Q(-6),-slab),(Q(-4),-slab)];pnew=(Q(-10),2*WV[0][1]);assert det(pnew,S[1],WV[0])<0
cap=(min(T[0][0]for T in states)-delta,max(T[0][0]for T in states)+delta)
G=[('c0u',0,(t,Q(0)),(Q(0),Q(1)),'cap')for t in cap]
# convex hull of exact state images + virtual, expanded rational square.
def hull(X):
 X=sorted(set(X))
 def half(Y):
  H=[]
  for p in Y:
   while len(H)>1 and det(H[-2],H[-1],p)<=0:H.pop()
   H.append(p)
  return H
 return half(X)[:-1]+half(X[::-1])[:-1]
for i in range(m):
 Qs=[mapfin(Y(i,Z[j][0],Q(0),Z[j][0]))for j in range(k)]
 vv0=WV[i+1]
 # Common adjacent chord guards; the retained side is the convex side.
 for j,(A,B)in enumerate(zip(Qs,Qs[1:])):
  d=sub(B,A);n=(-d[1],d[0]);s=sgn(dot(n,sub(vv0,A)));assert s!=0 and all(s*dot(n,sub(q,A))>=0 for q in Qs)
  A=add(A,mul(n,-s*expand/dot(n,n)))
  assert all(s*dot(n,sub(T[i+1],A))>0 for T in states if i+1 in T)
  G.append((f'y{i}t',i+1,A,d,'weak:'+str(j)))
 # Each boundary-tetrahedron maximal face omits exactly one label; use
 # one disallowed-run chord for its omitted state.
 j=next(j for j,F in enumerate(FAC)if i not in F)
 u0=Z[j-1][0]if j>0 else Z[0][0]-r
 u1=Z[j+1][0]if j+1<k else Z[-1][0]+r
 A,B=mapfin(Y(i,u0,0,u0)),mapfin(Y(i,u1,0,u1));d=sub(B,A);n=(-d[1],d[0]);s=sgn(dot(n,sub(vv0,A)));assert s!=0
 assert all(s*dot(n,sub(Qs[t],A))>=0 for t in range(k)if t!=j)
 A=add(A,mul(n,-s*expand/dot(n,n)));assert all(s*dot(n,sub(T[i+1],A))>0 for T in states if i+1 in T)
 G.append((f'y{i}t',i+1,A,d,'strong:'+str(j)))
 # Actual box guards with positive lower homogeneous denominator.
 Qs=Qs+[vv0]
 for axis in(0,1):
  for t in(min(q[axis]for q in Qs)-r/10,max(q[axis]for q in Qs)+r/10):
   G.append((f'y{i}b{axis}',i+1,(t,Q(0))if axis==0 else(Q(0),t),(Q(0),1)if axis==0 else(1,Q(0)),'box'))
RP=[]
for i,c in enumerate(refs):
 v=next((1,t)for t in range(-20,21)if all(cross((1,t),sub(q,c))!=0 for q in base_new+[S[0]]))
 a,b=add(c,mul(v,eps*(1+Q(i*i+1,101)))),sub(c,mul(v,eps*(1+Q((i+2)**2,97))));RP.append((i,0,len(S),len(S)+1));S.extend((a,b))
CP=[]
for i,j in CROSS:
 CP.append((i,j,len(S)));S.append(mapfin(pc(i,j)))
Hst=[{i:hom(q)for i,q in T.items()}for T in states];pnewh=hom(pnew)
def oldh(x,i,j):return pnewh if i==0 and j==k else hom(x)
def good_pair(a,b,i,j):
 sig={}
 for l,T in enumerate(Hst):
  aa,bb=oldh(a,i,l),oldh(b,j,l)
  for u,c in T.items():
   z=hs(aa,bb,c)
   if not z or u in sig and sig[u]!=z:return False
   sig[u]=z
 return True
def good_single(a,i):
 sig={}
 for l,T in enumerate(Hst):
  aa=oldh(a,i,l)
  for u,v in combinations(sorted(T),2):
   z=hs(aa,T[u],T[v])
   if not z or (u,v)in sig and sig[u,v]!=z:return False
   sig[u,v]=z
 return True
def good_old(S):
 H=list(map(hom,S))
 for i,j,l in combinations(range(len(S)),3):
  z=hs(H[i],H[j],H[l])
  if not z or (i==0 and z!=hs(pnewh,H[j],H[l])):return False
 return True
assert all(good_single(a,i)for i,a in enumerate(S)),'initial old/new/new'
assert all(good_pair(S[i],S[j],i,j)for i,j in combinations(range(len(S)),2)),'initial old-pair/new'
assert good_old(S),'initial GP'
for i,j,a,b in RP:
 assert sgn(det(S[a],WV[0],WV[i+1]))*sgn(det(S[b],WV[0],WV[i+1]))==-1
print('initial anchor bank PASS',len(S),flush=True)
def valid(S,a,b):
 i,j=len(S),len(S)+1
 if not(good_single(a,i)and good_single(b,j)and good_pair(a,b,i,j)):return False
 for q,c in enumerate(S):
  if not(good_pair(c,a,q,i)and good_pair(c,b,q,j)):return False
 H=list(map(hom,S));x,y=hom(a),hom(b)
 for u,v in combinations(range(len(S)),2):
  for z in(x,y):
   s=hs(H[u],H[v],z)
   if not s or (u==0 and s!=hs(pnewh,H[v],z)):return False
 for u,c in enumerate(H):
  s=hs(c,x,y)
  if not s or (u==0 and s!=hs(pnewh,x,y)):return False
 return True
groups=sorted(set(h for h,i,a,v,t in G));R.shuffle(groups);out=[]
for h in groups:
 L=[(i,a,v,t)for g,i,a,v,t in G if g==h];ok=False
 for tries in range(1000):
  v0=L[0][2];axis=0 if v0[0]!=0 else 1;tt=Q(R.randrange(-2000,2001),10);C=[add(a,mul(v,(tt-a[axis])/v[axis]))for i,a,v,t in L]
  if len(set(C))!=len(C):continue
  d=min([max(abs(x-y)for x,y in zip(a,b))for a,b in combinations(C,2)]+[Q(1)])/10**5
  SS=S[:];OO=[]
  for(i,a,v,t),c in zip(L,C):
   for j in range(20):
    a,b=[add(c,mul(v,d*Q(R.randint(-1000,1000),1000)))for _ in range(2)]
    if valid(SS,a,b):break
   else:break
   OO.append((h,i,len(SS),len(SS)+1,t));SS.extend((a,b))
  else:S=SS;out.extend(OO);ok=True;break
 if not ok:raise RuntimeError(('guard',h))
 print(h,len(S),'tries',tries,flush=True)
assert good_old(S)
# verify all-new signatures across allowed subsets
for T in states[:-1]:
 assert all(sgn(det(T[u],T[v],T[w]))==sgn(det(WV[u],WV[v],WV[w]))!=0 for u,v,w in combinations(sorted(T),3))

K={'old':[[str(x)for x in q]for q in S],'virtual_old0':[str(x)for x in pnew],'states':[{str(i):[str(x)for x in q]for i,q in sorted(T.items())}for T in states],'facets':FAC,'nodes':[[str(x)for x in q]for q in Z],'reference_pairs':RP,'cross_anchors':CP,'guards':out,'slab':str(slab),'carrier_cap':[str(x)for x in cap],'projective_L':'20','base_parameters':[[str(x)for x in q]for q in SB]}
(P/'comparison_stock.json').open('x').write(json.dumps(K,indent=2)+'\n');print('SUCCESS',len(S),flush=True)
