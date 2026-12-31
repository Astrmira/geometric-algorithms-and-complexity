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

SPECTRUM={29,36,41,43,44,45,48,50,51,52,53,55,56,57,58,59,60,61,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91}
def project_triangle(Y,S):
 a,b,c=tuple(i for i in range(16)if S>>i&1)
 u=[x-y for x,y in zip(Y[b],Y[a])];v=[x-y for x,y in zip(Y[c],Y[a])]
 i,j=next((i,j)for i,j in C(range(4),2)if u[i]*v[j]!=u[j]*v[i]);den=u[i]*v[j]-u[j]*v[i];out={}
 for x in range(16):
  if S>>x&1:continue
  w=[z-y for z,y in zip(Y[x],Y[a])]
  al=w[i]*v[j]-w[j]*v[i];be=u[i]*w[j]-u[j]*w[i]
  out[x]=rowints([den*w[k]-al*u[k]-be*v[k]for k in range(4)if k not in (i,j)])
 return out
def check(X,idx):
 A=X['radial'];Y=[]
 for z,a in zip(X['Z'],A):
  w=[a*x for x in z];s=dot(w,w);Y.append((1+s,*[2*x for x in w],s-1))
 Y.extend([(1,0,0,0,1),(1,0,0,0,-1)])
 D=minors(Y,5);P=[list(map(lambda z:F(z,y[0]),y[1:]))for y in Y];U=(1<<16)-1;F4=facets(Y,5,D)
 E={mask(e)for f in F4 for e in C([i for i in range(16)if f>>i&1],2)};T={mask(t)for f in F4 for t in C([i for i in range(16)if f>>i&1],3)};assert len(F4)==len(E)-16
 PE={};TE={};C33=set();bad=set()
 for J in C(range(16),6):
  co=[(-1)**i*D[J[:i]+J[i+1:]]for i in range(6)];j=mask(J);a=mask(x for x,z in zip(J,co)if z>0);b=j^a;assert 2<=a.bit_count()<=4
  if a.bit_count()==4:a,b=b,a
  if a.bit_count()==2:
   PE.setdefault(a,set()).add(b);bad.update(a|1<<x for x in range(16)if not(j>>x&1))
  else:
   assert a.bit_count()==3;C33.add(tuple(sorted((a,b))));TE.setdefault(a,set()).add(b);TE.setdefault(b,set()).add(a);bad.update((a,b))
 assert set(PE)=={mask(e)for e in C(range(16),2)}-E
 assert sum(map(len,PE.values()))+len(C33)==math.comb(16,6)
 B={t for t in bad if all(mask(e)in E for e in C([i for i in range(16)if t>>i&1],2))}
 assert B<=set(TE);assert not(T&B)
 ct=collections.Counter();facet_stars=collections.defaultdict(list);maxtri={};star_circuits=set()
 for e,S in PE.items():
  R=U
  for x in S:R&=x
  r=R.bit_count();ct['pair_r'+str(r)]+=1
  assert 0<=r<=3
  assert len(S)>=[38,29,20,11][r]
  if r==3:
   W=e|R;assert S=={R|1<<x for x in range(16)if not(W>>x&1)};star_circuits.update(tuple(sorted((e,x)))for x in S)
   for x in range(16):
    if e>>x&1:
     f=W^1<<x;assert f in F4;facet_stars[f].append(('pair',e,R))
 for s in sorted(B):
  SS=TE[s];R=U
  for x in SS:R&=x
  r=R.bit_count();ct['B_r'+str(r)]+=1;ct['B_c'+str(r)]+=len(SS);assert r<=2
  # Independent ACTUAL geometric projection, not relying on cofactor signs.
  Q=project_triangle(P,s);ids=sorted(Q);cr={}
  for a,b in C(ids,2):
   x,y=Q[a],Q[b];d=x[0]*y[1]-x[1]*y[0];assert d;cr[a,b]=d
  Ppos=set()
  for a,b,c in C(ids,3):
   u=cr[b,c];v=-cr[a,c];w=cr[a,b]
   if min(u,v,w)>0 or max(u,v,w)<0:Ppos.add(mask((a,b,c)))
  assert Ppos==SS;ct['proj_det']+=len(cr);ct['proj_triples']+=math.comb(len(ids),3)
  if r==0:
   semic=[sum(x[0]*y[1]-x[1]*y[0]>0 for y in Q.values())for x in Q.values()]
   dep=min(min(semic),len(Q)-1-max(semic));assert dep>=2
   assert len(SS)==math.comb(len(Q),3)-sum(math.comb(a,2)for a in semic) and len(SS)in SPECTRUM
  elif r==1:
   Rv=next(i for i in ids if R>>i&1);a=Q[Rv];p=[];q=[]
   for i in ids:
    if i==Rv:continue
    b=Q[i];z=a[0]*b[1]-a[1]*b[0];assert z;(p if z>0 else q).append(i)
   assert min(len(p),len(q))>=2
   assert SS=={R|1<<x|1<<y for x in p for y in q}
   assert len(SS)in (20,27,32,35,36)
  else:
   assert len(SS)==11;W=s|R;assert R in E
   assert SS=={R|1<<x for x in range(16)if not(W>>x&1)}
   link={t^R for t in T if t&R==R};assert link=={1<<i for i in range(16)if s>>i&1}
   maxtri[s]=R;star_circuits.update(tuple(sorted((s,x)))for x in SS)
   for x in range(16):
    if s>>x&1:
     f=W^1<<x;assert f in F4;facet_stars[f].append(('triangle',s,R))
   a,b=[i for i in range(16)if R>>i&1];c=sum((1<<a|1<<i)in E and (1<<b|1<<i)in E for i in range(16)if i not in (a,b))
   nB=sum(t in B for t in SS);assert nB==c-3;ct['U2']+=11-nB
 # Exact shared-facet double-star bijection.
 shared=set()
 for f,L in facet_stars.items():
  if len(L)>1:
   assert len(L)==2 and L[0][0]==L[1][0]=='triangle'
   (_,a,r),(_,b,s)=L;assert r&s==0 and r|s==f
   shared.add(tuple(sorted((a,b))))
 actual={x for x in C33 if x[0]in maxtri and x[1]in maxtri}
 assert shared==actual
 G={s:set()for s in maxtri}
 for a,b in shared:
  assert not(a&b)and maxtri[a]&b==maxtri[a] and maxtri[b]&a==maxtri[b]
  G[a].add(b);G[b].add(a)
 assert all(len(S)<=3 for S in G.values())
 girth=0
 for a,b in sorted(shared):
  seen={a:0};queue=collections.deque([a])
  while queue:
   x=queue.popleft()
   for y in G[x]:
    if (x,y)in ((a,b),(b,a))or y in seen:continue
    seen[y]=seen[x]+1;queue.append(y)
  if b in seen:
   g=seen[b]+1;assert g>=6;girth=g if not girth else min(girth,g)
 M=ct['pair_r3'];B2=ct['B_r2'];I=sum(ct['B_c'+str(i)]for i in range(3));b=len(B)
 assert len(star_circuits)==11*(M+B2)-len(shared)
 assert 2*M+3*B2-len(shared)<=len(F4)
 assert 4*M+3*B2<=2*len(F4)
 assert 2*len(shared)<=3*B2
 assert len(C33)>=11*B2-len(shared)>=0
 assert len(C33)>=(19*B2+1)//2
 assert len(C33)>=(I+ct['U2']+1)//2
 assert I==sum((a in B)+(b in B)for a,b in C33)
 actual1=sum((a in B)^(b in B)for a,b in C33);assert actual1>=ct['U2']
 disjoint=sum(not(a&b)for a,b in C(sorted(B),2));assert len(C33)>=I-disjoint
 minI=29*ct['B_r0']+20*ct['B_r1']+11*ct['B_r2'];assert minI<=I
 lower=max((I+ct['U2']+1)//2,(19*B2+1)//2,I-disjoint)
 return dict(bank=idx,anchor_r=X['r'],anchor_c=X['target'],actual_sphere_det=len(D),facets=len(F4),edges=len(E),absent_clique_triples=b,c33=len(C33),max_double_stars=len(shared),max_star_distinct_circuits=len(star_circuits),overlap_girth=girth,overlap_max_degree=max(map(len,G.values()),default=0),B_disjoint_pairs=disjoint,actual_single_B=actual1,old_coverage_upper_benchmark=b,new_C33_lower=lower,lower_by_r=(minI+ct['U2']+1)//2,**dict(ct))
def main():
 P0=Path(sys.argv[1]);M=json.loads(P0.read_text());raw=gzip.decompress(base64.b64decode((P0.parent/M['raw_file']).read_text().strip(),validate=True));assert len(raw)==M['raw_bytes']and hashlib.sha256(raw).hexdigest()==M['raw_sha256'];R=[]
 for i,X in enumerate(json.loads(raw)):
  r=check(X,i);R.append(r)
 out=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(out),'SHA',hashlib.sha256(out.encode()).hexdigest(),flush=True);assert len(out)==M['replay_bytes']and hashlib.sha256(out.encode()).hexdigest()==M['replay_sha256']
 T=collections.Counter()
 for x in R:
  for k,v in x.items():
   if isinstance(v,int)and k not in ('bank','anchor_r','anchor_c'):T[k]+=v
 print('TOTAL',dict(T),flush=True)
 g=base64.b64encode(gzip.compress(out.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
 if '--emit' not in sys.argv:return
 for rr in sys.stdin:
  if rr.strip()=='END':break
  j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
if __name__=='__main__':main()
