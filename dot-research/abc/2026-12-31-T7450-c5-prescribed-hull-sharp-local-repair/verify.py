"""Arbitrary hull-neighbor count: construct true finite integer common-repair GP stocks and audit every physical trace."""
import sys,itertools,collections,json,hashlib,random,math
from fractions import Fraction as F
from pathlib import Path
import construct as s
from core import dot,mask,det
from codim import truth_witnesses,lower_cells
from polar import lower_score,split
C=itertools.combinations
def Pbank(d,k,m,q):
 ns=k-2;R=tuple(range(d-k+1));r=len(R);S=tuple(range(ns));V=tuple(range(ns,ns+m));p0=V[0]
 assert 2<=q<=m-1
 e=[tuple(sorted((V[i],V[(i+1)%m])))for i in range(m)]
 tau=[(p0,V[j],V[j+1])for j in range(1,m-1)]
 facets=sorted({tuple(sorted(S+v))for v in e}|{tuple(sorted(tuple(t for t in S if t!=a)+v))for a in S for v in tau})
 seen={tuple(sorted(S+e[j]))for j in range(q)};full=[tuple(sorted(S+b))for b in tau]
 T0=[tuple(sorted(S+(p0,V[j])))for j in range(q,m-1)];H0=set(S+V[:q+1]);h=[F(-int(j==p0))for j in range(ns+m)]
 def cloud():
  st=F(-1)if k==3 else F(-3,5);rs=F(0)if k==3 else F(4,5)
  A=[tuple(rs*x for x in a)+(F(0),F(0),st)for a in s.simplex(k-3)[0]]
  for j in range(m):
   front=j<=q
   t=F(-1,11)+F(2*j,11*q)if front else F(-1,17)+F(3*(j-q),23*(m-q))
   sg=1 if front else -1
   tx,ty=sg*(1-t*t)/(1+t*t),sg*2*t/(1+t*t)
   t=F(1,3)+(F(1,10**6)if j==0 else 0);z=2*t/(1+t*t);rad=(1-t*t)/(1+t*t)
   A.append((F(0),)*(k-3)+(rad*tx,rad*ty,z))
  H=s.hull_planes(A,facets);assert H
  # Rational pure xy Klein boost: c=(3/5,0), s=4/5.
  j=k-3;c=F(3,5);sf=F(4,5)
  W=[]
  for a in A:
   den=1-c*a[j];assert den>0;W.append(tuple((x-c if t==j else sf*x)/den for t,x in enumerate(a)))
  Z=s.hull_planes(W,facets);assert Z and {f for f,b in Z.items()if b[0]>0}==seen
  assert all(s.weighted_lower(W,f,h)for f in full)and s.origin_guards(W,T0) is not None
  return W
 A=cloud();rng=random.Random(82+109*d+13*k+7*m+q)
 for tr in range(1,241):
  Q=[]
  for a in A:
   sg=1 if a[-1]>=0 else -1;t=[x/(1+sg*a[-1])+F(rng.randint(-100,100),10**(8+tr//8))for x in a[:-1]];v=dot(t,t)
   Q.append(tuple(2*x/(1+v)for x in t)+(sg*(1-v)/(1+v),))
  X,_=s.integral(Q)
  if not all(det([X[j]for j in J])for J in C(range(len(Q)),k))or not all(det([[1,*X[j]]for j in J])for J in C(range(len(Q)),k+1)):continue
  G=s.hull_planes(Q,facets);O=s.origin_guards(Q,T0)
  if G and {f for f,b in G.items()if b[0]>0}==seen and all(b[0]for b in G.values()) and O is not None and all(s.weighted_lower(Q,f,h)for f in full):break
 else:raise ValueError('angular perturb')
 shift=lambda J:tuple(i+r for i in J);ts=[shift(T)for T in T0];needed=[shift(J)for J in facets if J not in seen];ws={shift(t):w[0]+r for t,w in O.items()}
 U,weights=s.simplex(d-k);PP=[tuple(x/4 for x in a)+(F(0),)*k for a in U]+[(F(0),)*(d-k)+tuple(a)for a in Q]
 for ieta in range(6,101):
  eta=F(1,10**ieta);Y=PP[:];Y[p0+r]=tuple((1-eta)*x for x in PP[p0+r]);X,_=s.integral(Y);pure=[v[-k:]for v in X[r:]]
  if s.link_exact(X,R,needed)and all(s.guards_int(X,T,R,ws[T])for T in ts)and all(s.support_int(pure,j)[0]for j in full):break
 else:raise ValueError('radial')
 W=[]
 for T in ts:W.extend(s.extend_scores(X,R,weights,T,lower_score(pure,tuple(j-r for j in T),full)))
 b=F(1)
 for T,A,B in W:
  for i,p in enumerate(X):
   f=dot(A,p)+B-dot(p,p);assert bool(i in T)==(f>0)and f
   b=max(b,4*F(1000*sum(abs(a-2*x)for a,x in zip(A,p))+1000000*d,abs(f)))
 z=max(100000,math.ceil(b)+1)
 for tr2 in range(1,241):
  Z=z*10**(tr2//8)
  P=[[x*Z for x in a]for a in X[:r]]+[[x*Z+rng.randint(-1000,1000)for x in a]for a in X[r:]]
  if not all(det([[1,*P[i]]for i in j])for j in C(range(len(P)),d+1))or not all(det([[1,*P[i],dot(P[i],P[i])]for i in j])for j in C(range(len(P)),d+2)):continue
  if not s.link_exact(P,R,needed)or not all(s.guards_int(P,T,R,ws[T])for T in ts):continue
  if all(all((Z*dot(A,p)+B*Z*Z-dot(p,p))*(1 if j in T else -1)>0 for j,p in enumerate(P))for T,A,B in W):break
 else:raise ValueError('full perturb')
 n=len(P);truth,_,sc=truth_witnesses(P);cells=lower_cells(P);M=(1<<n)-1
 hfac={j for j,b in collections.Counter(t for f in cells for t in C(f,d)).items()if b==1};V={i for f in cells if set(R)<=set(f)for i in f if i not in R}
 hull=set()
 for t in C(range(n),d):
  A=[[1,*P[j]]for j in t];sv={1 if a>0 else -1 if a<0 else 0 for i in range(n)if i not in t for a in [det(A+[[1,*P[i]]])]}
  assert 0 not in sv
  if len(sv)==1:hull.add(t)
 assert hfac==hull
 H={i for f in hull if set(R)<=set(f)for i in f if i not in R};assert H=={i+r for i in H0} and V==set(range(r,n))
 actual=[T for T in C(sorted(V),k)if not truth[mask(T)]and all(truth[mask(a)]for i in range(k)for a in C(T,i))and all(truth[mask((*T,j))]for j in R)]
 assert set(actual)==set(ts) and len(actual)==len(V)-len(H)
 bad=bytearray(1<<n);nc=0
 for J in C(range(n),d+2):
  A=[[1,*P[i]]for i in J];w=[(-1)**i*det(A[:i]+A[i+1:])for i in range(len(J))];D=sum(a*dot(P[i],P[i])for a,i in zip(w,J));assert all(w)and D
  t=mask(i for a,i in zip(w,J)if a*D>0);rem=M^mask(J);u=rem;nc+=1
  while True:
   bad[t|u]=1
   if not u:break
   u=(u-1)&rem
 assert all(bool(x)!=truth[i]for i,x in enumerate(bad))
 out=dict(d=d,k=k,q=q,physical=P,R=R,targets=actual,hull=sorted(H),link=sorted(V),all_masks=len(truth),circuits=nc,physical_score_comparisons=sc,previous_bound=len(V)-k,sharp_bound=len(V)-len(H),explicit_repair_scores=len(W))
 print((d,k,m,q),'hvt',(len(H),len(V),len(ts)),'masks',len(truth),flush=True);return out

def main():
 O=[]
 for args in [(3,3,5,2),(3,3,6,3),(3,3,5,4),(4,3,5,2),(4,4,5,2),(4,4,6,3),(5,4,5,2),(5,5,4,2)]:
  O.append(Pbank(*args))
 text=json.dumps(O,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(text),'SHA',hashlib.sha256(text.encode()).hexdigest(),flush=True)
 print('TOTAL',sum(x['all_masks']for x in O),sum(x['circuits']for x in O),sum(x['physical_score_comparisons']for x in O),sum(x['sharp_bound']for x in O),sum(x['explicit_repair_scores']for x in O))
 if len(sys.argv)>1 and sys.argv[1]=='--emit':print('EVIDENCE',text,end='')
if __name__=='__main__':main()
