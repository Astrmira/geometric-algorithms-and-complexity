from pathlib import Path
from fractions import Fraction as Q
from itertools import combinations,product
from math import lcm
from random import Random
import json,time
P=Path(__file__).resolve().parent;R=Random(498381)
A=[(Q(10**10),Q(-9999999990)),(Q(7999999994),Q(-9999999970)),(Q(728891,2000),Q(-84099,200))]
B=[(0,0),(10,-10),(26,-30)];E=[(1,0),(0,1),(Q(-4,5),2)];N=[(-v,u)for u,v in E];e=Q(1,10**10)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def x(i,u,v=0):return add(B[i],add(mul(E[i],u),mul(N[i],v)))
def f1(t):return ((1-40*e)*t+400*e)/(1-e*t)
def f1inv(t):return (t-400*e)/(1-40*e+e*t)
def fa(p):return -cross(sub(p,A[0]),sub(B[1],A[0]))
def fb(p):return cross(sub(p,A[0]),E[1])
def gc(p):return -cross(sub(B[2],A[2]),sub(p,A[2]))
def gd(p):return cross(E[2],sub(p,A[2]))
def f0(p):return fa(p)/fb(p)
def g2(p):return gc(p)/gd(p)
def num(p):
 a,b,c,d=fa(p),fb(p),gc(p),gd(p);return c*(b-e*a)-d*((1-40*e)*a+400*e*b)
def inter(a,v,b,w):return add(a,mul(v,cross(sub(b,a),w)/cross(v,w)))
def node(t):
 q1=x(1,t);q2=x(2,f1(t));z=inter(A[0],sub(q1,A[0]),A[2],sub(q2,A[2]));assert num(z)==0;return z
def slope(z):
 R0=(1,0);S=(0,1);return -(num(add(z,R0))-num(sub(z,R0)))/(num(add(z,S))-num(sub(z,S)))
z0=node(Q(1,2));Q0=[z0,x(1,Q(1,2)),x(2,f1(Q(1,2)))]
def hom(p):
 d=lcm(*(Q(x).denominator for x in p));return (int(p[0]*d),int(p[1]*d),d)
def hs(a,b,c):return sgn(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))
# Example: link is boundary triangle, each pair allowed on one state.
FAC=[(0,1),(0,2),(1,2)];m=3;k=len(FAC);r=Q(1,10**5);eps=Q(1,10**18);delta=Q(1,10**32);width=delta/10**4
T=[Q(1,2)+r*(i-1) for i in range(k)];Z=[node(t)for t in T];assert all(a[0]<b[0]for a,b in zip(Z,Z[1:]))
W=[];G=[];U=[[],[]]
for z in Z:
 p=(z[0],z[1]-delta);t1=(f0(p)+f1inv(g2(p)))/2;t2=(f1(t1)+g2(p))/2;assert f0(p)<t1 and f1(t1)<t2<g2(p)
 W.append({0:p,1:x(1,t1),2:x(2,t2)});U[0].append(t1);U[1].append(t2)
for i,(a,b)in enumerate(zip(W,W[1:])):
 a,b=a[0],b[0];s=(b[1]-a[1])/(b[0]-a[0]);G.append(('c0lo',0,(Q(0),a[1]-s*a[0]-delta),(Q(1),s),'lower'))
cap=(Z[0][0]-delta,Z[-1][0]+delta)
for t in cap:G.append(('c0u',0,(t,Q(0)),(Q(0),Q(1)),'cap'))
upper=z0[1]-z0[0]+4*r;G.append(('c0hi',0,(Q(0),upper),(Q(1),Q(1)),'upper'))
bounds=[]
for j,Y in enumerate(U,1):
 l,h=min(Y)-delta,max(Y)+delta;bounds.append((l,h))
 for t in(-width,width):G.append((f'c{j}v',j,x(j,0,t),E[j],'strip'))
 for t in(l,h):G.append((f'c{j}u',j,x(j,t),N[j],'cap'))
# Virtual full state, lying above all node chords, in carrier0 cell.
uv=(Z[0][0]+Z[1][0])/2
ymax=max(a[1]+(b[1]-a[1])*(uv-a[0])/(b[0]-a[0])for a,b in combinations(Z,2));zv=(uv,ymax+r*r)
tv1=f0(zv)+delta;tv2=g2(zv)-delta;assert bounds[0][0]<tv1<bounds[0][1] and bounds[1][0]<tv2<bounds[1][1]
WV={0:zv,1:x(1,tv1),2:x(2,tv2)}
d=sub(WV[2],WV[1]);n=(-d[1],d[0]);K=sgn(det(A[1],W[0][1],W[0][2]));D=det(A[1],WV[1],WV[2]);p1=add(A[1],mul(n,(K*delta-D)/dot(n,n)));assert sgn(det(p1,WV[1],WV[2]))==K
print('p1 shift max',float(max(map(abs,sub(p1,A[1])))),flush=True)
# Homologies and generic reference anchor positions.
Y0=[(Q(-5),Q(4)),(Q(3),Q(8)),(Q(15),Q(5))]
gam=[Q(5,2),Q(7,3),Q(11,4)]
H=[];refs=[];base_new=Q0[:]
for i,(y,gamma)in enumerate(zip(Y0,gam)):
 c=add(z0,mul(sub(y,z0),gamma));lam=1/((gamma-1)*(z0[0]-10))
 def h(z,c=c,l=lam):
  a=l*(z[0]-10);return mul(add(z,mul(c,a)),1/(1+a))
 assert h(z0)==y and h(Q0[1])==Q0[1]
 s=h(A[0]);assert s!=c and det(A[0],c,s)==0
 H.append(h);refs.append((c,s));base_new.append(y)
# Prepare extra allowed state positions and virtual.
for i,h in enumerate(H):
 for j,F in enumerate(FAC):
  if i in F:W[j][i+3]=h(Z[j])
 WV[i+3]=h(zv)
 # disallowed tangent in source coordinates translated through projective H
 for j,F in enumerate(FAC):
  if i in F:continue
  q=Z[j];t=(Q(10),q[1]+slope(q)*(10-q[0]));y=h(q);v=sub(t,y)
  allowed=[W[jj][i+3]for jj in range(k)if i in FAC[jj]]+[WV[i+3]]
  z=[cross(v,sub(p,y))for p in allowed];s=sgn(z[0]);assert s!=0 and all(sgn(t)==s for t in z)
  # shift by one third minimum positive orientation (length-free)
  margin=min(map(abs,z));normal=(-v[1],v[0]);a=add(y,mul(normal,s*margin/(3*dot(normal,normal))))
  G.append((f'y{i}t',i+3,a,v,'selector:'+str(j)))
 # generous rectangle, limit directions can be generic; use 2 axis directions here.
 allowed=[W[j][i+3]for j in range(k)if i in FAC[j]]+[WV[i+3]]
 for axis in (0,1):
  lo=min(p[axis]for p in allowed)-r;hi=max(p[axis]for p in allowed)+r
  for t in(lo,hi):G.append((f'y{i}b{axis}',i+3,(t,Q(0))if axis==0 else(Q(0),t),(Q(0),1)if axis==0 else(1,Q(0)),'box'))
states=W+[WV];nv=k+1
for a,v in refs:
 print('ref', [float(x)for x in a],[float(x)for x in v],flush=True)
# choose near anchor pairs with robust direction relative all limiting new points and p1.
base_refs=list(A)+[p for pair in refs for p in pair]
S=list(A);RP=[]
for i,pair in enumerate(refs):
 for typ,c in enumerate(pair):
  v=next((1,t)for t in range(-20,21)if all(cross((1,t),sub(q,c))!=0 for q in base_new+[A[1]]) )
  a,b=add(c,mul(v,eps)),sub(c,mul(v,eps));RP.append((i,typ,len(S),len(S)+1))
  S.extend((a,b))
# perturb each near anchor pair randomly inside small neighborhoods, if old GP issue.
def hstate(T):return {i:hom(p)for i,p in T.items()}
Hst=list(map(hstate,states));p1h=hom(p1)
def oldh(x,j,s):
 return p1h if j==1 and s==k else hom(x)
def good_pair(a,b,i,j):
 sig={}
 for l,T0 in enumerate(Hst):
  aa=oldh(a,i,l);bb=oldh(b,j,l)
  for u,c in T0.items():
   z=hs(aa,bb,c)
   if not z:return False
   if u in sig and sig[u]!=z:return False
   sig[u]=z
 return True
def good_single(a,i):
 sig={}
 for l,T0 in enumerate(Hst):
  aa=oldh(a,i,l)
  for u,v in combinations(sorted(T0),2):
   z=hs(aa,T0[u],T0[v])
   if not z:return False
   if (u,v) in sig and sig[u,v]!=z:return False
   sig[u,v]=z
 return True
def good_old(S):
 H=list(map(hom,S));assert len(set(H))==len(H)
 for i,j,l in combinations(range(len(S)),3):
  z=hs(H[i],H[j],H[l])
  if not z:return False
  if 1 in(i,j,l):assert z==hs(*(p1h if a==1 else H[a]for a in(i,j,l)))
 return True
# All relative signs including virtual changed anchor.
assert all(good_single(a,i)for i,a in enumerate(S)), 'initial old+two new'
assert all(good_pair(S[i],S[j],i,j)for i,j in combinations(range(len(S)),2)), 'initial old pair'
assert good_old(S),'initial old GP'
# Check each real anchor pair has opposite signs for the intended carrier-y line.
for i,t,a,b in RP:
 z0s=[sgn(det(S[s],WV[t],WV[3+i]))for s in(a,b)]
 assert z0s[0]*z0s[1]==-1,(i,t,z0s)
print('initial anchors PASS',len(S),flush=True)
def exact_good(S,a,b):
 i,j=len(S),len(S)+1
 if not(good_single(a,i)and good_single(b,j)and good_pair(a,b,i,j)):return False
 for q,c in enumerate(S):
  if not(good_pair(c,a,q,i)and good_pair(c,b,q,j)):return False
 H=list(map(hom,S));x,y=hom(a),hom(b)
 for u,v in combinations(range(len(S)),2):
  for z in(x,y):
   s=hs(H[u],H[v],z)
   if not s or (1 in(u,v)and s!=hs(p1h if u==1 else H[u],p1h if v==1 else H[v],z)):return False
 for u,c in enumerate(H):
  s=hs(c,x,y)
  if not s or (u==1 and s!=hs(p1h,x,y)):return False
 return True
groups=sorted(set(h for h,i,a,v,t in G));R.shuffle(groups);out=[]
for h in groups:
 L=[(i,a,v,t)for g,i,a,v,t in G if g==h];succeeded=False
 for tries in range(1000):
  v0=L[0][2];axis=0 if v0[0]!=0 else 1;tt=Q(R.randrange(-2000,2001),10);C=[add(a,mul(v,(tt-a[axis])/v[axis]))for i,a,v,t in L]
  if len(set(C))!=len(C):continue
  d=min([max(abs(x-y)for x,y in zip(a,b))for a,b in combinations(C,2)]+[Q(1)])/10**5
  SS=S[:];OO=[]
  for (i,a,v,t),c in zip(L,C):
   for j in range(10):
    a,b=[add(c,mul(v,d*Q(R.randint(-1000,1000),1000)))for _ in range(2)]
    if exact_good(SS,a,b):break
   else:break
   OO.append((h,i,len(SS),len(SS)+1,t));SS.extend((a,b))
  else:S=SS;out.extend(OO);succeeded=True;break
 if not succeeded:raise RuntimeError(('guard group',h))
 print('guard',h,'old',len(S),'tries',tries,flush=True)
assert good_old(S)
R={'old':[[str(x)for x in p]for p in S],'virtual_p1':[str(x)for x in p1],'states':[{str(i):[str(x)for x in p]for i,p in sorted(T.items())}for T in states],'facets':FAC,'nodes':[[str(x)for x in p]for p in Z],'reference_pairs':RP,'guards':out,'width':str(width),'carrier_bounds':[[str(x)for x in p]for p in bounds],'carrier_cap':[str(x)for x in cap]}
(P/'stock.json').write_text(json.dumps(R,indent=2)+'\n');print('SUCCESS',len(S),flush=True)
