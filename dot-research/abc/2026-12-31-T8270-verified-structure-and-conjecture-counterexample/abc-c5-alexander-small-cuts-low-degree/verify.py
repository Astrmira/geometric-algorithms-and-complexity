import sys,json,itertools,math,hashlib,collections,random
from pathlib import Path
C=itertools.combinations
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mask(a):return sum(1<<i for i in a)
def det(A):
 a=[list(x)for x in A];n=len(a);old=1;sgn=1
 for k in range(n-1):
  r=next((i for i in range(k,n)if a[i][k]),None)
  if r is None:return 0
  if r!=k:a[r],a[k]=a[k],a[r];sgn=-sgn
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=p*a[i][j]-a[i][k]*a[k][j];q,r0=divmod(v,old);assert not r0;a[i][j]=q
   a[i][k]=0
  old=p
 return sgn*a[-1][-1]
def rank(rows):
 B={}
 for z in rows:
  while z:
   w=z.bit_length()-1
   if w not in B:B[w]=z;break
   z^=B[w]
 return len(B)
def bank(P,name):
 n=len(P);V=list(range(n));U=(1<<n)-1;A=[[1,*p,dot(p,p)]for p in P];J5=list(C(V,5));ID={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
 def val(J):return ds[ID[tuple(sorted(J))]]*(-1)**sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))
 F=[J for J in C(V,4)if len({val(J+(j,))>0 for j in V if j not in J})==1]
 E={mask(t)for J in F for t in C(J,2)};T={mask(t)for J in F for t in C(J,3)};Q={mask(J)for J in F}
 assert len(T)==2*len(Q)and len(Q)==len(E)-n
 N=[sum(1<<j for j in V if j!=i and mask((i,j))in E)for i in V];deg=[x.bit_count()for x in N]
 absent=set()
 for J in C(V,6):
  co=[(-1)**i*ds[ID[J[:i]+J[i+1:]]]for i in range(6)];H=mask(j for j,z in zip(J,co)if z>0);B=mask(J)^H
  for h in (H,B):
   if h.bit_count()<=3:
    for zz in C([i for i in V if i not in J],3-h.bit_count()):absent.add(h|mask(zz))
 caps={mask(t)for t in C(V,3)}-absent
 assert T<=caps
 prime=all(mask(J)in Q or not all(mask(t)in T for t in C(J,3))for J in C(V,4))
 def comps(M):
  K=[]
  while M:
   x=M&-M;old=0;S=x;M^=x
   while S!=old:
    a=S^old;old=S
    while a:
     l=a&-a;a^=l;j=l.bit_length()-1;S|=(N[j]&M)
    M&=~S
   K.append(S)
  return K
 H=collections.Counter();cut_hist=collections.Counter();cut_examples=[];safe_list=[];five_h2=0;links=[];pair_safe=[];bipyr=collections.Counter()
 for k in range(min(7,n-1)+1):
  for S in C(V,k):
   M=mask(S);cc=comps(U^M)
   e=[mask(t)for t in C(S,2)if mask(t)in E];t=[mask(t)for t in C(S,3)if mask(t)in T];I={x:i for i,x in enumerate(e)};J={x:i for i,x in enumerate(t)}
   d2=[sum(1<<I[mask(q)]for q in C([i for i in S if x>>i&1],2))for x in t]
   d3=[sum(1<<J[mask(q)]for q in C(F0,3))for F0 in C(S,4)if mask(F0)in Q]
   b=len(t)-rank(d2)-rank(d3);assert b==len(cc)-1,(name,S,b,cc)
   H['alexander_H2_checks']+=1;H['boundary2_columns']+=len(d2);H['boundary3_columns']+=len(d3)
   if len(cc)==1:continue
   cut_hist[(k,tuple(sorted(z.bit_count()for z in cc)))]+=1
   if k<=4 and prime:raise AssertionError('prime cut ≤4')
   if k==5 and prime:
    five_h2+=b;CYC=[];types=[]
    for uv in C(S,2):
     R=[i for i in S if i not in uv];tr=[mask((a,*p))for a in uv for p in C(R,2)]
     if not all(x in J for x in tr):continue
     z=sum(1<<J[x]for x in tr)
     if mask(R)in T:assert rank(d3+[z])==rank(d3);continue
     CYC.append(z);types.append([list(uv),R])
    assert rank(d3+CYC)==rank(d3)+b
    bipyr[(b,len(CYC))]+=1
    if len(cut_examples)<9:cut_examples.append(dict(cut=list(S),components=[list(i for i in V if c>>i&1)for c in cc],H2=b,bipyramids=types))
   # Any partition of the complement into two groups sizes>=2, larger>=6 gives safe5.
   if n>=16 and prime and k<=7:
    for sel in range(1,1<<(len(cc)-1)):
     A0=0
     for j,c in enumerate(cc):
      if sel>>j&1:A0|=c
     B0=(U^M)^A0
     L,M0=sorted((A0,B0),key=int.bit_count,reverse=True)
     if L.bit_count()<6 or M0.bit_count()<2:continue
     W=next(t for t in C([i for i in V if L>>i&1],3)if mask(t)not in caps);X=tuple(i for i in V if M0>>i&1)[:2];S0=sorted((*W,*X));assert all(mask(t)not in caps for t in C(S0,3));H['cut_safe5']+=1
     if len(safe_list)<10:safe_list.append(dict(cut=list(S),witness=S0))
     break
  if k<=4:assert not prime or all(z[0]>4 for z in cut_hist)
 for a in V:
  NV=[v for v in V if N[a]>>v&1];le={mask(t)for t in C(NV,2)if mask((a,*t))in T};lt={mask(t)for t in C(NV,3)if mask((a,*t))in Q}
  assert len(le)==3*len(NV)-6 and len(lt)==2*len(NV)-4
  sep=[list(t)for t in C(NV,3)if all(mask(e)in le for e in C(t,2))and mask(t)not in lt]
  if prime:
   for X in sep:assert mask(X)not in T and mask(X)not in caps;H['separating_link_safe_triangles']+=1
  if len(NV)==5:
   nm=[t for t in C(NV,2)if mask(t)not in le];assert len(nm)==1;uv=nm[0];R=tuple(i for i in NV if i not in uv)
   assert lt=={mask((x,*e))for x in uv for e in C(R,2)}
   if prime:
    assert mask(R)not in caps
    assert any(mask((*uv,r))not in caps for r in R)
    H['degree5_prime_links']+=1
    links.append(dict(vertex=a,deg=5,apices=list(uv),equator=list(R),separating_triangles=sep))
  if len(NV)==6:
   nm=[t for t in C(NV,2)if mask(t)not in le];assert len(nm)==3
   dd=collections.Counter(x for t in nm for x in t);prof=sorted(dd.values())
   assert prof in ([1,1,1,1,1,1],[1,1,2,2])
   if prof==[1,1,2,2]:assert len({i for t in nm for i in t})==4 and any(dd[x]==dd[y]==2 for x,y in nm)
   if prime:H['degree6_prime_links']+=1;links.append(dict(vertex=a,deg=6,link_missing=[list(t)for t in nm],type='octahedron'if len(prof)==6 else 'stacked',separating_triangles=sep))
 # Exact explicit ordinary-safe consequences from common nonneighbors of two vertices.
 if n>=16:
  for a,b in C(V,2):
   Z=(U^((1<<a)|(1<<b)))&~(N[a]|N[b])
   if Z.bit_count()<6:continue
   W=next(t for t in C([i for i in V if Z>>i&1],3)if mask(t)not in caps);S=sorted((a,b,*W));assert all(mask(t)not in caps for t in C(S,3));H['pair_common_nonneighbor_safe5']+=1
   if len(pair_safe)<8:pair_safe.append(dict(pair=[a,b],common_nonneighbors=[i for i in V if Z>>i&1],witness=S))
 # Every actual edge has at least 3 common neighbors; if degree-sum 14 and
 # exactly 3 common, then its link is a triangular cycle and its equator absent in prime.
 for a,b in C(V,2):
  if mask((a,b))not in E:continue
  Z=N[a]&N[b];assert Z.bit_count()>=3
  if prime and deg[a]+deg[b]==14 and Z.bit_count()==3:
   assert Z not in caps;H['tight_edge_safe_equator']+=1
 return dict(name=name,P=P,prime=prime,degree=deg,stats=dict(H),cuts=[[list(k),v]for k,v in sorted(cut_hist.items())],prime_five_cut_h2=five_h2,bipyramid_hist=[[list(k),v]for k,v in sorted(bipyr.items())],cut_examples=cut_examples,safe_cut_witnesses=safe_list,low_links=links,pair_witnesses=pair_safe)
def bipyr(n,seed):
 rng=random.Random(seed);m=n-2;Y=[[1.,0,0,0],[-1.,0,0,0]]
 Y+=[[0,math.cos(-.63+1.26*j/(m-3)),math.sin(-.63+1.26*j/(m-3)),0]for j in range(m-2)]
 Y+=[[0,0,0,1],[0,0,0,-1]]
 v=[.5,.5,.5,-.5];Z=[[x[i]-2*dot(x,v)*v[i]for i in range(4)]for x in Y]
 return [[round(10**10*x[i]/(1-x[3]))+rng.randrange(-10000,10001)for i in range(3)]for x in Z]
if __name__=='__main__':
 B=json.loads(sys.argv[1])if sys.argv[1].startswith('[')else json.load(open(sys.argv[1]));R=[]
 for b in B:
  r=bank(b['P'],b['name']);R.append(r);print(r['name'],r['prime'],r['stats'],'CUTS',sum(x[1]for x in r['cuts']),flush=True)
  if r['name'].startswith('prime'):assert r['prime']
 # The degree-five/six overlap ceiling arithmetic, independent of geometry.
 table={}
 for l in range(4):
  good=[]
  for m in range(17-l):
   w=16-l-m
   if w==0 or (l and w<5)or(m and w<6):continue
   q,r=divmod(5*l+6*m,w)
   if w*math.comb(q,2)+r*q<=math.comb(l,2)+2*l*m+3*math.comb(m,2):good.append(m)
  table[l]=max(good)
 assert table=={0:5,1:4,2:2,3:1}
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 assert raw==json.dumps(B,sort_keys=True,separators=(',',':'))+'\n';print('MATCH',flush=True)
