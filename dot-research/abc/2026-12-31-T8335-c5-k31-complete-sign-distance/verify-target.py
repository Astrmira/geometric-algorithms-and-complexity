"""Independent integer verifier for the pole-free physical lift sign-distance proof."""
import sys,itertools,collections,json,hashlib,gzip,base64
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from core import det,dot,mask
from codim import truth_witnesses
C=itertools.combinations
P=json.load(open(D/'banks.json'))[0]['P'];n=len(P);assert n==16
A=[[1,*p,dot(p,p)]for p in P]
J5=list(C(range(n),5));idx={J:i for i,J in enumerate(J5)};ds=[det([A[i]for i in J])for J in J5];assert all(ds)
J6=list(C(range(n),6));E6=[];F0=[]
allT={mask(T)for T in C(range(n),3)};absent=set()
for J in J6:
 ids=tuple(idx[J[:i]+J[i+1:]]for i in range(6));co=[(-1)**i*ds[j]for i,j in enumerate(ids)]
 assert all(co) and all(sum(v*A[j][k]for j,v in zip(J,co))==0 for k in range(5))
 assert min(sum(v>0 for v in co),sum(v<0 for v in co))>=2
 q=mask(i for i,v in zip(J,co)if v>0);z=mask(J)^q
 for h,l in [(q,z),(z,q)]:
  if h.bit_count()>3:continue
  for V in C(sorted(set(range(n))-set(J)),3-h.bit_count()):absent.add(h|mask(V))
 E6.append(set(ids));F0.append(q)
trueT=allT-absent;tr,_,checks=truth_witnesses(P);U=(1<<n)-1
assert trueT=={t for t in allT if tr[t] or tr[U^t]}=={t for t in allT if tr[t]}
holes=[mask(F)for F in C(range(n),5)if not any(mask(T)in trueT for T in C(F,3))];assert len(holes)==7 and len(trueT)==208
targets=sorted({mask(T)for f in holes for T in C([i for i in range(n)if f>>i&1],3)})
E={t:set()for t in targets};cov={t:mask(i for i,h in enumerate(holes)if t&h==t)for t in targets};opts=[[t for t in targets if cov[t]>>i&1]for i in range(len(holes))];full=(1<<len(holes))-1
for e,(J,q) in enumerate(zip(J6,F0)):
 z=mask(J)^q
 for h,l in [(q,z),(z,q)]:
  for t in targets:
   if t&h==h and not t&l:E[t].add(e)
def verify_target(W):
 K=W['K'];T=W['target'];L=W['leaves'];seen=set();leaf=set();st=collections.Counter()
 def f(i,c,F,Q):
  assert i not in seen and 0<=i<len(T);seen.add(i);z=T[i];assert z['cov']==c and tuple(z['Q'])==Q
  if c==full:
   j=z['dyn'];assert j not in leaf and tuple(L[j])==Q;leaf.add(j);return
  h=z['hole'];assert not(c>>h&1);B=z['branches'];assert len(B)==10 and {a['t']for a in B}==set(opts[h])
  for a in B:
   t=a['t'];q=Q+(t,);nf=F|E[t];nc=c|cov[t]
   if 'pack'in a:
    V=set();assert len(a['pack'])>K
    for j in a['pack']:assert j in nf and not (V&E6[j]);V.update(E6[j]);st['old_pack_supports']+=1
    st['old_packs']+=1
   else:f(a['child'],nc,nf,q)
 f(0,0,set(),());assert len(seen)==len(T)and len(leaf)==len(L)==len(set(leaf))
 return dict(K=K,target_nodes=len(T),leaves=len(L),**st)
R=[]
for rr in sys.stdin:
 if rr.strip()=='END':break
 R.append(rr.strip())
raw=gzip.decompress(base64.b64decode(''.join(R)));W=json.loads(raw);print('RAW',len(raw),hashlib.sha256(raw).hexdigest(),flush=True);print('PASS',json.dumps(verify_target(W),sort_keys=True),flush=True)
