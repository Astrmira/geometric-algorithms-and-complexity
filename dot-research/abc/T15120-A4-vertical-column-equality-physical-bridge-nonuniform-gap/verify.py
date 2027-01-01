from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from collections import Counter
import json
def det(a,b,p):return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
def mix(p,q,t):return tuple(a+t*(b-a) for a,b in zip(p,q))
def clip(C,a,b):
 D=[]
 for p,q in zip(C,C[1:]+C[:1]):
  x,y=det(a,b,p),det(a,b,q)
  if x>=0:D.append(p)
  if x*y<0:D.append(mix(p,q,x/(x-y)))
 out=[]
 for p in D:
  if not out or out[-1]!=p:out.append(p)
 if len(out)>1 and out[0]==out[-1]:out.pop()
 return out
def area(C):return sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(C,C[1:]+C[:1]))
def center(C):return tuple(sum(p[i] for p in C)/len(C) for i in (0,1))
def cells(P):
 n=len(P);C=P[:]
 for i in range(n):C=clip(C,P[i-1],P[(i+1)%n])
 assert len(C)>=3 and area(C)>0
 L=[C]
 for i,j in combinations(range(n),2):
  Z=[]
  for c in L:
   for x,y in [(i,j),(j,i)]:
    d=clip(c,P[x],P[y])
    if len(d)>=3 and area(d)>0:Z.append(d)
  L=Z
 return [center(c) for c in L]
def cap(P,p,i,j):return int(det(P[i],P[j],p)<0)
def cap_target(n,l):return max(0,min(l-2,n-4))

from pathlib import Path
def stock(X,d,e):
 V=[(F(0),F(0)),(F(2),F(1)),(4-2*d,F(2)),(-4+2*d,F(2)),(F(-2),F(1))]
 return [(e*x,e*e*x*x) for x in X]+V[1:]
def cap_signature(P,p,r):
 return [sum(cap(P,p,t,r+j) for t in range(r)) for j in range(4)]
def full_check(P,W):
 n=len(P);E=list(combinations(range(n),2))
 if any(det(*T)<=0 for T in combinations(P,3)):return None
 if any(det(P[i],P[(i+1)%n],p)<=0 or det(P[i-1],P[(i+1)%n],p)<=0 for i in range(n) for p,w in W):return None
 if any(det(P[i],P[j],p)==0 for i,j in E for p,w in W):return None
 if any(sum((w for p,w in W if cap(P,p,i,j)),F(0))!=cap_target(n,j-i) for i,j in E):return None
 assert sum(w for p,w in W)==n-4
 ct=0
 for i,j,k in combinations(range(n),3):
  b=sum((v-u)%n in (1,n-1) for u,v in [(i,j),(j,k),(i,k)])
  z=sum((w for p,w in W if min(det(P[i],P[j],p),det(P[j],P[k],p),det(P[k],P[i],p))>0),F(0))
  assert z==2-b;ct+=len(W)
 return dict(caps=len(E),triangles=ct,signs=len(E)*len(W),convex_triples=n*(n-1)*(n-2)//6)
def vertical_construct(D):
 r=D['r'];X=list(range(r));d=F(1,10);eta=d/(2-d);s1,s2,s3,s4=F(2),2-d,-2+d,F(-2)
 alpha=F(r-1,2*(r-2));beta=1-alpha;gamma=F(1,r-2)
 R=[(t,F(c),F(w)) for t,c,w in D['weights']]
 assert all(w>0 and c>0 and 0<t<r-1 for t,c,w in R)
 for t in range(1,r-1):
  z=sorted({(X[t]-X[u])*(X[v]-X[t]) for u in range(t) for v in range(t+1,r)})
  assert sum(w for tt,c,w in R if tt==t)==2*beta
  assert all(z[0]<c<z[-1] and c not in z for tt,c,w in R if tt==t)
 for u,v in combinations(range(r),2):
  assert sum((w for t,c,w in R if u<t<v and c<(X[t]-X[u])*(X[v]-X[t])),F(0))==max(0,v-u-2)
 for step in range(4,100):
  e=F(1,2**step);P=stock(X,d,e);W=[];desired=[]
  def put(p,w,h,inn):
   if w:W.append((p,w));desired.append((h,inn))
  put((F(0),F(6,5)),alpha,[0,0,r,r],0)
  yr=F(1,2);zr=(1-yr/2)*F(X[-2]+X[-1],2)
  yl=1+d/20;zl=(1-yl/2)*F(X[0]+X[1],2)
  put((s2*yr+e*zr,yr),beta,[0,r-1,r,r],0)
  put((s3*yl+e*zl,yl),beta,[0,0,1,r],0)
  for t,c,w in R:
   put((e*X[t]+e*e*F(s1+s2,2)*c,e*e*(X[t]*X[t]+c)),w/2,[t,t+1,t+1,t+1],1)
   put((e*X[t]+e*e*F(s3+s4,2)*c,e*e*(X[t]*X[t]+c)),w/2,[t,t,t,t+1],1)
  for a,b,w in [(0,r-1,beta)]+[(i,i+1,gamma) for i in range(r-1)]:
   theta=eta*(X[b]-X[a])/(4*(1+eta))
   Y=(X[b]-X[a]-2*theta)/(s2-s3);Q=X[a]+theta+s2*Y
   assert Y>0
   put((e*Q,e*Y),w,[a,a+1,b,b+1],0)
  if any(cap_signature(P,p,r)!=h or cap(P,p,0,r-1)!=inn for (p,w),(h,inn) in zip(W,desired)):continue
  z=full_check(P,W)
  if z is None:continue
  a=sum(w for (p,w),(h,inn) in zip(W,desired) if h==[0,0,r,r] and not inn)
  assert a==alpha
  assert sum(w for p,w in W)==r
  z.update(r=r,scale_step=step,vertical_terms=len(R),physical_points=len(W),alpha=str(a))
  return z
 raise AssertionError(r)
def irregular(D):
 r=D['r'];X0=D['x'];d=F(D['delta']);e=F(D['eps']);n=r+4;P=stock(X0,d,e)
 assert d/(2-d)*(X0[-1]-X0[0])<2*min(b-a for a,b in zip(X0,X0[1:]))
 T=list(range(1,r-1));I=list(combinations(range(r),2))
 # Sparse 14-term Farkas functional, column/cap target exactly -1/6.
 lamC={1:3,2:2,3:2}
 lamI={(0,3):-1,(0,4):1,(0,5):-1,(0,6):-2,(1,4):1,(1,5):-1,(1,6):1,(2,6):-1,(3,6):2,(3,7):2,(4,7):-2}
 K={};hist=Counter()
 for t in T:
  z=sorted({(X0[t]-X0[u])*(X0[v]-X0[t]) for u in range(t) for v in range(t+1,r)})
  assert len(z)==t*(r-1-t)
  K[t]=[]
  for a,b in zip(z,z[1:]):
   c=F(a+b,2);sig=tuple(int(u<t<v and c<(X0[t]-X0[u])*(X0[v]-X0[t])) for u,v in I)
   K[t].append(sig);val=lamC.get(t,0)+sum(lamI.get(pair,0)*q for pair,q in zip(I,sig))
   assert val>=0;hist[val]+=1
 assert sum(lamC.values())*F(r-3,r-2)+sum(v*(b-a-2) for (a,b),v in lamI.items())==-F(1,6)
 assert sum(map(abs,lamC.values()))==7 and sum(map(abs,lamI.values()))==15
 assert F(1,6)/(43*2*(r-2)+14)==F(1,3180)
 # Independent entire actual strict fine core: exact L pointwise and
 # equality-inner signature maps into vertical allowed bins.
 E=list(combinations(range(n),2));C=cells(P)
 assert len(C)==D['cells']
 A=[[cap(P,p,i,j) for i,j in E]+[1] for p in C]
 assert all(det(P[i],P[j],p)!=0 for p in C for i,j in E)
 Targ=[cap_target(n,j-i) for i,j in E]+[r]
 obj=[];ei=0
 for p in C:
  H=cap_signature(P,p,r);G=H[1]-H[0]+H[3]-H[2];M=H[2]-H[1]
  bl=int(H[1]==0);br=int(H[2]==r);inn=cap(P,p,0,r-1);S=int(bl and br and not inn)
  obj.append(S);L=2-G-inn+(r-3)*(bl+br)
  assert L>=2*(r-2)*S
  if inn and L==0:
   assert G==1 and M==0
   t=H[0];assert 1<=t<=r-2
   assert tuple(cap(P,p,u,v) for u,v in I) in K[t]
   ei+=1
 assert ei==D['eqinner']
 w=[F(0)]*len(C);lam=[F(0)]*len(Targ)
 for j,v in D['primal']:w[j]=F(v)
 for j,v in D['dual']:lam[j]=F(v)
 assert all(q>=0 for q in w) and all(sum(w[j]*A[j][i] for j in range(len(C)))==Targ[i] for i in range(len(Targ)))
 assert all(sum(z[i]*lam[i] for i in range(len(Targ)))>=o for z,o in zip(A,obj))
 av=sum(a*b for a,b in zip(w,obj));dv=sum(a*b for a,b in zip(lam,Targ))
 assert av==dv==F(D['alpha']) and F(7,12)-av==F(D['gap'])>=F(1,3180)
 W=[(p,wj) for p,wj in zip(C,w) if wj]
 Q=full_check(P,W);assert Q is not None
 return {'r':r,'vertical_columns':sum(hist.values()),'vertical_dual_hist':dict(sorted(hist.items())),'physical_cells':len(C),'coarse_cells':sum(obj),'equality_inner_cells':ei,'alpha':str(av),'actual_gap':str(F(7,12)-av),'analytical_gap':'1/3180','primal_terms':len(W),'dual_terms':len(D['dual']),'literal_checks':Q}
D=json.loads(Path(__file__).with_name('certificate.json').read_text())
print(json.dumps({'construct':[vertical_construct(d) for d in D['vertical']],'irregular':irregular(D['irregular'])},sort_keys=True))
