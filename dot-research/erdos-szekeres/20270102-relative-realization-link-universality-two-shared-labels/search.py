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
FAC=[(0,1),(0,2),(1,2)];k=3;m=3;r=Q(1,10**4);eps=Q(1,10**22);delta=Q(1,10**35);width=delta/10**3
Z=[((i-1)*r,Q(0))for i in range(k)]
W=[{0:(z[0],-delta),1:c1((z[0],-delta))}for z in Z]
zv=(-r/2,100*r*r);WV={0:zv,1:c1(zv)}
# old upper base guard y=0, movable first endpoint. Move it upward for virtual.
S=[(Q(-10),Q(0)),(Q(20),Q(0))];pnew=(Q(-10),2*zv[1]);assert det(S[0],S[1],W[0][0])<0 and det(pnew,S[1],WV[0])<0
G=[]
cap=(Z[0][0]-delta,Z[-1][0]+delta)
for t in cap:G.append(('c0u',0,(t,Q(0)),(Q(0),Q(1)),'cap'))
G.append(('c0lo',0,(Q(0),-3*r),(Q(1),Q(1)),'lower'))
tbounds=(min(*(T[1][1]for T in W),WV[1][1])-r,max(*(T[1][1]for T in W),WV[1][1])+r)
for t in tbounds:G.append(('c1t',1,(Q(0),t),(Q(1),Q(0)),'cap'))
for t in(2-width,2+width):G.append(('c1v',1,(t,Q(0)),(Q(0),Q(1)),'strip'))
# Rational generic reference centers. y_i at base determines two pencil lines.
Y0=[(Q(7),Q(-14)),(Q(69,10),Q(-139,10)),(Q(72,10),Q(-141,10))];Rr=[Q(-1,7),Q(-4,29),Q(-5,34)];Rs=[Q(1,5),Q(7,34),Q(9,44)]
refs=[];base_new=[base0,base1]+Y0;ref_all=[p]
for i,Y in enumerate(Y0):
 a=mul(Y,Rr[i]);b=add(base1,mul(sub(Y,base1),Rs[i]));assert y(base0,a,b)==Y;refs.append((a,b));ref_all.extend((a,b))
states=W+[WV]
def addguard(i,h,a,v,g):
 G.append((h,i,a,v,g))
for i,(a,b)in enumerate(refs):
 T=[y(z,a,b)for z in Z];v=y(zv,a,b);WV[i+2]=v
 for j,F in enumerate(FAC):
  if i in F:W[j][i+2]=T[j]
 # common lower chord guards (all states), plus disallowed shifted tangent.
 for j,(A,C)in enumerate(zip(T,T[1:])):
  d=sub(C,A);n=(-d[1],d[0]);s=sgn(dot(n,sub(v,A)));assert s!=0 and all(s*dot(n,sub(t,A))>=0 for t in T)
  A=add(A,mul(n,-s*delta/dot(n,n)));addguard(i+2,f'y{i}t',A,d,'chord:'+str(j))
 for j,F in enumerate(FAC):
  if i in F:continue
  # derivative of rational image of source line by exact rational central differences
  # cross tangent computed via limiting projective pencil graph: use symbolic-free
  # derivative from small rational increments, enough strict separation here.
  u=Z[j][0];hh=Q(1,10**15);d=sub(y((u+hh,0),a,b),y((u-hh,0),a,b));n=(-d[1],d[0]);s=sgn(dot(n,sub(v,T[j])));assert s!=0
  M=min(s*dot(n,sub(t,T[j]))for q,t in enumerate(T)if q!=j);M=min(M,s*dot(n,sub(v,T[j])));assert M>0
  A=add(T[j],mul(n,s*M/(3*dot(n,n))));addguard(i+2,f'y{i}t',A,d,'selector:'+str(j))
 # boxes contain all state points and virtual
 for axis in(0,1):
  for t in(min(z[axis]for z in T+[v])-r,max(z[axis]for z in T+[v])+r):
   addguard(i+2,f'y{i}b{axis}',(t,Q(0))if axis==0 else(Q(0),t),(Q(0),1)if axis==0 else(1,Q(0)),'box')
# near anchors for carrier pair and each two-pencils
RP=[]
for i,j,c in [(-1,0,p)]+[(i,t,z)for i,pair in enumerate(refs)for t,z in enumerate(pair)]:
 v=next((1,t)for t in range(-20,21)if all(cross((1,t),sub(q,c))!=0 for q in base_new+[S[0]]) )
 A,B0=add(c,mul(v,eps)),sub(c,mul(v,eps));RP.append((i,j,len(S),len(S)+1));S.extend((A,B0))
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
 u=j;v=1 if i==-1 else i+2
 assert sgn(det(S[a],WV[u],WV[v]))*sgn(det(S[b],WV[u],WV[v]))==-1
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
K={'old':[[str(x)for x in q]for q in S],'virtual_old0':[str(x)for x in pnew],'states':[{str(i):[str(x)for x in q]for i,q in sorted(T.items())}for T in states],'facets':FAC,'nodes':[[str(x)for x in q]for q in Z],'reference_pairs':RP,'guards':out,'width':str(width),'carrier1_bounds':[str(x)for x in tbounds],'carrier0_cap':[str(x)for x in cap]}
(P/'stock.json').write_text(json.dumps(K,indent=2)+'\n');print('SUCCESS',len(S),flush=True)
