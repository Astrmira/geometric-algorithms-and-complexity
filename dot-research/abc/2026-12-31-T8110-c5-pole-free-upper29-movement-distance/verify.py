import sys,json,math,itertools,collections,gzip,base64,hashlib
from pathlib import Path
from fractions import Fraction as F
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
 n=len(A);A=[list(map(int,r))for r in A];prev=1;sg=1
 for i in range(n-1):
  h=next((h for h in range(i,n)if A[h][i]),None)
  if h is None:return 0
  if h!=i:A[i],A[h]=A[h],A[i];sg=-sg
  z=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    q=A[j][k]*z-A[j][i]*A[i][k];assert q%prev==0;A[j][k]=q//prev
   A[j][i]=0
  prev=z
 return sg*A[-1][-1]
def sg(x):return (x>0)-(x<0)
def spheres(P,J):
 # Independent cofactor construction, rather than discovery Cramer's center.
 R=[[dot(P[j],P[j]),*P[j],1]for j in J];v=[(-1)**a*det([r[:a]+r[a+1:]for r in R])for a in range(5)];assert v[0]
 g=math.gcd(*map(abs,v))*sg(v[0]);v=[x//g for x in v];assert v[0]>0 and all(dot(v,r)==0 for r in R)
 return v
def verify(root,D,raw4,raw5=None):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);assert n==16
 J4=list(C(range(n),4));J5=list(C(range(n),5));I5={J:i for i,J in enumerate(J5)};S=[spheres(P,J)for J in J4];D=set(D);assert len(D)==29
 H=[set(J5[i])for i in D];assert all(0<=i<len(J5)for i in D)
 def hitting(k):return {J for J in C(range(n),k)if all(set(J)&T for T in H)}
 assert all(not hitting(k)for k in range(4))
 out={'hitting_sets_0_to_3':0,'checked_subsets_0_to_3':sum(math.comb(16,k)for k in range(4))}
 def check(raw,k):
  V=hitting(k);seen=set();hits=set();nc=0;nt=0;nstrict=0
  for M,w,J,qs in raw['certificates']:
   M=tuple(M);assert M in V and w in M and (M,w)not in seen;seen.add((M,w));hits.add(M)
   assert 1<=len(J)<=5 and len(J)==len(set(J))==len(qs);q=[F(*v)for v in qs];assert all(x>=0 for x in q)and sum(q)==1
   R=[]
   for j in J:
    assert 0<=j<len(J4)and not(set(M)&set(J4[j]));z=S[j];p=P[w];v=dot(z,[dot(p,p),*p,1]);assert v
    basis=tuple(sorted((*J4[j],w)));target=sg(v)*(-1 if I5[basis]in D else 1)
    R.append([target*y for y in z]);nt+=1
   v=[dot(q,col)for col in zip(*R)];assert v[:4]==[0]*4 and v[4]<=0;nstrict+=int(v[4]<0);nc+=1
  unresolved=V-hits
  if k==4:
   assert len(V)==54 and len(hits)==54 and not unresolved and nc==136 and raw['moved_sets']==54 and not raw['unrejected_sets']
  else:
   assert len(V)==594 and len(hits)==raw['excluded_sets'] and len(V)==raw['all_hitting_sets'];assert unresolved=={tuple(x)for x in raw['unresolved_sets']}
  return {'hitting_sets':len(V),'excluded_sets':len(hits),'unresolved_sets':len(unresolved),'farkas_certificates':nc,'literal_power_signs':nt,'strict_negative_constant':nstrict,'remaining':[list(x)for x in sorted(unresolved)]}
 out['k4']=check(raw4,4)
 if raw5 is not None:out['k5']=check(raw5,5)
 return out

def solve(M,b):
 # independent rational row-elimination for square nonsingular systems
 n=len(M);H=[list(map(F,r))+[F(v)]for r,v in zip(M,b)];assert all(len(r)==n+1 for r in H)
 for i in range(n):
  k=next((j for j in range(i,n)if H[j][i]),None)
  if k is None:return None
  H[i],H[k]=H[k],H[i];v=H[i][i];H[i]=[x/v for x in H[i]]
  for j in range(n):
   if j!=i and H[j][i]:
    v=H[j][i];H[j]=[a-v*b for a,b in zip(H[j],H[i])]
 return tuple(r[-1]for r in H)
def primitive(v):
 d=math.lcm(*(F(x).denominator for x in v));z=[int(x*d)for x in v];g=math.gcd(*map(abs,z));return tuple(x//g for x in z)if g else None
def cone_rays(R):
 assert any(det([list(R[j])for j in J])!=0 for J in C(range(len(R)),5))
 out=set()
 for K in C(range(len(R)),4):
  A=[R[j]for j in K];v=None
  for k in range(5):
   B=[list(r[:k]+r[k+1:])for r in A];q=solve(B,[-r[k]for r in A])
   if q is not None:v=primitive(q[:k]+(F(1),)+q[k:]);break
  if v is None:continue
  assert all(dot(r,v)==0 for r in A)
  for u in (v,tuple(-x for x in v)):
   if all(dot(r,u)>=0 for r in R):out.add(u)
 assert out
 return sorted(out)
def supplementary(root,D,raw4,raw5,qbelow,above,pair):
 rootout=verify(root,D,raw4,raw5)
 U={tuple(x)for x in rootout['k5']['remaining']}
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];J4=list(C(range(len(P)),4));J5=list(C(range(len(P)),5));I5={J:i for i,J in enumerate(J5)};S=[spheres(P,J)for J in J4];D=set(D);T=10**14
 X=[[T*T,*[T*x for x in p],dot(p,p)]for p in P]
 def qrow(M,w,j):
  assert 0<=j<len(J4)and not(set(J4[j])&set(M))and w in M
  h=S[j];p=P[w];a=dot(h,[dot(p,p),*p,1]);assert a
  sign=sg(a)*(-1 if I5[tuple(sorted((*J4[j],w)))]in D else 1)
  return primitive([sign*h[0]*T*T,*[sign*k*T for k in h[1:4]],sign*h[4]])
 def fr(q):assert len(q)==2 and q[1]>0;return F(*q)
 # Below-paraboloid certificate: concave composite sphere score impossible >0.
 H1=set();nc=0;nzero=0;nrows=0
 for V,w,J,qs in qbelow['certificates']:
  V=tuple(V);assert V in U and (V,w)not in H1;H1.add((V,w));assert 1<=len(J)==len(qs)<=4 and len(set(J))==len(J)
  lam=list(map(fr,qs));assert all(x>=0 for x in lam)and any(x>0 for x in lam)
  R=[qrow(V,w,j)for j in J];z=[dot(lam,row)for row in zip(*R)];assert z[0]<0 and 4*z[0]*z[4]-dot(z[1:4],z[1:4])>=0
  nzero+=int(4*z[0]*z[4]-dot(z[1:4],z[1:4])==0);nc+=1;nrows+=len(J)
 assert nc==28 and len({V for V,w in H1})==27 and not qbelow['failed']
 # Above-paraboloid certificate: all bounded outer polytope vertices satisfy t>=||x||².
 H2=set();nfac=0;nweight=0;vt=0;nv=0;zeros=0
 for V,w,pool,duals,cv,cz in above['certificates']:
  V=tuple(V);assert V in U and (V,w)not in H2;H2.add((V,w));assert len(set(pool))==len(pool)and len(duals)==8
  L={j:qrow(V,w,j)for j in pool};nfac+=len(pool)
  for (ax,sg0),(J,qs) in zip(((i,s)for i in range(4)for s in [-1,1]),duals):
   assert set(J)<=set(pool) and len(set(J))==len(J)==len(qs) and 1<=len(J)<=4
   lam=list(map(fr,qs));assert all(x>=0 for x in lam);z=[sum(q*L[j][i]for q,j in zip(lam,J))for i in range(4)];v=[0]*4;v[ax]=sg0;assert z==v;nweight+=len(J)
  qv=0;qz=0
  for K in C(pool,4):
   vt+=1;x=solve([L[j][:4]for j in K],[-L[j][4]for j in K])
   if x is None or any(dot(L[j][:4],x)+L[j][4]<0 for j in pool):continue
   qv+=1;g=x[0]-dot(x[1:],x[1:]);assert g>=0;qz+=int(g==0)
  assert qv==cv and qz==cz and qv>0;nv+=qv;zeros+=qz
 assert len(H2)==17 and len({V for V,w in H2})==15
 excluded={V for V,w in H1|H2};assert len(excluded)==38;R0=U-excluded;assert len(R0)==11
 # Joint lift cone certificates: determinant of two free rows is bilinear.
 seen=set();npairs=0;nrays=0;ncone=0;nsupport=0
 for V,u,v,Pu,Pv,J,target,ru0,rv0,counts in pair['certificates']:
  V=tuple(V);assert V in R0 and V not in seen and u!=v and u in V and v in V;seen.add(V)
  assert len(J)==3 and len(set(J))==3 and not(set(V)&set(J));B=tuple(sorted((*J,u,v)))
  t=sg(det([X[j]for j in J]+[X[u],X[v]]))*(-1 if I5[B]in D else 1);assert t in [-1,1]and t==target
  def cone(w,pool):
   nonlocal nsupport,ncone,nrays
   assert -1 in pool and len(set(pool))==len(pool)
   L=[]
   for j in pool:
    if j==-1:L.append((1,0,0,0,0))
    else:
     q=qrow(V,w,j);L.append((q[4],q[1],q[2],q[3],q[0]))
   a=cone_rays(L);nsupport+=len(L);nrays+=len(a);ncone+=1;return a
  Ru,Rv=cone(u,Pu),cone(v,Pv);assert len(Ru)==ru0 and len(Rv)==rv0
  cnt=collections.Counter()
  for a in Ru:
   for b in Rv:
    z=t*det([X[j]for j in J]+[list(a),list(b)]);assert z<0;cnt[str(sg(z))]+=1;npairs+=1
  assert dict(cnt)==counts
 assert seen==R0 and not pair['remaining']
 rootout['k5_supplementary']={'quadratic_certificates':nc,'quadratic_sets':len({V for V,w in H1}),'quadratic_zero_maximum':nzero,'quadratic_support_rows':nrows,'above_certificates':len(H2),'above_sets':len({V for V,w in H2}),'above_facets':nfac,'above_weights':nweight,'above_vertex_candidates':vt,'above_feasible_vertices':nv,'above_zero_vertices':zeros,'union_individual_sets':len(excluded),'joint_sets':len(seen),'joint_cones':ncone,'joint_cone_support_rows':nsupport,'joint_rays':nrays,'joint_ray_pairs_all_strict_negative':npairs,'remaining':[],'all_594_excluded':True}
 return rootout
if __name__=='__main__':
 D=json.loads(sys.argv[2])if sys.argv[2].startswith('[')else json.load(open(sys.argv[2]))['physical_only_changed_minor_ids']
 if len(sys.argv)>3:R=[Path(f).read_bytes()for f in sys.argv[3:]]
 else:
  L=[[]]
  for rr in sys.stdin:
   rr=rr.strip()
   if rr=='END':break
   if rr=='NEXT':L.append([]);continue
   L[-1].append(rr)
  R=[gzip.decompress(base64.b64decode(''.join(L[i])))for i in range(4)]+[base64.b64decode(''.join(L[4]))]
 assert len(R)==5
 expect=[(284024,'50fe2bb8baa9504cca75435d566681d7c812a3d0183150aa446e2b0d302876ab'),(1136091,'6ff972a4ae0b5ef26cdd3f794dcd8e4a656526fea88ed9567768b596a077f583'),(84098,'abf901b3862d044b82f89edc86ec14ff593058fb68ba73130fd790d10c536d32'),(178443,'92f5ded1579541436decf6b0e8caad4d4033ba00e1eb41d86c0fd83cb8f169ea'),(1512,'c5eea3ffccffcbaac7ab347b52a70c3b374b1d12ae9cfcbf26b41d453243a53b')]
 for i,(r,e)in enumerate(zip(R,expect)):
  print('RAW',i,len(r),hashlib.sha256(r).hexdigest(),flush=True);assert (len(r),hashlib.sha256(r).hexdigest())==e
 out=supplementary(sys.argv[1],D,*map(json.loads,R));print('PASS',json.dumps(out,sort_keys=True,separators=(',',':')),flush=True)
