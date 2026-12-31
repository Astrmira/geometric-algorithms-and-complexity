"""Independent exact control of an actual six-cycle in maximal-repair overlap.
Leibniz determinant kernel, not discovery's Bareiss."""
import itertools as it,sys,json,hashlib,collections,math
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
 B={t for t in bad if all(mask(e)in E for e in C(bits(t,n),2))}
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
 assert girth is not None and girth>=6 and girth<=len(X['stars'])
 stars=X['stars'];starV={s for s,r in stars};cycle=[]
 for i,(s,r)in enumerate(stars):
  assert Max[s]==r and TS[s]=={r|1<<x for x in V if not((s|r)>>x&1)}
  assert {t^r for t in T if t&r==r}=={1<<j for j in bits(s,n)}
  assert {f^r for f in F if f&r==r}=={mask(e)for e in C(bits(s,n),2)}
  want={stars[(i-1)%len(stars)][0],stars[(i+1)%len(stars)][0]}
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

 return dict(n=n,m=X['m'],affine_det=len(AD),lift_det=len(LD),facet_count=len(F),edge_count=len(E),radon_33=len(C33),actual_sixsets=math.comb(n,6),B_count=len(B),max_B2_count=len(Max),overlap_count=len(dup),girth=girth,induced_cycle_length=len(cycle),cycle=cycle,generalized_safe5_count=len(safe),generalized_safe5_example=safe[0]if safe else None,ordinary_safe5_count=len(osafe),ordinary_safe5_example=osafe[0]if osafe else None)

def chamber_check(X):
 q=X['den'];rows=[[q*q,*[q*a for a in p],sum(a*a for a in p)]for p in X['P']];p=X['center'];row=[q*q,*[q*a for a in p],sum(a*a for a in p)];n=len(rows)
 checks=[];c=0
 for s,r in X['stars']:
  W=s|r;J=bits(W,n);A=[rows[i]for i in J];d=det(A);assert d
  for j,i in enumerate(J):
   B=A.copy();B[j]=row;z=det(B);assert z and (z*d>0)==bool(s>>i&1);checks.append([W,i,z,d])
  for x in range(n):
   if W>>x&1:continue
   for j,i in enumerate(J):
    B=A.copy();B[j]=rows[x];z=det(B);assert z and (z*d>0)==bool(s>>i&1);c+=1
 assert checks==X['center_cert'];return c,len(checks)
def main():
 import base64,gzip
 if sys.argv[1]=='--raw':raw0=gzip.decompress(base64.b64decode(sys.argv[2]))
 else:
  P=Path(sys.argv[1]);M=json.loads(P.read_text());raw0=gzip.decompress(base64.b64decode((P.parent/M['raw_file']).read_text().strip(),validate=True));assert len(raw0)==M['raw_bytes']and hashlib.sha256(raw0).hexdigest()==M['raw_sha256']
 R=[]
 for X in json.loads(raw0):
  x=check(X,X['n']);a,b=chamber_check(X);x['star_exterior_signs']=a;x['center_signs']=b;R.append(x)
  print('MATCH',X['m'],X['n'],'C',x['induced_cycle_length'],'girth',x['girth'],'safe ordinary',x['ordinary_safe5_count'],'signs',a,b,flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
 if sys.argv[1]!='--raw':assert len(raw)==M['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==M['replay_sha256']
 else:
  totals={k:sum(x[k]for x in R)for k in ['affine_det','lift_det','actual_sixsets','star_exterior_signs','center_signs']};print('TOTALS',totals,flush=True)
  g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
  for rr in sys.stdin:
   if rr.strip()=='END':break
   j=int(rr.split()[1]);print('GZCHUNK',j,g[45000*j:45000*(j+1)],flush=True)
if __name__=='__main__':main()
