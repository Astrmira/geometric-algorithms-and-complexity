import sys,itertools,collections,json
from functools import lru_cache
from pathlib import Path
sys.path.insert(0,sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).parent/'polar'))
from core import det,dot,mask
from codim import truth_witnesses
C=itertools.combinations
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';P=json.load(open(D/'banks.json'))[0]['P'];n=len(P);A=[[1,*p,dot(p,p)]for p in P];J5=list(C(range(n),5));IDs={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
tr,_,_=truth_witnesses(P);holes=[mask(F)for F in C(range(n),5)if not any(tr[mask(T)]for T in C(F,3))]
alltarget=sorted({mask(T)for f in holes for T in C([i for i in range(n)if f>>i&1],3)})
E={t:frozenset() for t in alltarget};ED=[];D={}
for J in C(range(n),6):
 ids=[IDs[J[:i]+J[i+1:]]for i in range(6)];v=[(-1)**i*ds[j]for i,j in enumerate(ids)];S=mask(i for i,x in zip(J,v)if x>0);U=mask(J)^S;ed=frozenset(ids);k=len(ED);ED.append(ed)
 for H,B in ((S,U),(U,S)):
  if H.bit_count()>3:continue
  for t in alltarget:
   if t&H==H and not t&B:E[t]=E[t]|{k}
Cv={t:mask(i for i,f in enumerate(holes)if f&t==t)for t in alltarget};opts=[[t for t in alltarget if Cv[t]>>i&1]for i in range(len(holes))];full=(1<<len(holes))-1
EM=[sum(1<<j for j in e)for e in ED]
@lru_cache(maxsize=2048)
def pack(F):
 es=sorted(F);deg=collections.Counter(j for e in es for j in ED[e]);best=[]
 for order in [es,es[::-1],sorted(es,key=lambda e:(sum(deg[j]for j in ED[e]),e)),sorted(es,key=lambda e:(max(deg[j]for j in ED[e]),sum(deg[j]for j in ED[e]),e))]:
  p=[];U=0
  for e in order:
   if not U&EM[e]:p.append(e);U|=EM[e]
  if len(p)>len(best):best=p
 return tuple(best)


import gzip,base64,hashlib
K=31
tnodes=[];leaves=[]
def dynamic(Q):
 i=len(leaves);leaves.append(list(Q));return i
def target(cov,F,Q):
 i=len(tnodes);rec={'cov':cov,'Q':list(Q)};tnodes.append(rec)
 if cov==full:rec['dyn']=dynamic(Q);return i
 opts0=[]
 for h in range(len(holes)):
  if cov>>h&1:continue
  p=[(t,pack(F|E[t]))for t in opts[h]];opts0.append((sum(len(w)<=K for t,w in p),h,p))
 _,h,ps=min(opts0);rec['hole']=h;rec['branches']=[]
 for t,w in ps:
  if len(w)>K:rec['branches'].append(dict(t=t,pack=list(w[:K+1])))
  else:rec['branches'].append(dict(t=t,child=target(cov|Cv[t],F|E[t],Q+(t,))))
 return i

target(0,frozenset(),())
Q=dict(K=K,target=tnodes,leaves=leaves)
s=json.dumps(Q,sort_keys=True,separators=(',',':'))+'\n';g=base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode()
print('TARGETS',len(tnodes),'LEAVES',len(leaves),'SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest(),'GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
print('LEAFQ',json.dumps(leaves,separators=(',',':')),flush=True)
for rr in sys.stdin:
 rr=rr.strip()
 if rr=='END':break
 k=int(rr.split()[1]);print('GZCHUNK',k,g[45000*k:45000*(k+1)],flush=True)
