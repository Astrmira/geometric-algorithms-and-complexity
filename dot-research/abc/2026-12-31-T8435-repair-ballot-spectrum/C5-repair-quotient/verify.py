"""Independent exact replay of Gale-dual repair support extrema in real rational norm-lift stocks."""
import sys,itertools,math,json,gzip,base64,hashlib,collections
from pathlib import Path
from fractions import Fraction as F
C=itertools.combinations
def mask(X):return sum(1<<i for i in X)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def rowints(A):
 d=math.lcm(*(F(x).denominator for x in A))
 return tuple(int(d*x)for x in A)
# Fraction-free elimination, independent of any floating discovery.
def det(A):
 X=[list(r)for r in A];n=len(X);sg=1;last=1
 for j in range(n-1):
  ii=next((i for i in range(j,n)if X[i][j]),-1)
  if ii<0:return 0
  if ii!=j:X[j],X[ii]=X[ii],X[j];sg=-sg
  a=X[j][j]
  for i in range(j+1,n):
   b=X[i][j]
   for k in range(j+1,n):
    z=a*X[i][k]-b*X[j][k];q,r=divmod(z,last);assert not r;X[i][k]=q
   X[i][j]=0
  last=a
 return sg*X[n-1][n-1]
def minors(Y,k):
 D={}
 for J in C(range(len(Y)),k):
  s=det([Y[i]for i in J]);assert s;D[J]=s
 return D
def sg(D,J):
 return (D[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
def facets(Y,k,D):
 return {mask(J)for J in C(range(len(Y)),k-1)if len({sg(D,J+(x,))for x in range(len(Y))if x not in J})==1}
def positive_supports(Z,q):
 R=[rowints(z)for z in Z];D=minors(R,q);S=set()
 for J in C(range(len(Z)),q+1):
  z=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(len(J))]
  if min(z)>0 or max(z)<0:S.add(mask(J))
 return S,len(D)
def sphere(p):
 s=1+dot(p,p);return [2*x/s for x in p]+[(s-2)/s]
def bounds(t,k):
 if t==1:assert k==1;return 2,2
 h=t//2
 lo=k*(t-1)+2
 hi=2*math.comb(h+k,k)if t%2 else math.comb(h+k,k)+math.comb(h+k-1,k)
 return lo,hi

# Independent polynomial transfer recurrence, not a word enumeration.
def spectrum_dp(N,k):
 H=collections.Counter()
 for start in range(k,N-k+1):
  S={(start,0):1}
  for _ in range(N):
   T=collections.Counter()
   for (j,e),w in S.items():
    for j1 in (j-1,j+1):
     if k<=j1<=N-k:T[j1,e+(j+j1-N)**2]+=w
   S=T
  for (j,e),w in S.items():
   if j==N-start:
    c,rr=divmod(N**3-N-3*e,24);assert not rr;H[c]+=w
 return H
def check_spectrum():
 R=[];freq13=None
 for N in range(3,21):
  for k in range(1,(N-1)//2+1):
   H=spectrum_dp(N,k);a=math.comb(k+1,2)*(N-2*k)+2*math.comb(k+1,3)
   b=(N**3-N)//24 if N%2 else (N**3-4*N)//24
   assert min(H)==a and max(H)==b
   if k==1:assert sum(H.values())==2**N-2*N
   if k==2:assert sum(H.values())==2**N-2*N*(N-2)
   R.append(dict(N=N,k=k,counts=sum(H.values()),distinct=len(H),min=min(H),max=max(H)))
   if N==13 and k==2:freq13=H
 assert freq13 and len(freq13)==47 and sum(freq13.values())==7906
 print('DP_SPECTRUM',len(R),dict(sorted(freq13.items())),flush=True)
 return freq13,R

def binom(n,k):return math.comb(n,k)if 0<=k<=n else 0
def ordinary_charts(Y,S,r,Q):
 m=len(Y)-2;ee=mask((m,m+1));N=len(Q);out=[]
 if r==1:semic=[sum(x[0]*y[1]-x[1]*y[0]>0 for y in Q)for x in Q]
 else:p=sum(q[0]>0 for q in Q)
 for pi in (0,r):
  pole=Y[pi];ids=[i for i in range(len(Y))if i!=pi]
  w=[x-int(i==3)for i,x in enumerate(pole)];den=dot(w,w);Y1={i:[a-2*dot(Y[i],w)*b/den for a,b in zip(Y[i],w)]for i in ids}
  P={i:[x/(1-y[-1])for x in y[:-1]]for i,y in Y1.items()}
  A={i:rowints([1,*x])for i,x in P.items()};D={}
  for J in C(ids,4):
   z=det([A[i]for i in J]);assert z;D[J]=z
  L={i:dot(x,x)for i,x in P.items()};Sdir=set();circuits=0
  for J in C(ids,5):
   co=[(-1)**i*D[J[:i]+J[i+1:]]*A[j][0]for i,j in enumerate(J)];gap=sum(z*L[j]for z,j in zip(co,J));assert gap;circuits+=1
   h=mask(j for z,j in zip(co,J)if z*gap>0)
   if h==ee:Sdir.add(mask(J)^h)
  assert Sdir=={s^(1<<pi)for s in S if s>>pi&1}
  W=[i for i in range(r,m)if i!=pi];U=mask(W);surv=set()
  for sp in Sdir:
   t=U&~sp;q=t
   while True:
    surv.add(q)
    if not q:break
    q=(q-1)&t
  hist=collections.Counter(t.bit_count()for t in surv);M=len(W)
  for l in range(M+1):
   k=M-l
   if pi<r:
    if not k:expected=0
    elif r==1:expected=math.comb(N,k)-sum(binom(i,k-1)for i in semic)
    else:expected=math.comb(N,l)-binom(N-p,l-p)-binom(p,l-(N-p))
   else:
    if r==1:
     a=pi-r;q=Q[a];S0=binom(semic[a],k)
     S1=sum(binom(semic[i]-1,k-1)for i,x in enumerate(Q)if i!=a and x[0]*q[1]-x[1]*q[0]>0)
     expected=math.comb(M,k)-S0-S1
    else:
     # Fixed residual pole of one sign: at least one opposite remains.
     a=pi-r;n_same=sum(q[0]*Q[a][0]>0 for q in Q);expected=math.comb(M,k)-binom(n_same-1,k)
   assert hist[l]==expected,(pi,r,l,hist[l],expected)
  minrep=min(l for l in range(M+1)if hist[l]<math.comb(M,l))
  out.append(dict(pole=pi,kind='core'if pi<r else'residual',actual_affine_det=len(D),directed_circuits=circuits,ordinary_supports=len(Sdir),residual_deletions=1<<M,min_residual_repair=minrep,survival_hist=dict(sorted(hist.items()))))
 return out
def check(X):
 r=X['r'];m=14;Z=X['Z'];assert len(Z)==m
 S,nD=positive_supports(Z,3)
 assert S==set(X['support_masks']) and len(S)==X['target']
 RR=(1<<r)-1;Q=[z[:3-r]for z in Z[r:]];assert len(Q)==m-r
 SQ,nQ=positive_supports(Q,3-r);assert {RR|(s<<r)for s in SQ}==S
 if r==1:
  # Use actual oriented cross products, no signed-word/arithmetic recurrence.
  semic=[sum(x[0]*y[1]-x[1]*y[0]>0 for y in Q)for x in Q]
  k=min(min(semic),len(Q)-1-max(semic));assert k==X['depth']
  c=math.comb(len(Q),3)-sum(math.comb(a,2)for a in semic);assert c==len(SQ)
 else:
  p=sum(q[0]>0 for q in Q);assert p==X['parameter'];k=min(p,len(Q)-p);assert k==X['depth'] and len(SQ)==p*(len(Q)-p)
 # Independent actual sphere and point chart construction.
 Y=[sphere([F(a*x)for x in z])for z,a in zip(Z,X['radial'])]+[[F(0)]*3+[F(1)],[F(0)]*3+[F(-1)]]
 SD=minors([rowints([1,*x])for x in Y],5);pole=sphere(list(map(F,X['pole_par'])));assert pole not in Y
 PD=minors([rowints([1,*x])for x in Y+[pole]],5)
 assert all(dot(y,y)==1 for y in Y+[pole]);w=[x-int(i==3)for i,x in enumerate(pole)];den=dot(w,w)
 Y1=[[a-2*dot(y,w)*b/den for a,b in zip(y,w)]for y in Y];P=[[x/(1-y[-1])for x in y[:-1]]for y in Y1]
 AD=minors([rowints([1,*p])for p in P],4)
 rows=[rowints([1,*p,dot(p,p)])for p in P];LD=minors(rows,5)
 ee=mask((m,m+1));SS=set()
 for J0 in C(range(m),4):
  J=(*J0,m,m+1);co=[(-1)**i*LD[J[:i]+J[i+1:]]for i in range(6)];side=mask(x for x,z in zip(J,co)if z>0)
  if side in (ee,mask(J0)):SS.add(mask(J0))
 assert SS==S
 # Independently replay all residual-only deletion masks in actual full
 # norm-lift circuit catalogue, with original repair core kept fixed.
 U=(1<<(m-r))-1;old={x>>r for x in SS};surv=set()
 for s in old:
  q=U^s;t=q
  while True:
   surv.add(t)
   if not t:break
   t=(t-1)&q
 minrep=min(z.bit_count()for z in range(U+1)if z not in surv)
 assert minrep==k
 hist=collections.Counter(z.bit_count()for z in surv);N=m-r
 for l in range(N+1):
  if l==N:expected=0
  elif r==1:expected=math.comb(N,N-l)-sum(math.comb(a,N-l-1)if a>=N-l-1 else 0 for a in semic)
  else:
   def cb(n,j):return math.comb(n,j)if 0<=j<=n else 0
   expected=math.comb(N,l)-cb(N-p,l-p)-cb(p,l-(N-p))
  assert hist[l]==expected,(r,l,hist[l],expected)
 return dict(r=r,target=len(SS),parameter=X['parameter'],depth=k,original_det=nD,residual_det=nQ,sphere_det=len(SD),augmented_sphere_det=len(PD),physical_affine_det=len(AD),actual_lift_det=len(LD),actual_pair_Radon_checks=math.comb(m,4),residual_only_deletions=U+1,surviving_deletions=len(surv),survival_by_deleted_count=dict(sorted(hist.items())),ordinary=ordinary_charts(Y,S,r,Q))
def main():
 if sys.argv[1]=='--raw':data=gzip.decompress(base64.b64decode(sys.argv[2]))
 else:
  P=Path(sys.argv[1]);M=json.loads(P.read_text());data=gzip.decompress(base64.b64decode((P.parent/M['raw_file']).read_text().strip(),validate=True));assert len(data)==M['raw_bytes']and hashlib.sha256(data).hexdigest()==M['raw_sha256']
 H,tests=check_spectrum()
 R=[]
 for X in json.loads(data):
  r=check(X);R.append(r)
 assert sorted(r['target']for r in R if r['r']==1)==sorted(H)
 assert sorted(r['target']for r in R if r['r']==2)==[20,27,32,35,36]
 out=dict(banks=R,dp_checks=tests,spectrum_N13_k2=dict(sorted(H.items())))
 raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 if sys.argv[1]!='--raw':assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
 else:
  totals={k:sum(r[k]for r in R)for k in ['original_det','residual_det','sphere_det','augmented_sphere_det','physical_affine_det','actual_lift_det','actual_pair_Radon_checks','residual_only_deletions']}
  O=[y for r in R for y in r['ordinary']];totals.update({'ordinary_'+k:sum(y[k]for y in O)for k in ['actual_affine_det','directed_circuits','ordinary_supports','residual_deletions']})
  print('TOTALS',totals,flush=True)
  g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
  for rr in sys.stdin:
   if rr.strip()=='END':break
   j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
if __name__=='__main__':main()
