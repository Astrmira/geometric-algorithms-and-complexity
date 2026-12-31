"""Independent exact control of an actual six-cycle in maximal-repair overlap.
Leibniz determinant kernel, not discovery's Bareiss."""
import itertools as it,sys,json,hashlib,collections
from pathlib import Path
C=it.combinations
PERS={n:[(p,-1 if sum(a>b for i,a in enumerate(p)for b in p[i+1:])%2 else 1)for p in it.permutations(range(n))]for n in (4,5)}
def det(A):
 s=0;n=len(A)
 for p,sg in PERS[n]:
  z=sg
  for i,j in enumerate(p):z*=A[i][j]
  s+=z
 return s
def mask(a):return sum(1<<x for x in a)
def bits(x,n):return tuple(i for i in range(n)if x>>i&1)
def check(X,n):
 P=X['P'][:n];q=X['den'];V=range(n);U=(1<<n)-1
 A=[[q,*p]for p in P];Y=[[q*q,*[q*a for a in p],sum(a*a for a in p)]for p in P]
 AD={J:det([A[j]for j in J])for J in C(V,4)};LD={J:det([Y[j]for j in J])for J in C(V,5)}
 assert all(AD.values())and all(LD.values())
 def orient(J):return (LD[tuple(sorted(J))]>0)^bool(sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2)
 F={mask(J)for J in C(V,4)if len({orient((*J,x))for x in V if x not in J})==1}
 E={mask(e)for f in F for e in C(bits(f,n),2)};T={mask(t)for f in F for t in C(bits(f,n),3)};assert len(F)==len(E)-n
 PS={};TS={};C33=set();bad=set()
 for J in C(V,6):
  co=[(-1)**i*LD[J[:i]+J[i+1:]]for i in range(6)];a=mask(j for j,z in zip(J,co)if z>0);b=mask(J)^a;assert 2<=a.bit_count()<=4
  if a.bit_count()==4:a,b=b,a
  if a.bit_count()==2:
   PS.setdefault(a,set()).add(b);bad.update(a|1<<x for x in V if x not in J)
  else:
   assert a.bit_count()==3;TS.setdefault(a,set()).add(b);TS.setdefault(b,set()).add(a);bad.update([a,b]);C33.add(tuple(sorted((a,b))))
 assert set(PS)=={mask(e)for e in C(V,2)}-E
 B={t for t in bad if all(mask(e)for e in C(bits(t,n),2))and all(mask(e)in E for e in C(bits(t,n),2))}
 Max={}
 for s in B:
  R=U
  for t in TS[s]:R&=t
  assert R.bit_count()<=2
  if R.bit_count()==2:Max[s]=R
 G={s:set()for s in Max};dup=[]
 for a,b in sorted(C33):
  if a in Max and b in Max:
   f=(a|Max[a])&(b|Max[b]);assert f in F and f==Max[a]|Max[b] and not(Max[a]&Max[b])
   G[a].add(b);G[b].add(a);dup.append([a,b,f])
 girth=None
 for a,b,f in dup:
  D={a:0};queue=collections.deque([a])
  while queue:
   u=queue.popleft()
   for v in G[u]:
    if (u,v)in ((a,b),(b,a))or v in D:continue
    D[v]=D[u]+1;queue.append(v)
  if b in D:girth=min(girth,D[b]+1)if girth is not None else D[b]+1
 assert girth==6
 stars=X['stars'];starV={s for s,r in stars};cycle=[]
 for i,(s,r)in enumerate(stars):
  assert Max[s]==r and TS[s]=={r|1<<x for x in V if not((s|r)>>x&1)}
  assert {t^r for t in T if t&r==r}=={1<<j for j in bits(s,n)}
  assert {f^r for f in F if f&r==r}=={mask(e)for e in C(bits(s,n),2)}
  want={stars[(i-1)%6][0],stars[(i+1)%6][0]}
  assert G[s]&starV==want
  cycle.append(dict(S=s,R=r,supports=sorted(TS[s]),facets=sorted((s|r)^1<<j for j in bits(s,n)),overlap_neighbors=sorted(want)))
 safe=[mask(J)for J in C(V,5)if all(mask(t)in bad for t in C(J,3))]
 # Also direct actual ordinary triple cap catalogue via signed affine
 # circuit + norm gap, independent of generalized sphere/norm cap test.
 o_bad=set()
 for J in C(V,5):
  lam=[(-1)**i*AD[J[:i]+J[i+1:]] for i in range(5)];gap=sum(c*sum(a*a for a in P[j]) for c,j in zip(lam,J));assert gap
  # Homogeneous affine rows all have same q, so coefficients directly
  # carry the right affine dependence; sign of norm gap determines inside.
  a=mask(j for c,j in zip(lam,J)if c*gap>0)
  if a.bit_count()<=3:
   for k in C([i for i in V if i not in J],3-a.bit_count()):o_bad.add(a|mask(k))
 assert bad<=o_bad
 osafe=[mask(J)for J in C(V,5)if all(mask(t)in o_bad for t in C(J,3))]
 # At n16 deliberately NOT an H16 counterexample.
 if n==16:assert osafe
 return dict(n=n,affine_det=len(AD),lift_det=len(LD),facets=sorted(F),edge_count=len(E),radon_33=len(C33),B_count=len(B),max_B2=sorted([k,v]for k,v in Max.items()),overlap_edges=dup,girth=girth,cycle=cycle,generalized_safe5_count=len(safe),generalized_safe5_example=safe[0]if safe else None,ordinary_safe5_count=len(osafe),ordinary_safe5_example=osafe[0]if osafe else None)
def main():
 if sys.argv[1]=='--data':raw0=sys.argv[2].encode()
 else:
  P=Path(sys.argv[1]);M=json.loads(P.read_text());raw0=(P.parent/M['raw_file']).read_bytes();assert len(raw0)==M['raw_bytes']and hashlib.sha256(raw0).hexdigest()==M['raw_sha256']
 X=json.loads(raw0);q=X['den'];rows=[[q*q,*[q*a for a in p],sum(a*a for a in p)]for p in X['P']];p=X['center'];row=[q*q,*[q*a for a in p],sum(a*a for a in p)]
 checks=[]
 for s,r in X['stars']:
  W=s|r;J=bits(W,8);A=[rows[i]for i in J];d=det(A);assert d
  for j,i in enumerate(J):
   B=A.copy();B[j]=row;z=det(B);assert z and (z*d>0)==bool(s>>i&1);checks.append([W,i,z,d])
 assert checks==X['center_sign_cert']
 R=[check(X,n)for n in [8,16]]
 for x in R:print('MATCH',x['n'],'girth',x['girth'],'safe5',x['generalized_safe5_count'],'ordinary',x['ordinary_safe5_count'],'B2',len(x['max_B2']),'overlap',len(x['overlap_edges']),flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='')
 if sys.argv[1]!='--data':assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
if __name__=='__main__':main()
