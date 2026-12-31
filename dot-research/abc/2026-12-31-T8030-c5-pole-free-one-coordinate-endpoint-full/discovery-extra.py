import sys,json,itertools,math,collections,hashlib,gzip,base64
from pathlib import Path
from fractions import Fraction as F
# Separate determinant / Cramer implementation; no SciPy or discovery imports.
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);A=[list(map(int,r))for r in A];prev=1;sg=1
 for i in range(n-1):
  h=next((h for h in range(i,n)if A[h][i]),None)
  if h is None:return 0
  if h!=i:A[i],A[h]=A[h],A[i];sg=-sg
  v=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    num=A[j][k]*v-A[j][i]*A[i][k];assert num%prev==0;A[j][k]=num//prev
   A[j][i]=0
  prev=v
 return sg*A[-1][-1]
def cramer(A,b):
 d=det(A)
 if not d:return None
 return tuple(F(det([r[:j]+[v]+r[j+1:]for r,v in zip(A,b)]),d)for j in range(len(A)))
def sg(x):return (x>0)-(x<0)
def gcdv(v):
 g=math.gcd(*map(abs,v));assert g;return tuple(x//g for x in v)
def imp(P,J):
 a=P[J[0]];R=[P[j]for j in J[1:]];A=[[2*(x-y)for x,y in zip(p,a)]for p in R];b=[dot(p,p)-dot(a,a)for p in R];co=cramer(A,b);assert co
 d=math.lcm(*(x.denominator for x in co));num=[int(x*d)for x in co]
 H=gcdv([d,*[-2*q for q in num],2*dot(num,a)-d*dot(a,a)])
 assert H[0]>0
 for j in J:assert H[0]*dot(P[j],P[j])+dot(H[1:4],P[j])+H[4]==0
 return H
def verify(root,recs):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);assert n==16
 J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};I5={J:i for i,J in enumerate(J5)}
 A=[[1,*p,dot(p,p)]for p in P];signs={J:sg(det([A[i]for i in J]))for J in J5};assert all(signs.values())
 def chi(J):
  assert len(set(J))==5
  return (-1)**sum(a>b for i,a in enumerate(J)for b in J[i+1:])*signs[tuple(sorted(J))]
 # Independent necessary-mutability test via outside-product constant
 # for every pair of B rows, plus direct convex-circuit cofactor checks.
 valid=[];gp_checks=0;ex_checks=0
 for b,B in enumerate(J5):
  W=[w for w in range(n)if w not in B];ok=True
  for i,j in C(B,2):
   C0=tuple(k for k in B if k not in (i,j));vals=[]
   for w in W:vals.append(chi(C0+(i,w))*chi(C0+(j,w)));gp_checks+=1
   if len(set(vals))>1:ok=False;break
  if not ok:continue
  for w in W:
   J=B+(w,);s=[(-1)**i*chi(J[:i]+J[i+1:])for i in range(6)];s[-1]*=-1;ex_checks+=1
   if not 2<=sum(x>0 for x in s)<=4:ok=False;break
  if ok:valid.append(b)
 assert len(valid)==128
 expected={(b,w)for b in valid for w in J5[b]};assert len(recs)==len(expected)==640;seen=set();S=[imp(P,J)for J in J4]
 def power(j,num,d):
  H=S[j];return H[0]*dot(num,num)+dot(H[1:4],num)*d+H[4]*d*d
 old={(j,w):sg(power(j,P[w],1))for j,J in enumerate(J4)for w in range(n)if w not in J};assert all(old.values());assert len(old)==21840
 H=collections.Counter();goodbases=set();wall_rows=0;endpoint_rows=0;vtrip=0;vertices=0;facets=0;weights=0;min_eps=0;bybase=collections.defaultdict(list)
 def fraction(q):assert len(q)==2 and q[1]>0;return F(*q)
 for b,w,tag,cert in recs:
  assert (b,w) in expected and (b,w) not in seen;seen.add((b,w));H[tag]+=1;bybase[b].append(tag)
  B=J5[b];i=I4[tuple(j for j in B if j!=w)];U=S[i];c=tuple(F(-q,2*U[0])for q in U[1:4]);r2=dot(c,c)-F(U[4],U[0]);assert r2>0
  def L(j):
   assert 0<=j<len(J4) and j!=i and w not in J4[j]
   V=S[j];a=gcdv([old[j,w]*(U[0]*V[k]-V[0]*U[k])for k in range(1,5)])
   return a
  def combination(J,qs):
   nonlocal weights
   assert len(J)==len(qs) and len(set(J))==len(J)
   z=list(map(fraction,qs));assert all(q>=0 for q in z)and any(q>0 for q in z);weights+=len(J)
   return [sum(z[m]*L(j)[k]for m,j in enumerate(J))for k in range(4)]
  if tag=='no-open':
   J,qs=cert;assert 2<=len(J)<=4;z=combination(J,qs);assert z[:3]==[0]*3 and z[3]<=0
  elif tag=='outside':
   J,qs=cert;assert 1<=len(J)<=3;z=combination(J,qs);v=z[:3];dd=dot(v,v);assert dd>r2 and dot(v,c)+z[3]==-dd
  elif tag=='inside':
   pool,dual,nv=cert;assert len(pool)==len(set(pool)) and len(dual)==6;facets+=len(pool)
   R=[L(j)for j in pool]
   for (k,ss),(J,qs) in zip(((k,s)for k in range(3)for s in [-1,1]),dual):
    assert set(J)<=set(pool) and 1<=len(J)<=3
    z=combination(J,qs);target=[0]*3;target[k]=ss;assert z[:3]==target
   vnum=0
   for J in C(range(len(R)),3):
    vtrip+=1;x=cramer([list(R[j][:3])for j in J],[-R[j][3]for j in J])
    if x is None or any(dot(a[:3],x)+a[3]<0 for a in R):continue
    vnum+=1;assert dot([a-b for a,b in zip(x,c)],[a-b for a,b in zip(x,c)])<r2
   assert vnum==nv and nv>0;vertices+=vnum
  elif tag=='wall':
   num,d=cert;assert d>0 and len(num)==3;assert power(i,num,d)==0;goodbases.add(b)
   rest=[j for j,J in enumerate(J4)if w not in J and j!=i]
   assert all(sg(power(j,num,d))==old[j,w]for j in rest);wall_rows+=len(rest)
   # Produce actual exact side endpoints from the rational wall witness.
   ax=max(range(3),key=lambda a:abs(2*U[0]*num[a]+U[a+1]*d));assert 2*U[0]*num[ax]+U[ax+1]*d
   for k in range(100):
    h=2**k;p=[x*h for x in num];u=p.copy();v=p.copy();u[ax]+=d;v[ax]-=d
    su=sg(power(i,u,d*h));sv=sg(power(i,v,d*h))
    if su*sv==-1 and all(sg(power(j,u,d*h))==sg(power(j,v,d*h))==old[j,w]for j in rest):break
   else:raise AssertionError('no explicit side endpoints',b,w)
   min_eps=max(min_eps,k);endpoint_rows+=2*(len(rest)+1)
  else:raise AssertionError(tag)
 assert seen==expected
 return dict(stock='main7',bases=len(J5),valid=len(valid),gp_product_checks=gp_checks,extreme_neighbor_checks=ex_checks,coordinates=len(recs),counts=dict(H),real_wall_bases=len(goodbases),all_five_fixed_coordinate_walls_excluded=len(valid)-len(goodbases),basis_wall_histogram=dict(collections.Counter(x.count('wall')for x in bybase.values())),physical_wall_sign_checks=wall_rows,physical_endpoint_sign_checks=endpoint_rows,exact_certificate_weights=weights,bounded_facets=facets,bounded_vertex_triples=vtrip,bounded_vertex_occurrences=vertices,max_endpoint_fraction_power=min_eps)

def direct(root,recs):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};S=[imp(P,J)for J in J4]
 def power(j,num,d):
  H=S[j];return H[0]*dot(num,num)+dot(H[1:4],num)*d+H[4]*d*d
 old={(j,w):sg(power(j,P[w],1))for j,J in enumerate(J4)for w in range(n)if w not in J};assert all(old.values())
 def fr(q):return F(*q)
 def cramerf(A,b):
  d=math.lcm(*(x.denominator for x in map(F,b)));x=cramer(A,[int(v*d)for v in b])
  return tuple(v/d for v in x)if x else None
 H=collections.Counter();directcases=[];basis=collections.defaultdict(list);extreme=0;ninterval=0
 for b,w,tag,cert in recs:
  if tag=='wall':basis[b].append('positive');continue
  B=J5[b];i=I4[tuple(j for j in B if j!=w)];U=S[i];c=tuple(F(-q,2*U[0])for q in U[1:4]);r2=dot(c,c)-F(U[4],U[0]);olds=old[i,w]
  def L(j):
   V=S[j];a=[old[j,w]*(U[0]*V[k]-V[0]*U[k])for k in range(1,5)];g=math.gcd(*map(abs,a));return tuple(x//g for x in a),F(old[j,w]*V[0]*U[0],g)
  ans=False;detail=None;why=tag
  if tag in ('no-open','outside'):
   J,qs=cert;z=list(map(fr,qs));R=[L(j)for j in J];L0=[sum(z[m]*R[m][0][k]for m in range(len(J)))for k in range(4)];alpha=sum(z[m]*R[m][1]for m in range(len(J)))
   # At original p, every shifted inequality is strict.
   p=P[w];v=[a-h for a,h in zip(p,c)];tau=dot(v,v)-r2
   assert sg(tau)==olds and dot(L0[:3],p)+L0[3]+alpha*tau>0
   if tag=='no-open':
    assert L0[:3]==[0]*3 and L0[3]<=0 and sg(alpha)==olds;ans=True
   else:
    vv=L0[:3];V=dot(vv,vv);assert V>r2 and dot(vv,c)+L0[3]==-V
    if olds==1: # prove f(rho)<=0 for 0<=rho<=r
     if alpha>=0 or V>=4*alpha*alpha*r2:ans=True;detail='endpoint-r'
     else:
      val=-V-alpha*r2-V/(4*alpha);ans=val<=0;detail='vertex'if ans else 'unresolved'
    else: # rho>=r
     if alpha<0:
      if V<=4*alpha*alpha*r2:ans=True;detail='endpoint-r'
      else:
       val=-V-alpha*r2-V/(4*alpha);ans=val<=0;detail='vertex'if ans else 'unresolved'
    if ans:extreme+=1
  elif tag=='inside':
   pool,dual,nv=cert;R=[L(j)for j in pool];ans=True
   # independently check boundedness for all tau: normals invariant.
   for (ax,ss),(J,qs) in zip(((a,s)for a in range(3)for s in [-1,1]),dual):
    v=[sum(fr(q)*L(j)[0][k]for j,q in zip(J,qs))for k in range(3)];T=[0]*3;T[ax]=ss
    assert set(J)<=set(pool)and all(fr(q)>=0 for q in qs)and v==T
   # For each possible active triple, calculate exact affine vertex over tau interval.
   for K in C(range(len(R)),3):
    A=[list(R[j][0][:3])for j in K];x0=cramer(A,[-R[j][0][3]for j in K]);x1=cramerf(A,[-R[j][1]for j in K])
    if x0 is None:assert x1 is None;continue
    assert x1 is not None
    lo,hi=(-r2,F(0))if olds==1 else (F(0),None)
    for (a,alpha) in R:
     s=dot(a[:3],x1)+alpha;v=dot(a[:3],x0)+a[3]
     if not s:
      if v<0:lo,hi=F(1),F(0);break
     elif s>0:lo=max(lo,-v/s)
     else:
      z=-v/s;hi=z if hi is None else min(hi,z)
    if hi is not None and lo>hi:continue
    ninterval+=1
    def f(t):v=[a+b*t-h for a,b,h in zip(x0,x1,c)];return dot(v,v)-r2-t
    if f(lo)>=0 or (hi is None and any(x1)) or (hi is not None and f(hi)>=0):ans=False;break
   detail='all-vertices-below-moving-radius'if ans else 'unresolved'
  else:raise AssertionError(tag)
  H[tag+(' direct-excluded'if ans else ' unresolved')]+=1
  basis[b].append('excluded'if ans else 'unresolved')
  directcases.append([b,w,tag,ans,detail])
 B=collections.Counter(tuple(sorted(v))for v in basis.values())
 out=dict(counts=dict(H),direct_excluded=sum(v for k,v in H.items()if k.endswith('direct-excluded')),positive_walls=sum(v.count('positive')for v in basis.values()),unresolved=sum(v.count('unresolved')for v in basis.values()),bases_all_five_direct_excluded=sum(v==['excluded']*5 for v in basis.values()),outside_quadratic_proofs=extreme,inside_affine_vertex_intervals=ninterval,basis_hist=[[list(k),v]for k,v in sorted(B.items())],cases=directcases)
 print('SUMMARY',json.dumps({k:v for k,v in out.items()if k!='cases'},sort_keys=True,separators=(',',':')),flush=True)
 return out

def extend(root,recs):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};S=[imp(P,J)for J in J4]
 def power(j,num,d):
  H=S[j];return H[0]*dot(num,num)+dot(H[1:4],num)*d+H[4]*d*d
 old={(j,w):sg(power(j,P[w],1))for j,J in enumerate(J4)for w in range(n)if w not in J}
 def cramerf(A,b):
  d=math.lcm(*(x.denominator for x in map(F,b)));x=cramer(A,[int(v*d)for v in b])
  return tuple(v/d for v in x)if x else None
 for b,w,tag,cert in recs:
  if (b,w) not in [(178,4),(1005,11)]:continue
  i=I4[tuple(j for j in J5[b]if j!=w)];U=S[i];c=tuple(F(-q,2*U[0])for q in U[1:4]);r2=dot(c,c)-F(U[4],U[0]);olds=old[i,w]
  def L(j):
   V=S[j];a=[old[j,w]*(U[0]*V[k]-V[0]*U[k])for k in range(1,5)];g=math.gcd(*map(abs,a));return tuple(x//g for x in a),F(old[j,w]*V[0]*U[0],g)
  R={j:L(j)for j,J in enumerate(J4)if w not in J and j!=i};P0=set(cert[0]);pool=set(P0);print('START',b,w,olds,'pool',sorted(pool),flush=True)
  def interval(x0,x1,Ls):
   lo,hi=(-r2,F(0))if olds==1 else (F(0),None);a0,a1=None,None
   for j in Ls:
    a,alpha=R[j];s=dot(a[:3],x1)+alpha;v=dot(a[:3],x0)+a[3]
    if not s:
     if v<0:return F(1),F(0),j,j
     continue
    z=-v/s
    if s>0:
     if z>lo:lo=z;a0=j
    else:
     if hi is None or z<hi:hi=z;a1=j
    if hi is not None and lo>hi:return lo,hi,a0,a1
   return lo,hi,a0,a1
  def violates(x0,x1,interval0):
   lo,hi,_,_=interval0
   if hi is not None and lo>hi:return None
   def f(t):
    v=[a+b*t-h for a,b,h in zip(x0,x1,c)];return dot(v,v)-r2-t
   if f(lo)>=0:return lo
   if hi is not None:
    return hi if f(hi)>=0 else None
   if not any(x1):return None
   t=lo+max(r2,F(1));j=0
   while f(t)<0:t=2*t+max(r2,F(1));j+=1
   assert j<100
   return t
  for itr in range(15):
   add=set();badfull=[]
   for K in C(sorted(pool),3):
    A=[list(R[j][0][:3])for j in K];x0=cramer(A,[-R[j][0][3]for j in K]);x1=cramerf(A,[-R[j][1]for j in K])
    if x0 is None:continue
    z=interval(x0,x1,sorted(pool));t=violates(x0,x1,z)
    if t is None:continue
    u=interval(x0,x1,sorted(R));t2=violates(x0,x1,u)
    if t2 is not None:
     x=[a+b*t2 for a,b in zip(x0,x1)];v=[p-h for p,h in zip(x,c)];badfull.append((K,float(t2/r2),float(dot(v,v)/r2),[float(q/10**14)for q in x],u))
     continue
    add.update(j for j in u[2:]if j is not None and j not in pool)
   print('ITER',itr,'pool',len(pool),'add',sorted(add),'badfull',len(badfull),flush=True)
   if badfull:
    for K,t,r,x,u in badfull[:10]:print('FULL',K,t,r,x, 'interval',[float(z/r2)if z is not None else None for z in u[:2]],flush=True)
    break
   if not add:print('EXCLUDED',b,w,sorted(pool),flush=True);break
   pool.update(add)
if __name__=='__main__':
 L=[]
 for rr in sys.stdin:
  if rr.strip()=='END':break
  L.append(rr.strip())
 raw=gzip.decompress(base64.b64decode(''.join(L)));extend(sys.argv[1],json.loads(raw))
