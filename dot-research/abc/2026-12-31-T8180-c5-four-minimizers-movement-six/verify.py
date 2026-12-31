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
def check(root,details,Rold,Rnew):
 P=json.load(open(Path(root)/'banks.json'))[0]['P'];n=len(P);assert n==16;J4=list(C(range(n),4));J5=list(C(range(n),5));I5={J:i for i,J in enumerate(J5)};S=[spheres(P,J)for J in J4];T=10**14
 X=[[T*T,*[T*x for x in p],dot(p,p)]for p in P]
 Ds={x['node']:set(x['D'])for x in details['details']};D0=Ds[14945];assert sorted(Ds)==[14945,15305,41216,41639]
 raw4,raw5,qbelow,above,pair=Rold;Pat=[]
 def basis(w,J):return I5[tuple(sorted((*J,w)))]
 def add(req,forbid,used,M):
  r,f,m=mask(req),mask(forbid),mask(M);assert r&m==r and not f&m and not r&f;Pat.append((r,f,frozenset(used)))
 for R in (raw4,raw5,qbelow):
  for M,w,J,_ in R['certificates']:add([w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M)
 for M,w,J,*_ in above['certificates']:add([w],set(i for j in J for i in J4[j]),[basis(w,J4[j])for j in J],M)
 for M,u,v,Pu,Pv,J,*_ in pair['certificates']:add([u,v],set(J)|set(i for j in Pu+Pv if j!=-1 for i in J4[j]),[basis(u,J4[j])for j in Pu if j!=-1]+[basis(v,J4[j])for j in Pv if j!=-1]+[I5[tuple(sorted((*J,u,v)))]],M)
 out={}
 for node,D,(Rf,Rp,Rc) in zip([15305,41216,41639],[Ds[15305],Ds[41216],Ds[41639]],Rnew):
  H=[mask(J5[j])for j in D];dif=D0^D
  p={(r,f)for r,f,used in Pat if not used&dif};minp=[]
  for r,f in sorted(p,key=lambda x:(x[0].bit_count()+x[1].bit_count(),x)):
   if not any(a&r==a and b&f==b for a,b in minp):minp.append((r,f))
  R=set();tot=0
  for M in C(range(n),5):
   m=mask(M)
   if not all(m&h for h in H):continue
   tot+=1
   if not any(m&r==r and not m&f for r,f in minp):R.add(M)
  assert len(R)==Rf['all_hitting_sets'];before=len(R)
  def qrow(M,w,j,scaled=False):
   assert 0<=j<len(J4)and not(set(J4[j])&set(M))and w in M
   h=S[j];p=P[w];v=dot(h,[dot(p,p),*p,1]);assert v;ss=sg(v)*(-1 if basis(w,J4[j])in D else 1)
   if scaled:return primitive([ss*h[4],*[ss*k*T for k in h[1:4]],ss*h[0]*T*T])
   return [ss*x for x in h]
  nf=0;nrow=0;nstrict=0;seen=set()
  for M,w,J,qs in Rf['certificates']:
   M=tuple(M);assert M in R and M not in seen and 1<=len(J)==len(set(J))==len(qs)<=5;seen.add(M)
   lam=[F(*q)for q in qs];assert all(x>=0 for x in lam)and sum(lam)==1
   A=[qrow(M,w,j)for j in J];s=[dot(lam,row)for row in zip(*A)];assert s[:4]==[0]*4 and s[4]<=0;nstrict+=int(s[4]<0);nrow+=len(J);nf+=1
  R-=seen;assert R=={tuple(x)for x in Rf['unresolved_sets']}and nf==Rf['excluded_sets']
  npair=0;ncombo=0;neg=0;zero=0;nrays=0;ncone=0;nsupp=0;nweights=0;maxweights=0
  def cone(M,w,pool):
   nonlocal nsupp,ncone,nrays
   assert -1 in pool and len(set(pool))==len(pool);L=[(1,0,0,0,0)if j==-1 else qrow(M,w,j,True)for j in pool]
   a=cone_rays(L);nsupp+=len(L);ncone+=1;nrays+=len(a);return a
  def target(M,u,v,J):
   assert len(J)==3 and len(set(J))==3 and not(set(M)&set(J));B=tuple(sorted((*J,u,v)));t=sg(det([X[j]for j in J]+[X[u],X[v]]))*(-1 if I5[B]in D else 1);assert t
   return t
  for M,u,v,Pu,Pv,J,t,nu,nv,counts in Rp['certificates']:
   M=tuple(M);assert M in R and u in M and v in M and u!=v and t==target(M,u,v,J)
   U,V=cone(M,u,Pu),cone(M,v,Pv);assert len(U)==nu and len(V)==nv
   cnt=collections.Counter()
   for a in U:
    for b in V:
     z=t*det([X[j]for j in J]+[list(a),list(b)]);assert z<=0;cnt[str(sg(z))]+=1;neg+=int(z<0);zero+=int(z==0)
   assert dict(cnt)==counts;R.remove(M);npair+=1
  assert R=={tuple(x)for x in Rp['remaining']}
  if Rc is not None:
   for M,u,v,Pu,Pv,JS,nu,nv,nneg,nzero,lpval in Rc['certificates']:
    M=tuple(M);assert M in R and u in M and v in M and u!=v and JS
    U,V=cone(M,u,Pu),cone(M,v,Pv);assert len(U)==nu and len(V)==nv
    L=[]
    for J,weight in JS:
     w=F(*weight);assert w>0;L.append((J,w,target(M,u,v,J)))
    assert len({tuple(x[0])for x in L})==len(L)
    cnt=collections.Counter()
    for a in U:
     for b in V:
      z=sum(w*t*det([X[j]for j in J]+[list(a),list(b)])for J,w,t in L);assert z<=0;cnt[sg(z)]+=1
    assert cnt[-1]==nneg and cnt[0]==nzero;neg+=cnt[-1];zero+=cnt[0];R.remove(M);ncombo+=1;nweights+=len(L);maxweights=max(maxweights,len(L))
   assert R=={tuple(x)for x in Rc['remaining']}
  assert not R
  out[node]={'hitting_sets':tot,'reused_exclusions':tot-before,'initial_unresolved':before,'new_farkas':nf,'farkas_rows':nrow,'farkas_strict_negative':nstrict,'single_joint_exclusions':npair,'multi_joint_exclusions':ncombo,'joint_combo_weights':nweights,'max_joint_combo_weights':maxweights,'joint_cones':ncone,'joint_rays':nrays,'joint_cone_support_rows':nsupp,'joint_ray_pairs_negative':neg,'joint_ray_pairs_zero':zero,'unresolved':0}
 return out
if __name__=='__main__':
 details=json.loads(sys.argv[2])if sys.argv[2].startswith('{')else json.load(open(sys.argv[2]))
 if len(sys.argv)>3:R=[Path(f).read_bytes()for f in sys.argv[3:]]
 else:
  L=[[]]
  for rr in sys.stdin:
   rr=rr.strip()
   if rr=='END':break
   if rr=='NEXT':L.append([]);continue
   L[-1].append(rr)
  R=[(gzip.decompress if i in [0,1,2,3,5,7,10]else lambda x:x)(base64.b64decode(''.join(l)))for i,l in enumerate(L)]
 expect=[(284024,'50fe2bb8baa9504cca75435d566681d7c812a3d0183150aa446e2b0d302876ab'),(1136091,'6ff972a4ae0b5ef26cdd3f794dcd8e4a656526fea88ed9567768b596a077f583'),(84098,'abf901b3862d044b82f89edc86ec14ff593058fb68ba73130fd790d10c536d32'),(178443,'92f5ded1579541436decf6b0e8caad4d4033ba00e1eb41d86c0fd83cb8f169ea'),(1512,'c5eea3ffccffcbaac7ab347b52a70c3b374b1d12ae9cfcbf26b41d453243a53b'),(169301,'cf4e481d80760dc677551f3a161511c7523f5495ccdff64b56c3fcb6515daf1c'),(2334,'741d800fcd2315f53c620e089f405da2d6146242755848413187e1a53c27e2a7'),(489108,'20f2a244bd5ddc481355f5b89de6024f7420d8dc24d20e159495802d107398b1'),(4564,'f77cc777a310ad23ac3f19b46401c8767c5b14ab342e51dd8845cd34671a3cda'),(3300,'20b024bdc6b6ebe72fb5a1d22cde0f7cc5d21031835de5c68d6ed3677ff5a197'),(392951,'3a67f58ec3dd8f6ebbee4792d0435b2e07ef2a8dbc818bc103c6d0ab1cf55477'),(5667,'1d6d24945724622809c2fe24fbab18785fc96adca404741612f4377b6c8f3f2d'),(5391,'38d468eb81a8512afbcc7f1ff30b3c26c0f8a66f8181cea5789b00f0740626c2')]
 assert len(R)==len(expect)
 for i,(a,b) in enumerate(zip(R,expect)):
  print('RAW',i,len(a),hashlib.sha256(a).hexdigest(),flush=True);assert (len(a),hashlib.sha256(a).hexdigest())==b
 R=list(map(json.loads,R));ans=check(sys.argv[1],details,R[:5],[(*R[5:7],None),R[7:10],R[10:13]]);raw=json.dumps(ans,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RESULT',raw,end='',flush=True)
