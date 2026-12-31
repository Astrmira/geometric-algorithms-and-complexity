
from itertools import combinations as C
from collections import Counter
import time,json,hashlib
V=range(8);P=list(C(V,2));I={e:i for i,e in enumerate(P)};IB=[1<<i for i in range(28)]
def b(a,c):return IB[I[tuple(sorted((a,c)))]]
P0=list(C(range(7),2));P1=[(i,7)for i in range(7)];N0=[sum(1<<j for j,e in enumerate(P0)if i in e)for i in range(7)];N=[sum(b(*e)for e in P if i in e)for i in V]
# Enumerate with separate bit-position masks for 7-vertex subgraph (first 21 edges lex packed).
SQ=[(2,3,4,5),(0,2,3,4),(0,1,2,3),(0,2,1,3)]
SQmask=[sum(b(s[i],s[(i+1)%4])for i in range(4))for s in SQ]
Q=list(C(V,5));Qmask=[sum(1<<x for x in s)for s in Q];ALL=(1<<len(Q))-1
CAP={(e,z):sum(1<<i for i,J in enumerate(Q)if set(e+(z,))<=set(J))for e in P for z in V if z not in e}
# precompute extension from first 7 edges to parity-determined last vertex.
# For width chunk 7 bits (three chunks) map packed local bits into global 28-bit graph.
chunks=[]
for off in (0,7,14):
 tab=[]
 for v in range(128):
  m=0;d=0
  for j in range(7):
   if v>>j&1:
    e=P0[off+j];m|=b(*e);d^=(1<<e[0])|(1<<e[1])
  tab.append((m,d))
 chunks.append(tab)
E7=[sum(b(i,7)for i in range(7)if z>>i&1)for z in range(128)]
cnt=Counter();graphs=[[]for si in SQ];t0=time.time();nodes=0
def cover(M):
 global nodes
 allowed={e:[(z,CAP[e,z])for z in V if z not in e and M&b(e[0],z) and M&b(e[1],z)]for e in P if not M&b(*e)}
 U=0
 for x in allowed.values():
  for z,c in x:U|=c
 if U!=ALL:return False
 es=sorted(allowed);opts=[allowed[e]for e in es]
 def rec(mask,used):
  global nodes
  nodes+=1
  if mask==ALL:return True
  m0=ALL^mask;union=mask
  for i,X in enumerate(opts):
   if used>>i&1:continue
   for _,ca in X:union|=ca
  if union!=ALL:return False
  best=None
  while m0:
   v=m0&-m0;m0^=v
   q=[(i,ca)for i,X in enumerate(opts)if not(used>>i&1)for _,ca in X if ca&v]
   if not q:return False
   if best is None or len(q)<len(best):best=q
   if len(best)==1:break
  for i,ca in best:
   if rec(mask|ca,used|(1<<i)):return True
  return False
 return rec(0,0)
for m0,p0 in chunks[0]:
 for m1,p1 in chunks[1]:
  mm=m0|m1;pp=p0^p1
  for m2,p2 in chunks[2]:
   M=mm|m2|E7[(pp^p2)^3]
   if not M&b(0,1)or M.bit_count()>20:continue
   d=[(M&x).bit_count()for x in N]
   if d[0]<3 or d[1]<3 or min(d[2:])<2:continue
   cnt["degree"]+=1
   low={i for i in range(2,8)if d[i]<6}
   for si,L in enumerate(SQ):
    if M&SQmask[si]!=SQmask[si] or not low<=set(L):continue
    cnt[(si,"square_degree")]+=1
    ok=True
    for v in low:
     i=L.index(v);nxt={L[(i-1)%4],L[(i+1)%4]}
     if d[v]==2:
      if nxt!={0,1}:ok=False;break
     else:
      assert d[v]==4
      if M&b(*nxt):ok=False;break
      vs={x for x in V if x!=v and M&b(v,x)}
      if any(set(e)!=nxt and not M&b(*e)for e in C(sorted(vs),2)):ok=False;break
    if not ok:continue
    cnt[(si,"local")]+=1;graphs[si].append(M)
    if cover(M):cnt[(si,"cap_possible")]+=1;raise AssertionError(('unexpected repair cover',si,M))
print("COUNTS",dict(cnt),"nodes",nodes,"time",round(time.time()-t0,3),flush=True)
raw=(json.dumps(graphs,separators=(',',':'))+'\n').encode();print("GRAPH_SHA",len(raw),hashlib.sha256(raw).hexdigest(),flush=True)

assert cnt=={'degree':893248,(0,'square_degree'):405,(0,'local'):20}
assert nodes==500 and len(raw)==213 and hashlib.sha256(raw).hexdigest()=='dd1c685eeb4bc6367131e87a553ccf2df1081d879583bd696bba0fc516d32527'
