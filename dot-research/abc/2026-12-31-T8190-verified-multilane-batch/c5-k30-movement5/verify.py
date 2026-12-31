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

def mask(J):return sum(1<<i for i in set(J))

def mask(J):return sum(1<<j for j in set(J))
def verify(root,detail,oldmin,prior,scan,new):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);assert n==16
 J4=list(C(range(n),4));J5=list(C(range(n),5));I5={J:i for i,J in enumerate(J5)};S=[spheres(P,J)for J in J4];T=10**14;X=[[T*T,*[T*x for x in p],dot(p,p)]for p in P]
 raw4,raw5,qbelow,above,pair,extra,*other=prior;Ds={x['node']:set(x['D'])for x in oldmin['details']};D0=Ds[14945];Pat=set()
 def basis(w,J):return I5[tuple(sorted((*J,w)))]
 def add(D,req,forbid,used,M):
  r,f,m=mask(req),mask(forbid),mask(M);assert m&r==r and not m&f and not r&f;u=mask(used);d=mask(set(D)&set(used));Pat.add((r,f,u,d))
 def basic(D,R):
  for M,w,J,_ in R['certificates']:add(D,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M)
 def joint(D,R,multi=False):
  for x in R['certificates']:
   M,u,v,Pu,Pv=x[:5];J0=[a for a,b in x[5]]if multi else [x[5]];F=set(j for J in J0 for j in J)|set(i for j in Pu+Pv if j!=-1 for i in J4[j]);used=[basis(u,J4[j])for j in Pu if j!=-1]+[basis(v,J4[j])for j in Pv if j!=-1]+[I5[tuple(sorted((*J,u,v)))]for J in J0]
   add(D,[u,v],F,used,M)
 for R0 in (raw4,raw5,qbelow):basic(D0,R0)
 for M,w,J,*_ in above['certificates']:add(D0,[w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M)
 joint(D0,pair);basic(Ds[41216],extra)
 for node,arr in zip([15305,41216,41639],[other[:2],other[2:5],other[5:8]]):
  basic(Ds[node],arr[0]);joint(Ds[node],arr[1])
  if len(arr)==3:joint(Ds[node],arr[2],True)
 assert len(Pat)==scan['patterns']==995
 # Independent literal movement subset enumeration (not bitset-union scanner).
 allm=[[(mask(J),J)for J in C(range(n),k)]for k in range(6)]
 table=scan['tables'];assert [x[0]for x in table]==detail['oldcover_endpoints']
 residual=set();tot=collections.Counter();Dlow={}
 for id,(D,valid,counts,mn) in enumerate(table):
  d=mask(D);V=[(r,f)for r,f,u,v in Pat if d&u==v];assert len(V)==valid;H=[mask(J5[j])for j in D]
  for k in range(6):
   a=b=0
   for m,J in allm[k]:
    if not all(m&h for h in H):continue
    a+=1
    if any(m&r==r and not m&f for r,f in V):b+=1
    else:residual.add((id,k,tuple(J)))
   assert [a,b,a-b]==counts[k],(id,k,[a,b,a-b],counts[k]);tot['hitting_checks']+=a;tot['covered_checks']+=b
  if mn<5:Dlow[id]=D
 assert residual=={(i,k,tuple(M))for i,k,M in scan['unresolved_movement_sets_lt6']}
 low={x for x in residual if x[1]<5};assert len(low)==79 and set(Dlow)=={60,61,126}
 certs=0;rows=0;ng=0;ncone=0;nrays=0;raypairs=0;zero=0
 for id,Rf,Rp in new:
  D=set(Dlow[id]);groups={M for i,k,M in low if i==id};assert len(groups)==Rf['all_hitting_sets'];seen=set()
  def qrow(M,w,j,scaled=False):
   assert j>=0 and j<len(J4)and not set(J4[j])&set(M)and w in M
   h=S[j];p=P[w];v=dot(h,[dot(p,p),*p,1]);assert v
   s=sg(v)*(-1 if basis(w,J4[j])in D else 1)
   if scaled:return primitive([s*h[4],*[s*k*T for k in h[1:4]],s*h[0]*T*T])
   return [s*x for x in h]
  for M,w,J,qs in Rf['certificates']:
   M=tuple(M);assert M in groups and M not in seen;seen.add(M);assert 1<=len(J)==len(set(J))==len(qs)<=5
   lam=[F(*q)for q in qs];assert min(lam)>=0 and sum(lam)==1
   A=[qrow(M,w,j)for j in J];v=[dot(lam,col)for col in zip(*A)];assert v[:4]==[0]*4 and v[4]<=0;rows+=len(J);certs+=1
  groups-=seen;assert groups=={tuple(x)for x in Rf['unresolved_sets']}
  if Rp:
   for M,u,v,Pu,Pv,J,t,nu,nv,cnt in Rp['certificates']:
    M=tuple(M);assert M in groups and u in M and v in M and u!=v;assert len(J)==3 and not set(J)&set(M)
    z=sg(det([X[j]for j in J]+[X[u],X[v]]))*(-1 if I5[tuple(sorted((*J,u,v)))]in D else 1);assert z==t and z
    def cone(w,pool):
     assert -1 in pool and len(set(pool))==len(pool)
     return cone_rays([(1,0,0,0,0)if j==-1 else qrow(M,w,j,True)for j in pool])
    U,V=cone(u,Pu),cone(v,Pv);assert len(U)==nu and len(V)==nv;ncone+=2;nrays+=len(U)+len(V);co=collections.Counter()
    for a in U:
     for b in V:
      z=t*det([X[j]for j in J]+[list(a),list(b)]);assert z<=0;co[str(sg(z))]+=1;raypairs+=1;zero+=int(z==0)
    assert dict(co)==cnt;groups.remove(M);ng+=1
   assert not Rp['remaining']
  assert not groups
 assert certs==69 and ng==10
 return dict(total_oldcover_tables=len(table),all_fixed_original_moved_lower_ge5=True,already_moved_lower_ge6=sum(all(c[k][2]==0 for k in range(6))for D,v,c,mn in table),initial_low_unresolved=len(low),new_farkas=certs,new_farkas_rows=rows,new_joint=ng,new_joint_cones=ncone,new_joint_rays=nrays,new_joint_ray_pairs=raypairs,new_joint_zero_pairs=zero,independent_counts=dict(tot))
if __name__=='__main__':
 # Raw order: K30 detail, K29 details, old 5 groups, extra14, other8, reuse-scan, low3 Farkas + two joint.
 if len(sys.argv)>2:R=[Path(f).read_bytes()for f in sys.argv[2:]]
 else:
  L=[[]]
  for rr in sys.stdin:
   rr=rr.strip()
   if rr=='END':break
   if rr=='NEXT':L.append([]);continue
   L[-1].append(rr)
  R=[]
  for l in L:
   b=base64.b64decode(''.join(l));R.append(gzip.decompress(b)if b[:2]==b'\x1f\x8b'else b)
 assert len(R)==22,len(R)
 # All dependency certificates are the same exact files as previously independently verified.
 assert hashlib.sha256(R[0]).hexdigest()=='105ea92e5964881e96671e99b1ee87a66f29799c9288d3aa0b6b903bf90b0cfe'
 assert hashlib.sha256(R[16]).hexdigest()=='0adb9f700efd7d7b1dc1b6b37caf2d41d833fcac282e9d5b357af2704e6cb25c'
 e=[(70916,'da75ca35e2addb8acd17bcecfd8aa64dfc3ce1c459675a1f0314e2f65a130b59'),(659,'3dfe035b1d0a9f0bed564d4d42361dbbf0ec25c2207810e550fdf85a2735575b'),(70717,'4558ff9d4305a473e6709327cc7a4bf269970fd30c83122c56e6438a845a55d5'),(663,'f9e43de851cfb29df90188124e731bb7c140e2ccd4c40941384fde9f6f40566e'),(2230,'b4ddae4d7fd54b26eedf974747acacf37b075669066586d5be446f0f419c8355')]
 for r,v in zip(R[17:],e):assert (len(r),hashlib.sha256(r).hexdigest())==v
 R=list(map(json.loads,R));ans=verify(sys.argv[1],R[0],R[1],R[2:16],R[16],[(60,R[17],R[18]),(61,R[19],R[20]),(126,R[21],None)])
 s=json.dumps(ans,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),flush=True);print('RAW',s,end='',flush=True)
