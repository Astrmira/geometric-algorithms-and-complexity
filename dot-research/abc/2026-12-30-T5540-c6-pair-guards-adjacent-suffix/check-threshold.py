import itertools,math,json
from fractions import Fraction as Q
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def scale(a,s):return tuple(s*x for x in a)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def V(p):x,y=p;return (x,y,x*x,x*y,y*y)
def DV(p,d):x,y=p;a,b=d;return (a,b,2*a*x,a*y+b*x,2*b*y)
def det(A):
 A=[list(x) for x in A];n=len(A);sgn=1;prev=1
 for k in range(n-1):
  r=next((r for r in range(k,n) if A[r][k]),None)
  if r is None:return 0
  if r!=k:A[k],A[r]=A[r],A[k];sgn=-sgn
  p=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):A[i][j]=(p*A[i][j]-A[i][k]*A[k][j])//prev
   A[i][k]=0
  prev=p
 return sgn*A[-1][-1]
def row(p):
 d=math.lcm(*(x.denominator if isinstance(x,Q) else 1 for x in p))
 return (d,)+tuple(int(d*x) for x in p)
def facet_inventory(points):
 X=[row(p) for p in points];N=len(X);F=set();nonzero=0
 for ss in itertools.combinations(range(N),5):
  R=[X[i] for i in ss]
  n=[(-1)**j*det([r[:j]+r[j+1:] for r in R]) for j in range(6)]
  if not any(n):continue
  nonzero+=1;pos=neg=False;zero=[]
  for i,v in enumerate(X):
   t=dot(n,v)
   if t>0:pos=True
   elif t<0:neg=True
   else:zero.append(i)
   if pos and neg:break
  if pos and neg:continue
  F.add(tuple(zero))
 return F,nonzero
def construct(p,d,u,M):
 K=4*(M+1)**2;C=[];wg=[];bounds=[]
 for i,j in itertools.combinations(range(len(p)),2):
  e=sub(p[j],p[i]);n=(-e[1],e[0]);wg.append(n)
 for i,j in itertools.combinations(range(len(p)),2):
  e=sub(p[j],p[i]);n=(-e[1],e[0])
  c=1+max([Q(0)]+[2*abs(Q(dot(w,n),dot(w,e))) for w in wg if dot(w,e)!=0])
  alpha=Q(dot(d,e),dot(e,e));beta=Q(dot(d,n),dot(e,e))
  bnd=K*(abs(alpha)*max(Q(4),1/c)+abs(beta)*(1+4*c)/2)
  C.append((i,j,e,n,c));bounds.append(bnd)
 dlt=Q(1,10**6*(M+1)**2)
 assert max(bounds)*dlt<Q(1,2)
 assert max(bounds)*dlt<min(abs(u[i]-u[j]) for i,j in itertools.combinations(range(len(p)),2))/2
 for i,j,k in itertools.combinations(range(len(p)),3):
  e=sub(p[j],p[i]);f=sub(p[k],p[i]);D=cross(e,f)
  if D:
   aa=Q(cross(d,f),D);bb=Q(cross(e,d),D)
   assert (abs(aa)+abs(bb))*max(bounds)*dlt*dlt<1
 A=[];tags=[]
 for i,P in enumerate(p):
  for t in range(1,M+1):
   z=add(P,scale(d,dlt*t))
   A.append(add(V(z),scale(DV(z,d),dlt*u[i])));tags.append((i,t))
 G=[]
 for i,j,e,n,c in C:
  G.append(V(scale(add(p[i],p[j]),Q(1,2))))
  for sign in (-1,1):
   cov=(c*e[0]**2+2*sign*e[0]*n[0],c*e[0]*e[1]+sign*(e[0]*n[1]+e[1]*n[0]),c*e[1]**2+2*sign*e[1]*n[1])
   G.append(add(V(p[i]),(0,0)+cov))
 G=list(dict.fromkeys(G));return A,G,tags,dlt
def analyze(p,d,u,M):
 A,G,tags,dlt=construct(p,d,u,M)
 for typ,X in (("raw",A),("augmented",A+G)):
  F,N=facet_inventory(X);outer=span_bad=off_line=rowfull=nonzero=0;inter=0;mixed=0;order_checks=0;repeat_checks=0
  for face in F:
   U=[tags[j] for j in face if j<len(A) and 2<=tags[j][1]<=M-1]
   if not U:continue
   inter+=1
   if any(j>=len(A) for j in face):mixed+=1
   my=any(all(i*M+t-1 in face for t in range(1,M+1)) for i,s in U)
   if my:rowfull+=1;continue
   nonzero+=1
   if max(t for i,t in U)-min(t for i,t in U)>1:span_bad+=1
   I=sorted(set(i for i,t in U))
   if any(cross(sub(p[j],p[i]),sub(p[k],p[i])) for i,j,k in itertools.combinations(I,3)):off_line+=1
   if typ=="augmented":
    for (i,t),(j,s) in itertools.combinations(U,2):
     if i!=j:
      assert (t-s)*(u[i]-u[j])<=0;order_checks+=1
    rep=[i for i in I if len(set(t for j,t in U if j==i))==2]
    assert len(rep)<=1
    if rep:
     i=rep[0];t=min(t for j,t in U if j==i)
     for j,s in U:
      if j!=i:
       assert s==t+(u[j]<u[i]);repeat_checks+=1
  if typ=="augmented":assert span_bad==off_line==0
  print(json.dumps(dict(stock=typ,macros=len(p),suffixes=M,points=len(X),candidates=math.comb(len(X),5),independent_candidates=N,
   true_facets=len(F),interior_contact_facets=inter,mixed_interior_contact_facets=mixed,rowfull_contacts=rowfull,
   positive_curvature_contacts=nonzero,nonadjacent_suffix_faces=span_bad,noncollinear_macro_faces=off_line,threshold_order_checks=order_checks,repeated_macro_threshold_checks=repeat_checks),sort_keys=True),flush=True)
analyze([(Q(0),Q(0)),(Q(1),Q(0)),(Q(0),Q(1))],(Q(1),Q(2)),[Q(-1,8),Q(1,11),Q(1,7)],5)
analyze([(Q(0),Q(0)),(Q(1),Q(0)),(Q(3),Q(0))],(Q(1),Q(2)),[Q(-1,8),Q(1,11),Q(1,7)],5)
p=[(Q(i),Q(0)) for i in range(6)];u=[Q(i**3,1000)-Q(1,16) for i in range(6)]
d=(Q(1),Q(2));M=5
A,G,tags,dl=construct(p,d,u,M)
checks=0
for t in range(1,M+1):
 # (y-2delta*t)^2, as affine linear score in V coordinates
 w=(4*dl*dl*t*t,0,-4*dl*t,0,0,1)
 Z=[]
 for j,P in enumerate(A+G):
  val=dot(w,(1,)+P)
  assert val==0 if j<len(A) and tags[j][1]==t else val>0
  checks+=1
  if val==0:Z.append(row(P))
 assert len(Z)==6
 assert any(det([z[:j]+z[j+1:] for z in Z[:5]])!=0 for j in range(6))
print(json.dumps(dict(stock="six-site-designated",macros=6,suffixes=5,originals=len(A),auxiliaries=len(G),true_designated_facets=5,strict_support_signs=checks),sort_keys=True))
