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
def verify_budget(P,rows,D,certificate=None):
 n=len(P);U=(1<<n)-1;facet=facets(rows,5,D)
 E={mask(e)for x in facet for e in C([i for i in range(n)if x>>i&1],2)}
 T={mask(t)for x in facet for t in C([i for i in range(n)if x>>i&1],3)}
 bad=set();Rep={};Cnt=collections.Counter();Jparts=[];CB3=set()
 for J in C(range(n),6):
  co=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(6)];X=mask(J);a=mask(k for k,z in zip(J,co)if z>0);b=X^a
  assert 2<=a.bit_count()<=4
  if a.bit_count()==3:CB3.add(tuple(sorted((a,b))))
  for h,l in ((a,b),(b,a)):
   if h.bit_count()==2:Rep[h]=Rep.get(h,l)&l;Cnt[h]+=1
   if h.bit_count()<=3:
    for q in C([i for i in range(n)if i not in J],3-h.bit_count()):bad.add(h|mask(q))
  Jparts.append((J,a,b))
 assert set(Rep)=={mask(x)for x in C(range(n),2)}-E
 true={mask(x)for x in C(range(n),3)}-bad
 assert T<=true
 all_allowed=0;two_allowed=0;three_allowed=0;AH=collections.Counter();forcedmax=set()
 t0=n-6
 for e,R in Rep.items():
  r=R.bit_count();assert r<=3;k=4-r
  lo,hi=bounds(t0,k);assert lo<=Cnt[e]<=hi
  if r==3:
   assert Cnt[e]==n-5
   S=e|R
   for x in range(n):
    if not(S>>x&1):assert (S|(1<<x))not in forcedmax;forcedmax.add(S|(1<<x))
 for J,a,b in Jparts:
  X=mask(J);allow=set()
  for q in C(J,2):
   e=mask(q)
   if e in Rep and Rep[e]&X==Rep[e]and X^e not in facet:allow.add(tuple(sorted((e,X^e))));two_allowed+=1
  for q in C(J,3):
   h=mask(q);l=X^h
   if h<l and h in bad and l in bad:allow.add((h,l));three_allowed+=1
  assert tuple(sorted((a,b)))in allow and allow
  AH[len(allow)]+=1;all_allowed+=len(allow)
 Fcnt=0;C2=0
 for e,R in Rep.items():
  z=sum(not(e&f)and (R&f)==R for f in facet);Fcnt+=z;C2+=math.comb(n-2-R.bit_count(),4-R.bit_count())-z
 C3=sum(not(a&b)for a,b in C(sorted(bad),2));assert C2==two_allowed and C3==three_allowed and all_allowed==C2+C3
 assert sum(Cnt.values())+len(CB3)==math.comb(n,6)
 B={h for h in bad if all(mask(e)in E for e in C([i for i in range(n)if h>>i&1],2))}
 covered={x for a,b in CB3 for x in (a,b)};assert B<=covered
 Mval=None
 if certificate is not None:
  M=certificate['matching'];K=set(certificate['barrier']);assert K<=B;used=set()
  for a,b in M:
   assert a in B and b in B and not(a&b)and a not in used and b not in used;used.update([a,b])
  nu=len(M);Q=B-K;odd=0
  while Q:
   a=Q.pop();cc={a};stack=[a]
   while stack:
    a=stack.pop();B0={b for b in Q if not(a&b)};Q-=B0;stack.extend(B0);cc|=B0
   odd+=len(cc)%2
  assert odd==certificate['odd'] and len(B)==certificate['vertices'] and certificate['c33']==len(CB3)
  # Every odd component left by deleting K must leave one unmatched or use an
  # endpoint in K. The explicit matching attains that rigorous upper bound.
  assert 2*nu==len(B)-odd+len(K)
  assert len(CB3)>=len(B)-nu;Mval=nu
 return dict(total_six_sets=len(Jparts),true_edges=len(E),true_caps=len(true),absent_triangles_with_true_edges=len(B),true_facets=len(facet),actual_c24=sum(Cnt.values()),actual_c33=len(CB3),allowed_c24=C2,allowed_c33=C3,allowed_total=all_allowed,facet_pair_exclusions=Fcnt,forced_r3_six_sets=len(forcedmax),allowed_hist=dict(AH),repair_bound_checks=len(Rep),matching=Mval)
def verify(B,cert):
 d,n,r,t=B['d'],B['n'],B['r'],B['t'];m=n-2;N=m-r;k=d-r
 assert t==m-d
 V=[list(map(F,p))for p in B['dual_vertices']];I=[list(map(F,p))for p in B['dual_interiors']];assert len(V)==N and len(I)==r
 for p,w in zip(I,B['interior_weights']):
  assert len(w)==len(V)and min(w)>0 and p==[sum(a*x[j]for a,x in zip(w,V))/sum(w)for j in range(t)]
 B0=[[F(1),*p]for p in V+I];D=minors([rowints(p)for p in B0],t+1)
 QF=facets([rowints(p)for p in B0[:N]],t+1,D);assert QF=={mask(x)for x in B['dual_facets']}
 S={((1<<m)-1)^x for x in QF};assert set(B['support_masks'])==S
 Z=[list(map(F,z))for z in B['gale_Z']];assert len(Z)==d-1 and all(len(z)==m for z in Z)
 assert all(dot(z,col)==0 for z in Z for col in zip(*B0))
 Z0=list(map(list,zip(*Z)));prim=B['primitive']
 for z,w in zip(Z0,prim):
  i=next(i for i,x in enumerate(z)if x);s=F(w[i],z[i]);assert s>0 and all(s*a==b for a,b in zip(z,w))
 q=d-1;S0,nG=positive_supports(Z0,q);assert S0==S
 radial=list(map(F,B['radial']));assert min(radial)>0;P0=[[c*x for x in z]for c,z in zip(radial,prim)]
 Y=[sphere(p)for p in P0]+[[F(0)]*q+[F(1)],[F(0)]*q+[F(-1)]]
 assert all(dot(y,y)==1 for y in Y);spherecheck=minors([rowints([1,*y])for y in Y],d+1)
 pole=list(map(F,B['pole']));assert dot(pole,pole)==1 and pole not in Y
 w=[x-int(i==d-1)for i,x in enumerate(pole)];den=dot(w,w);assert den
 Y1=[[a-2*dot(y,w)*b/den for a,b in zip(y,w)]for y in Y];P=[[x/(1-y[-1])for x in y[:-1]]for y in Y1];assert P==[list(map(F,p))for p in B['P']]
 # Norm-lift conformal-support catalogue directly from actual paired coordinates.
 X=[[*p,dot(p,p)]for p in P];rows=[rowints([1,*x])for x in X];LD=minors(rows,d+1);sup=set();ee=mask((m,m+1))
 for J0 in C(range(m),d):
  J=(*J0,m,m+1);co=[(-1)**i*LD[J[:i]+J[i+1:]]for i in range(d+2)];A=mask(x for x,z in zip(J,co)if z>0)
  if A in (ee,mask(J0)):sup.add(mask(J0))
 assert sup==S
 # Completely independent actual quotient of the final physical norm lifts.
 dx=[b-a for a,b in zip(X[m],X[m+1])];j=next(i for i,x in enumerate(dx)if x)
 wp=[]
 for x in X[:m]:
  z=[b-a for a,b in zip(X[m],x)]
  wp.append([dx[j]*z[i]-dx[i]*z[j]for i in range(d)if i!=j])
 S2,nQ=positive_supports(wp,q);assert S2==S;rep=set(range(m))
 for J in S:rep.intersection_update(i for i in range(m)if J>>i&1)
 assert sorted(rep)==B['repair_labels']==list(range(N,m))
 lo,hi=bounds(t,k);assert len(S)==(lo if B['mode']=='lower'else hi)
 # Independently compute actual ordinary pair/triple exclusions by affine Farkas
 # directed Radon signs with positive homogeneous physical-row multipliers.
 Yaff=[rowints([1,*p])for p in P];PD=minors(Yaff,d)
 targets={ee}|{ee|(1<<i)for i in range(m)};absent=set();checks=0
 for J in C(range(n),d+1):
  co=[(-1)**i*PD[J[:i]+J[i+1:]]for i in range(d+1)]
  lam=[z*Yaff[j][0]for z,j in zip(co,J)];gap=sum(a*dot(P[j],P[j])for a,j in zip(lam,J));assert gap
  h=mask(j for a,j in zip(lam,J)if a*gap>0);b=mask(J)^h;checks+=len(targets)
  for x in targets:
   if x&h==h and not(x&b):absent.add(x)
 expected={ee|(1<<i)for i in rep};assert targets-absent==expected
 nw=0
 for i,Z in zip(B['repair_labels'],B['ordinary_witnesses']):
  c=list(map(F,Z['center']));r2=F(Z['radius2']);assert r2>0
  for j,p in enumerate(P):
   x=[a-b for a,b in zip(c,p)];assert (r2-dot(x,x))*(1 if j in (m,m+1,i)else -1)>0;nw+=1
 assert len(B['ordinary_witnesses'])==r
 stats=dict(d=d,n=n,r=r,mode=B['mode'],support_count=len(S),rank_q_original=nG,rank_q_physical=nQ,dual_det=len(D),sphere_det=len(spherecheck),lift_det=len(LD),ordinary_aff_det=len(PD),ordinary_Farkas_target_checks=checks,ordinary_strict_score_checks=nw)
 if d==4 and n>=7:stats['budget']=verify_budget(P,rows,LD,cert)
 return stats
def main():
 # Every input group's raw gzip JSON digest verified; then independent replay.
 P=Path(sys.argv[1]);M=json.loads(P.read_text());base=P.parent
 R=[];match=json.loads((base/'matching-budget.json').read_text());C0={(a['r'],a['mode']):a for a in match}
 for G in M['groups']:
  b=''.join((base/f).read_text().strip()for f in G['files']);x=gzip.decompress(base64.b64decode(b,validate=True));assert len(x)==G['bytes']and hashlib.sha256(x).hexdigest()==G['sha256']
  for B in json.loads(x):
   c=C0[(B['r'],B['mode'])]if B['d']==4 and B['n']==16 else None
   r=verify(B,c);R.append(r);print('MATCH_BANK',r,flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 if M.get('replay_sha256'):assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
 else:print('RAW',raw,end='')
if __name__=='__main__':main()
