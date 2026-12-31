
from fractions import Fraction as F
from itertools import combinations as C, permutations
import json
DATA=json.loads(r'''{"t_num":[61578,394388,825031,1571119,3873319,-16239657,-2535573,-1212076,-636489,-258177],"t_den":1000000,"h_num":[0,0,0,-1449764,-2119790,-4236730,-5238786,-4239803,-3071124,-503402],"h_den":1000000,"A":[7,11,14,28,44,56,67,74,76,98,104,112,224,259,322,352,385,386,448,515,769,896],"B":[7,14,21,22,25,28,56,112,176,224,448,515,517,529,536,560,672,704,769,784,800,896],"source_pair":[9521,129367]}''')
t=[F(x,DATA['t_den'])for x in DATA['t_num']]
H=[F(x,DATA['h_den'])for x in DATA['h_num']]
U=[((1-z*z)/(1+z*z),2*z/(1+z*z))for z in t]
assert all(x*x+y*y==1 for x,y in U)
n=10;J3=list(C(range(n),3));J4=list(C(range(n),4));J5=list(C(range(n),5))
T2=list(C(range(n),2));X=T2+J3;FIVES=J5
def mask(T):return sum(1<<i for i in T)
F0=[set(DATA['A']),set(DATA['B'])]
assert len(F0[0])==len(F0[1])==22
def det(M):
 M=[list(map(F,row))for row in M];n=len(M);d=F(1)
 for i in range(n):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return F(0)
  if j!=i:M[i],M[j]=M[j],M[i];d=-d
  a=M[i][i];d*=a
  for j in range(i+1,n):
   v=M[j][i]/a
   for k in range(i+1,n):M[j][k]-=v*M[i][k]
 return d
def solve(M,v):
 d=det(M);assert d
 return [det([[v[i] if j==k else M[i][j]for j in range(3)]for i in range(3)])/d for k in range(3)]
def aff(a,p):return a[0]+a[1]*p[0]+a[2]*p[1]
def trim(p):
 p=list(p)
 while len(p)>1 and not p[-1]:p.pop()
 return tuple(p)
def add(a,b):return trim([(a[i]if i<len(a)else 0)+(b[i]if i<len(b)else 0)for i in range(max(len(a),len(b)))])
def mul(a,b):
 p=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):p[i+j]+=x*y
 return trim(p)
def neg(a):return tuple(-x for x in a)
def pdet(M):
 n=len(M);out=(F(0),)
 for p in permutations(range(n)):
  r=(F(1),)
  for i in range(n):r=mul(r,M[i][p[i]])
  if sum(p[i]>p[j]for i in range(n)for j in range(i+1,n))%2:r=neg(r)
  out=add(out,r)
 return out
def peval(p,x):
 y=F(0)
 for a in p[::-1]:y=y*x+a
 return y
XP=[(x,x*h/2)for(x,y),h in zip(U,H)]
YP=[(y,y*h/2)for(x,y),h in zip(U,H)]
HA=[(h,h*h/4)for h in H]
HB=[(-h-x*x,-h*h/4-h*x*x,-h*h*x*x/4)for(x,y),h in zip(U,H)]
polys=[]
for J in J3:
 p=pdet([[(F(1),),XP[i],YP[i]]for i in J]);assert p[0]>0;polys.append(p)
for Q in (HA,HB):
 for J in J4:polys.append(pdet([[(F(1),),XP[i],YP[i],Q[i]]for i in J]))
bounds=[];lead=[];z0=0
for p in polys:
 first=next((i for i,x in enumerate(p)if x),None);assert first is not None
 z0+=first>0;c=p[first];tail=sum(map(abs,p[first+1:]));b=min(F(1),abs(c)/(2*tail))if tail else F(1)
 bounds.append(b);lead.append((first,1 if c>0 else -1))
rho=min(bounds);eps=F(1,100)
while eps>rho:eps/=10
assert rho>0
print('POLY',len(polys),'z0',z0,'rho',str(rho),'eps',str(eps),flush=True)
# Exact affine positive circuit test and arrangement-vertex independent replay.
def fam(P,Q):
 R=[(1,*p)for p in P]
 out=[]
 for T in X:
  ok=True
  for J in J4:
   # Convex cyclic order => positive alternating affine dependence.
   d0=(J[0],J[2]);d1=(J[1],J[3]);ii=tuple(i for i in J if i in T)
   if ii not in (d0,d1):continue
   L=[(-1)**k*det([R[i]for i in J if i!=J[k]])for k in range(4)]
   assert [x>0 for x in L]==[True,False,True,False]
   D=sum(a*Q[i]for a,i in zip(L,J))
   if ii==d0 and D>=0 or ii==d1 and D<=0:ok=False;break
  if ok:out.append(T)
 V={}
 for J in J3:
  A=[R[i]for i in J];v=solve(A,[-Q[i]for i in J])
  pw=[Q[i]+aff(v,P[i])for i in range(n)]
  assert all(not pw[i] if i in J else pw[i]for i in range(n))
  BB=tuple(i for i in range(n)if i not in J and pw[i]<0)
  for k in range(4):
   for Z in C(J,k):
    T=tuple(sorted(BB+Z))
    if len(T) not in (2,3)or T in V:continue
    dv=solve(A,[-1 if i in Z else 1 for i in J]);dp=[aff(dv,p)for p in P]
    delta=min([F(1)]+[abs(pw[i])/(2*abs(dp[i]))for i in range(n)if i not in J and dp[i]])
    v2=[v[i]+delta*dv[i]for i in range(3)];pw2=[Q[i]+aff(v2,P[i])for i in range(n)]
    assert all(p and ((p<0)==(i in T))for i,p in enumerate(pw2))
    V[T]=(v2,min(map(abs,pw2)))
 assert set(out)==set(V)
 return V
# Both generic limit height families equal the desired 22 triples.
for j,Q in enumerate((HA,HB)):
 assert all(det([(1,*U[i],Q[i][0])for i in J])for J in J4)
 V=fam(U,[p[0]for p in Q])
 assert {mask(T)for T in V if len(T)==3}==F0[j]
 print('LIMIT',j,'pairs',sum(len(T)==2 for T in V),'triples',sum(len(T)==3 for T in V),flush=True)
P=[(peval(x,eps),peval(y,eps))for x,y in zip(XP,YP)]
Z1=[x*x+y*y for x,y in P];Z2=[-(1+eps)*x*x-y*y for x,y in P]
assert all((q-1)/eps==peval(p,eps)for q,p in zip(Z1,HA))
assert all((q+1)/eps==peval(p,eps)for q,p in zip(Z2,HB))
actual=[peval(p,eps)for p in polys];assert all(a and (a>0)==(s>0)for a,(k,s)in zip(actual,lead))
# Physical scaling with K close to (3,3), exact positive-sum.
sx,sy=1-eps/2,F(1);m=4-eps/2;l=2-eps/2
K1=m/(sx*sx)-1;K2=m-1
assert K1>K2>1 and l>0
f=[(K1*(sx*x)**2+K2*y*y)/2 for x,y in P]
Qm=[(sx*x)**2+y*y+2*z for(x,y),z in zip(P,f)]
Qp=[(sx*x)**2+y*y-2*z for(x,y),z in zip(P,f)]
assert Qm==[m*q for q in Z1] and Qp==[l*q for q in Z2]
W=[fam(P,Qm),fam(P,Qp)]
for j,V in enumerate(W):assert {mask(T)for T in V if len(T)==3}==F0[j]
# Replace extremely long exact interpolation output by short rational
# affine coefficients; verify every sign anew before creating real centers.
for bi,V in enumerate(W):
 Q=(Qm,Qp)[bi]
 for T,(av,mm)in list(V.items()):
  den=10**8
  while True:
   v=[F(round(x*den),den)for x in av]
   pp=[Q[i]+aff(v,P[i])for i in range(n)]
   if all(a and ((a<0)==(i in T))for i,a in enumerate(pp)):break
   den*=10
  V[T]=(v,min(map(abs,pp)))
union=set().union(*[{T for T in V if len(T)==3}for V in W])
assert all(any(set(T)<=set(S)for T in union)for S in FIVES)
# All real physical radius1 witnesses: exact finite common scale h.
normal=[];bounds_h=[];maxdelta=F(0)
for s,V in zip((-1,1),W):
 Q={}
 for T,(v,margin)in V.items():
  gamma,lx,ly=v;ax=-lx/(2*sx);ay=-ly/(2*sy);delta=(gamma-ax*ax-ay*ay)/2
  err=max((z-s*delta)**2 for z in f)
  if err:bounds_h.append(margin/(2*err))
  maxdelta=max(maxdelta,abs(delta));Q[T]=(ax,ay,delta,margin)
 normal.append(Q)
hb=min(bounds_h);h=F(1)
while not (h*h<hb and h*h*maxdelta<F(1,2)):h/=10
stock=[(h*sx*x,h*y,h*h*z)for (x,y),z in zip(P,f)]
assert all(det([(1,*p)for p in J])for J in C(stock,4))
assert all(det([(1,*p,sum(v*v for v in p))for p in J])for J in C(stock,5))
margins=[];real_centers=[]
for s,Q in zip((-1,1),normal):
 margin=[];branch_centers=[]
 for T,(ax,ay,delta,mm)in Q.items():
  cen=(h*ax,h*ay,s*(1+h*h*delta))
  pp=[sum((p[k]-cen[k])**2 for k in range(3))-1 for p in stock]
  assert all(a and ((a<0)==(i in T))for i,a in enumerate(pp));margin.append(min(map(abs,pp))/h**2)
  branch_centers.append(dict(labels=list(T),mask=mask(T),center=list(map(str,cen)),radius='1'))
 margins.append(min(margin));real_centers.append(sorted(branch_centers,key=lambda w:w['mask']))
print('PHYSICAL', 'h',str(h),'K',[str(K1),str(K2)],'paircounts',[sum(len(T)==2 for T in V)for V in W],'triples',[sum(len(T)==3 for T in V)for V in W],'union',len(union),'five', len(FIVES), 'minimum_margins_float_approx',[float(x)for x in margins],flush=True)

cover=[]
for S in FIVES:
 item=next((bi,mask(T))for bi,V in enumerate(W)for T in sorted(V)if len(T)==3 and set(T)<=set(S))
 cover.append([mask(S),item[0],item[1]])
assert len(cover)==252
out=dict(data=DATA,rho=str(rho),epsilon=str(eps),polynomials=len(polys),zero_constant=z0,lead_signs=''.join('+' if s>0 else '-' for k,s in lead),K=[str(K1),str(K2)],scales=[str(sx),str(sy)],physical_height_scale=str(h),physical_h_sq_bound=str(hb),branch_pair_counts=[sum(len(T)==2 for T in V)for V in W],branch_triple_counts=[sum(len(T)==3 for T in V)for V in W],union_triples=sorted(map(mask,union)),cover_fives=252,cover_map=cover,actual_normalized_min_power=[str(x)for x in margins],branch_affine_witnesses=[[[mask(T),[str(x)for x in v]]for T,(v,mm)in sorted(V.items())]for V in W],physical_stock=[[str(x)for x in p]for p in stock],actual_balls=real_centers)
print('CERT',json.dumps(out,separators=(',',':')))
