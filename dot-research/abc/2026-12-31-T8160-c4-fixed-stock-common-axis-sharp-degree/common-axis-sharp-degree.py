"""Complete exact acceptance audit for three sharp five-point common-axis thresholds. Standard library only. Usage: python3 -B common-axis-sharp-degree.py common-axis-degree-cases.json
Needs sibling fixed-stock-reciprocal-threshold.py. Files involve only ordinary Euclidean ellipse geometry."""
from fractions import Fraction as F
import sys,itertools,json,math,hashlib,pathlib,importlib.util
if not __debug__:raise RuntimeError('Do not use -O')
def bind():
 p=pathlib.Path(__file__).with_name('fixed-stock-reciprocal-threshold.py')
 assert hashlib.sha256(p.read_bytes()).hexdigest()=='e07f062e92413089f1061ca65085ddac64fede8261e4079de275a2180f483d93'
 sp=importlib.util.spec_from_file_location('geometry_fixed_stock',p);v=importlib.util.module_from_spec(sp);sp.loader.exec_module(v);return v
def pplus(a,b,s=1):
 x=[F(0)]*max(len(a),len(b))
 for i,v in enumerate(a):x[i]+=v
 for i,v in enumerate(b):x[i]+=s*v
 return pnorm(x)
def pnorm(x):
 y=list(x)
 while len(y)>1 and not y[-1]:y.pop()
 return tuple(y)
def ptimes(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return pnorm(z)
def pscale(a,h):return pnorm([F(h)*v for v in a])
def peval(p,x):
 s=0
 for h in p[::-1]:s=s*x+h
 return s
def pprim(p):
 n=math.lcm(*(F(t).denominator for t in p));D=[int(F(t)*n) for t in p];m=math.gcd(*D);return tuple((1 if D[-1]>0 else -1)*t//m for t in D) if m else (0,)
def dirW(t):
 k=1+t*t;return (1-t*t)/k,2*t/k

def trim(a):return pnorm([F(x) for x in a])
def divrem(a,b):
 a=list(trim(a));b=trim(b);assert any(b);qq=[F(0)]*max(1,len(a)-len(b)+1)
 while len(a)>=len(b) and any(a):
  t=a[-1]/b[-1];k=len(a)-len(b);qq[k]+=t
  for i,w in enumerate(b):a[k+i]-=t*w
  a=list(pnorm(a))
 return pnorm(qq),pnorm(a)
def monic(a):return pscale(a,1/F(a[-1])) if any(a) else (F(0),)
def gcdp(a,b):
 while any(b):a,b=b,divrem(a,b)[1]
 return monic(a)
def diffp(a):return tuple(F(i)*a[i] for i in range(1,len(a))) or (F(0),)
def sgn(x):return int(x>0)-int(x<0)
def primsigned(a):
 b=pprim(a);return tuple(sgn(a[-1])*v for v in b) if any(a) else (0,)
def stripfactor(a,f):
 q,r=divrem(a,f);assert not any(r);return q
def roots_between(p,a,b):
 assert a<b and len(p)>0
 if len(trim(p))<=1:return 0
 q=stripfactor(p,gcdp(p,diffp(p)))
 for t in (a,b):
  if peval(q,t)==0:q=stripfactor(q,(-t,1))
 if len(q)<2:return 0
 seq=[primsigned(q),primsigned(diffp(q))]
 while 1:
  v=divrem(seq[-2],seq[-1])[1]
  if not any(v):break
  seq.append(primsigned(pscale(v,-1)))
 def var(t):
  sg=[sgn(peval(z,t)) for z in seq];sg=[u for u in sg if u];return sum(u!=v for u,v in zip(sg,sg[1:]))
 return var(a)-var(b)
def det(A):
 n=len(A)
 if not n:return 1
 B=[list(map(int,r))for r in A];prev=1;sg=1
 for j in range(n-1):
  k=next((k for k in range(j,n)if B[k][j]),None)
  if k is None:return 0
  if k!=j:B[j],B[k]=B[k],B[j];sg=-sg
  v=B[j][j]
  for i in range(j+1,n):
   s=B[i][j]
   for k in range(j+1,n):
    t=B[i][k]*v-s*B[j][k];assert not(t%prev);B[i][k]=t//prev
   B[i][j]=0
  prev=v
 return sg*B[-1][-1]
def evalresultant(N,D,h):
 # One coefficient scale for numerator and denominator, fixed degree under specialization.
 a=math.lcm(*(F(t).denominator for t in tuple(N)+tuple(D)));N=[int(v*a) for v in N];D=[int(v*a)for v in D]
 m=max(len(N),len(D))-1;N+=[0]*(m+1-len(N));D+=[0]*(m+1-len(D));h=pprim(h);n=len(h)-1
 arr=[]
 for s in range(n+1):
  f=list(reversed([t-s*v for t,v in zip(N,D)]));g=h[::-1];A=[]
  for v,z in [(f,n),(list(g),m)]:
   for k in range(z):A.append([0]*k+v+[0]*(z-k-1))
  arr.append(det(A))
 # Interpolate determinant in s using n+1 integer values (degree <= n).
 out=(F(0),);poly=(F(1),);diff=arr
 for k in range(n+1):
  out=pplus(out,pscale(poly,diff[0]));poly=pscale(ptimes(poly,(-k,1)),F(1,k+1));diff=[v-u for u,v in zip(diff,diff[1:])]
 return pprim(out)
def candidate_inventory(T):
 Z=[];events={(-1,1),(1,1)};papers={(1,-1)}
 for e,f,A,B,C in T:
  D=trim((B,2*C,-B));N=trim((-A,0,-A));p=pplus(D,N);m=pplus(D,N,-1);Z.append((D,N,p,m))
  for v in (D,p,m):
   if len(v)>1:events.add(pprim(v))
 for i,j in itertools.combinations(range(len(T)),2):
  v=pplus(ptimes(Z[i][1],Z[j][0]),ptimes(Z[j][1],Z[i][0]),-1)
  if len(v)>1:events.add(pprim(v))
 for i,(d,n,p,m) in enumerate(Z):
  for j,(dd,nn,pp,mm) in enumerate(Z):
   if i==j:continue
   N=ptimes(p,mm);D=ptimes(m,pp);gd=gcdp(N,D);N=stripfactor(N,gd);D=stripfactor(D,gd)
   h=pplus(ptimes(diffp(N),D),ptimes(N,diffp(D)),-1)
   if not any(h):
    a=N[-1]/D[-1];papers.add(pprim((-a,1)));continue
   assert len(h)-1<=6
   for e in set(events)|{pprim(h)}:
    V=evalresultant(N,D,e);assert any(V)
    if len(V)>1:papers.add(V)
 return papers
def lower_events(T,G2):
 N=[];H=[];v=set()
 def ap(z):
  if len(z)>1:v.add(pprim(z))
 for e,f,A,B,C in T:
  d=trim((B,2*C,-B));n=trim((-A,0,-A));p=pplus(d,n);m=pplus(d,n,-1)
  N.append(p);H.append(m);ap(d);ap(p);ap(m)
 for i in range(len(T)):
  for j in range(len(T)):
   if i!=j:ap(pplus(ptimes(N[i],H[j]),pscale(ptimes(H[i],N[j]),G2),-1))
 return sorted(v)
def interval_stab(T,n,G2):
 # Independent of a global signed-color assumption: compute the open t-interval for EACH edge.
 intervals={}
 for e,f,A,B,C in T:
  k=B*n[0]+C*n[1]
  if not k:return False
  t=-A/k
  for v,lower in [(e,k>0),(f,k<0)]:
   l,h=intervals.get(v,(F(-1),F(1)));intervals[v]=(max(l,t),h)if lower else(l,min(h,t))
 if not intervals:return True
 if any(l>=h for l,h in intervals.values()):return False
 u=min(h for l,h in intervals.values());v=max(l for l,h in intervals.values())
 if v<u:return True
 if any(h<=v for l,h in intervals.values() if l>=u):return False
 return (1+v)*(1-u)<G2*(1-v)*(1+u)
def certify_no(T,c,G2):
 E=lower_events(T,G2);assert len(E)==c['lower_distinct_event_count'];cuts=[(F(a),F(b),set(ids))for a,b,ids in c['lower_event_isolators']]
 occur=[0]*len(E);assert all(-1<=a<=b<=1 for a,b,idx in cuts) and all(v[1]<w[0] for v,w in zip(cuts,cuts[1:]))
 for a,b,ids in cuts:
  hits=set()
  for i,p in enumerate(E):
   if a==b:n=int(peval(p,a)==0)
   else:
    assert peval(p,a)!=0 and peval(p,b)!=0
    n=roots_between(p,a,b)
   assert n in (0,1)
   if n:hits.add(i);occur[i]+=1
  assert hits==ids and hits
  if a!=b and len(ids)>1:
   t=next(iter(ids));g=E[t]
   for i in ids:g=gcdp(g,E[i])
   assert roots_between(g,a,b)==1
 for i,p in enumerate(E):assert occur[i]==roots_between(p,F(-1),F(1))+int(peval(p,-1)==0)+int(peval(p,1)==0)
 lo=[F(-1)]+[b for a,b,h in cuts];hi=[a for a,b,h in cuts]+[F(1)];tests=0
 for a,b in zip(lo,hi):
  if a<b:assert not interval_stab(T,dirW((a+b)/2),G2);tests+=1
 return tests
def field_irreducible(poly,p):
 assert p>=2 and all(p%j for j in range(2,math.isqrt(p)+1))
 def tr(z):
  v=[int(a)%p for a in z]
  while len(v)>1 and v[-1]==0:v.pop()
  return tuple(v)
 def rem(a,b):
  v=list(tr(a));b=tr(b);assert any(b);inv=pow(b[-1],p-2,p)
  while len(v)>=len(b) and any(v):
   k=len(v)-len(b);h=v[-1]*inv%p
   for i,t in enumerate(b):v[k+i]=(v[k+i]-h*t)%p
   v=list(tr(v))
  return tuple(v)
 def gcd(a,b):
  while any(b):a,b=b,rem(a,b)
  return a
 poly=tr(poly);n=len(poly)-1;assert n==6
 def modpow(a,k):
  r=(1,)
  while k:
   if k&1:r=rem(ptimes(r,a),poly)
   a=rem(ptimes(a,a),poly);k//=2
  return tr(r)
 xx=(0,1)
 for h in (2,3,6):
  g=tr(pplus(modpow(xx,p**h),xx,-1))
  if h==6:assert not any(g)
  else:assert len(gcd(poly,g))==1
 return True
def check_case(lib,rc):
 P=[tuple(map(F,p))for p in rc['points']];T=lib.coeff_stock(P);lo,hi=map(F,rc['square_bracket']);f=tuple(map(int,rc['square_poly_desc'][::-1]))
 assert field_irreducible(f,rc['irreducibility_prime']) and roots_between(f,lo,hi)==1
 neg=[F(a)for a in rc['negative_root_bracket']];assert neg[0]<neg[1]<0 and peval(f,neg[0])*peval(f,neg[1])<0
 checks=certify_no(T,rc,lo)
 y=rc['upper_yes'];n=list(map(F,y['n']));a,b=F(y['tlo']),F(y['thi']);assert sum(t*t for t in n)==1 and -1<a<b<1
 assert (1+b)*(1-a)<hi*(1-b)*(1+a)
 A=(1+a*n[0],a*n[1],1-a*n[0]);B=(1+b*n[0],b*n[1],1-b*n[0])
 assert all(lib.edge_owned(P,A,e) or lib.edge_owned(P,B,e) for e in itertools.combinations(range(len(P)),2))
 inventory=candidate_inventory(T);hits=0
 for v in inventory:
  while len(v)>=len(f):
   q,r=divrem(v,f)
   if any(r):break
   hits+=1;v=q
  assert peval(v,lo)!=0 and peval(v,hi)!=0 and not roots_between(v,lo,hi)
 assert hits>0
 print('DEGREE',len(P),len(T),'crossings;',len(inventory),'resultants or constants;',checks,'lower decision sectors; 10 true edges at upper bracket; G squared degree 6, G degree 12;',lo,hi)
if __name__=='__main__':
 lib=bind();rc=json.loads(pathlib.Path(sys.argv[1]).read_text());assert len(rc)==3
 for c in rc:check_case(lib,c)
