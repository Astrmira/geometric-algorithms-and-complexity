"""Independent exact integer sign elimination (positive row scaling and GCD).
Checks all physical determinants, facets, circuits, minimal noncaps, maximal
cores, and precise middle-level graph. No floating arithmetic."""
import sys,json,math,itertools,collections,hashlib
from pathlib import Path
C=itertools.combinations
def mask(a):return sum(1<<i for i in a)
def bits(x,n):return tuple(i for i in range(n)if x>>i&1)
def sign_det(A):
 X=[list(r)for r in A];n=len(X);ans=1
 for j in range(n):
  t=next((i for i in range(j,n)if X[i][j]),-1)
  if t<0:return 0
  if t!=j:X[t],X[j]=X[j],X[t];ans=-ans
  p=X[j][j];ans*=1 if p>0 else-1
  for i in range(j+1,n):
   q=X[i][j]
   if not q:continue
   g=math.gcd(p,q);a=abs(p)//g;b=(q//g)*(1 if p>0 else-1)
   # Row i multiplied by positive a then subtract b times row j.
   z=[a*X[i][h]-b*X[j][h]for h in range(j+1,n)];g=math.gcd(*z)
   if not g:return 0
   X[i][j]=0
   for h,x in enumerate(z,j+1):X[i][h]=x//g
 return ans

def main():
 R=[]
 P0=Path(sys.argv[1]);MAN=json.loads(P0.read_text());raw0=(P0.parent/MAN['raw_file']).read_bytes();assert len(raw0)==MAN['raw_bytes']and hashlib.sha256(raw0).hexdigest()==MAN['raw_sha256']
 for X in json.loads(raw0):
  d,n,k,q=X['d'],X['n'],X['k'],X['den'];N=d+1;P=X['P'];Y=[[q*q,*[q*x for x in p],sum(x*x for x in p)]for p in P]
  D={J:sign_det([Y[i]for i in J])for J in C(range(n),d+1)};assert all(D.values())
  def sg(J):return D[tuple(sorted(J))]*(-1 if sum(a>b for i,a in enumerate(J)for b in J[i+1:])%2 else 1)
  F={mask(J)for J in C(range(n),d)if len({sg((*J,i))for i in range(n)if i not in J})==1}
  M={}
  for I in C(range(N),k-1):
   J=set(range(N))-set(I);M[mask(i+N for i in J)]=mask(I);M[mask(J)]=mask(i+N for i in I)
  FS=collections.defaultdict(list);G={s:set()for s in M}
  for s,r in M.items():
   W=s|r;fs={W^1<<i for i in bits(s,n)};assert fs<=(F)
   assert {f for f in F if f&r==r}==fs
   for f in fs:FS[f].append((s,r))
  assert set(FS)==F and all(len(x)==2 for x in FS.values())
  edgebit={};ridgefac=collections.defaultdict(list);same=0
  for f,L in FS.items():
   (s,r),(t,u)=L;assert r&u==0 and r|u==f;G[s].add(t);G[t].add(s)
   for a,b in C(bits(f,n),2):
    e=mask((a,b));val=int(bool(r>>a&1)!=bool(r>>b&1))
    if e in edgebit:assert edgebit[e]==val;same+=1
    else:edgebit[e]=val
   for x in bits(f,n):ridgefac[f^1<<x].append(f)
  assert all(len(z)==2 for z in ridgefac.values())
  # Every adjacent pair shares a star and agrees on ridge partition.
  for g,(f,h)in ridgefac.items():
   z={s for s,r in FS[f]}&{s for s,r in FS[h]};assert len(z)==1;S=next(iter(z));r=M[S];assert r&g==r
   for e in C(bits(g,n),2):assert edgebit[mask(e)]==int(bool(r>>e[0]&1)!=bool(r>>e[1]&1))
  # Explicit integration of the F2 cocycle.
  A={i:{}for i in range(n)}
  for e,b in edgebit.items():
   u,w=bits(e,n);A[u][w]=b;A[w][u]=b
  col={0:0};todo=[0]
  for v in todo:
   for w,b in A[v].items():
    if w in col:assert col[w]==col[v]^b
    else:col[w]=col[v]^b;todo.append(w)
  assert len(col)==n and set(i for i in col if col[i]==0)==set(range(N))
  for f in F:assert sum(col[i]for i in bits(f,n))==k-1
  for s,r in M.items():
   assert len({col[i]for i in bits(r,n)})==1 and len({col[i]for i in bits(s,n)})==1 and col[bits(r,n)[0]]!=col[bits(s,n)[0]]
   assert len(G[s])==k
  # Shadow equality and exact extension multiplicity.
  U=[s for s in M if col[bits(s,n)[0]]==0];V=[s for s in M if col[bits(s,n)[0]]==1]
  L={M[s]for s in U};H=set(V);Sh={mask(t)for s in H for t in C(bits(s,n),k-1)};assert L==Sh
  assert all(sum(l&u==l for u in H)==k for l in L)
  faces={i:{mask(t)for s in H for t in C(bits(s,n),i)}for i in range(k+1)}
  assert all(len(faces[i])==math.comb(N,i)for i in range(k+1))
  assert all(sum(a&b==a for b in faces[i+1])==N-i for i in range(k)for a in faces[i])
  out=dict(d=d,n=n,k=k,faces=len(F),actual_edges=len(edgebit),ridge_count=len(ridgefac),repeated_edge_bit_checks=same,stars=len(M),color_classes=[sum(v==0 for v in col.values()),sum(v==1 for v in col.values())],degree_regular=sorted(set(len(z)for z in G.values())),shadow_counts=[len(faces[i])for i in range(k+1)])
  if d==4:
   deg={v:len(A[v])for v in A};marks={v:sum(b==0 for b in A[v].values())for v in A}
   assert all(2*deg[v]-4==3*marks[v]and deg[v]%3==2 and deg[v]>=8 for v in A)
   out['vertex_degrees']=sorted(deg.values());out['core_degrees']=sorted(marks.values())
  R.append(out);print('MATCH',out,flush=True)
 raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);print('RAW',raw,end='');assert len(raw)==MAN['replay_bytes']and hashlib.sha256(raw.encode()).hexdigest()==MAN['replay_sha256']
if __name__=='__main__':main()
