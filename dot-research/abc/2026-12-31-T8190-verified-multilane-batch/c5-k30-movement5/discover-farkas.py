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

def linear(M,b):
 H=[list(map(F,r))+[F(q)]for r,q in zip(M,b)];m=len(H);r=len(H[0])-1;row=0;piv=[]
 for j in range(r):
  h=next((h for h in range(row,m)if H[h][j]),None)
  if h is None:continue
  H[row],H[h]=H[h],H[row];z=H[row][j];H[row]=[x/z for x in H[row]]
  for k in range(m):
   if k!=row and H[k][j]:
    z=H[k][j];H[k]=[u-z*v for u,v in zip(H[k],H[row])]
  piv.append(j);row+=1
  if row==m:break
 if len(piv)!=r or any(all(x==0 for x in h[:-1]) and h[-1] for h in H):return None
 x=[F(0)]*r
 for i,j in enumerate(piv):x[j]=H[i][-1]
 assert all(dot(row,x)==v for row,v in zip(M,b))
 return x

import numpy as np
from scipy.optimize import linprog
def run(root,D,k):
 P0=json.load(open(Path(root)/'banks.json'))[0]['P'];P=np.array(P0,dtype=float)/1e14;n=len(P);J4=list(C(range(n),4));J5=list(C(range(n),5));I4={J:i for i,J in enumerate(J4)};I5={J:i for i,J in enumerate(J5)};S=[imp(P0,J)for J in J4];D=set(D);Fedges=[set(J5[j])for j in D]
 M=[tuple(J)for J in json.loads(sys.argv[4])] if len(sys.argv)>4 else [J for J in C(range(n),k)if all(set(J)&T for T in Fedges)]
 assert all(all(set(J)&T for T in Fedges)for J in M)
 A4=np.array([P[list(J)]for J in J4]);c=np.linalg.solve(2*(A4[:,1:]-A4[:,:1]),((A4[:,1:]**2-A4[:,:1]**2).sum(2))[:,:,None])[:,:,0]
 r2=((c-A4[:,0])**2).sum(1);bs=(c*c).sum(1)-r2;pv=((P[:,None,:]-c[None,:,:])**2).sum(2)-r2[None,:]
 def power(j,w):
  H=S[j];p=P0[w];return H[0]*dot(p,p)+dot(H[1:4],p)+H[4]
 def allcert(V,w,ids):
  R=[]
  for j in ids:
   J=J4[j];assert not(set(V)&set(J));b=I5[tuple(sorted((*J,w)))];sgn=sg(power(j,w))*(-1 if b in D else 1);assert sgn;R.append(tuple(sgn*q for q in S[j]))
  lam=linear([*[list(row)for row in zip(*(r[:4]for r in R))],[1]*len(R)],[0,0,0,0,1])
  if lam is None or min(lam)<0 or dot(lam,[r[4]for r in R])>0:return None
  return [list(V),w,ids,[[q.numerator,q.denominator]for q in lam]]
 res=[];survivors=[];attempt=collections.Counter();t0=__import__('time').time()
 for nV,V in enumerate(M):
  W=[i for i in range(n)if i not in V];js=[I4[J]for J in C(W,4)];found=False
  for w in V:
   marks=[j for j in js if I5[tuple(sorted((*J4[j],w)))]in D]
   if not marks:attempt['original']+=1;continue
   s=np.array([np.sign(pv[w,j])*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)for j in js]);assert np.all(s)
   a=s[:,None]*np.column_stack((-2*c[js],np.ones(len(js))));b=s*bs[js];norm=np.linalg.norm(a,axis=1);a/=norm[:,None];b/=norm
   lp=linprog([0,0,0,0,-1],A_ub=np.column_stack((-a,np.ones(len(js)))),b_ub=b,bounds=[(None,None)]*4+[(None,1.)],method='highs')
   assert lp.success
   if lp.x[4]<=1e-9:
    ids=[js[j]for j in np.flatnonzero(-lp.ineqlin.marginals>1e-10)]
    cert=allcert(V,w,ids)
    if cert:res.append(cert);found=True;attempt['certified']+=1;break
    attempt['uncertified_numeric']+=1
   else:attempt['lift']+=1
  if not found:survivors.append(list(V))
  if nV%100==99:print('STEP',k,nV+1,len(res),len(survivors),dict(attempt),flush=True)
 raw=json.dumps(dict(k=k,all_hitting_sets=len(M),excluded_sets=len(res),unresolved_sets=survivors,certificates=res,attempts=dict(attempt)),sort_keys=True,separators=(',',':'))+'\n'
 g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode()
 print('SUMMARY',k,len(M),len(res),len(survivors),dict(attempt),'SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),'GZSIZE',len(g),flush=True)
 print('SURVIVORS',json.dumps(survivors,separators=(',',':')),flush=True)
 for rr in sys.stdin:
  rr=rr.strip()
  if rr=='END':break
  i=int(rr.split()[1]);print('GZCHUNK',i,g[45000*i:45000*(i+1)],flush=True)
if __name__=='__main__':run(sys.argv[1],json.loads(sys.argv[2]),int(sys.argv[3]))
