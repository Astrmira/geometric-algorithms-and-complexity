import json,hashlib,collections,time,statistics,os,struct
import sys
if len(sys.argv)!=5: raise SystemExit('usage: replay.py RAW RIGHT_ALIAS LEFT_ALIAS LEFT_DICT')
RAW,ALIAS,LA,LD=sys.argv[1:5]
A=json.load(open(RAW));N=A['N'];R=A['rows'];C=json.load(open(ALIAS));assert N==40320
left=json.load(open(LA));assert left['N']==N and left['rank']==39872 and left['dim']==448
b=open(LD,'rb').read();M,P=struct.unpack('<II',b[:8]);F=[int.from_bytes(b[8+i*P*8:8+(i+1)*P*8],'little') for i in range(M)]
assert len(set(F))==M and 0 not in F and len(b)==8+M*P*8
lc=[a for a,o in left['read']];assert min(lc)>=0 and len(lc)==N
cols=[[] for _ in range(N)]
for r,row in enumerate(R):
 for v in row:cols[v].append(r)
for a,b,c in cols:assert F[lc[a]]^F[lc[b]]^F[lc[c]]==0
def rk(xs):
 B={}
 for x in xs:
  while x:
   p=x.bit_length()-1
   if p in B:x^=B[p]
   else:B[p]=x;break
 return len(B)
assert rk(F)==448 # complete left kernel, original raw rank independently checked.
class_masks=[0]*M;class_sizes=[0]*M
for i,c in enumerate(lc):class_masks[c]|=1<<i;class_sizes[c]+=1
assert collections.Counter(class_sizes)=={24:1392,48:144}
CAP_ELIM=60;CAP_QUERY=60
start=time.monotonic();piv={};ops=0;masks=[(1<<a)^(1<<b)^(1<<c) for a,b,c in R]
for i,x0 in enumerate(masks):
 x=x0;c=1<<i
 while x:
  p=x.bit_length()-1
  if p not in piv:piv[p]=(x,c);break
  y,w=piv[p];x^=y;c^=w;ops+=1
  if ops%1000000==0 and time.monotonic()-start>CAP_ELIM:print('ELIM_CAP',i,len(piv));raise SystemExit
assert len(piv)==39872
print('ELIM',len(piv),ops,round(time.monotonic()-start,3),flush=True)
zero=[i for i,(k,o) in enumerate(C['read']) if k==-1];assert len(zero)==3456
qstart=time.monotonic();data=[];phash=hashlib.sha256();verified=0
for i,v in enumerate(zero):
 if time.monotonic()-qstart>CAP_QUERY:break
 target=1<<v;x=target;c=0
 while x:
  p=x.bit_length()-1;assert p in piv;y,w=piv[p];x^=y;c^=w
 # By pivot invariant A^T c=target for every query, verify selected checks independently.
 if i%128==0 or i==len(zero)-1:
  y=0;z=c
  while z:
   q=z&-z;y^=masks[q.bit_length()-1];z^=q
  assert y==target;verified+=1
 length=c.bit_count();assert length&1
 # Python explicit loop for class relaxed minimum.
 lower=0
 for m,s in zip(class_masks,class_sizes):
  k=(c&m).bit_count();lower+=min(k,s-k)
 assert lower<=length
 phash.update(v.to_bytes(4,'little'));phash.update(c.to_bytes((N+7)//8,'little'))
 data.append([v,length,lower])
 if len(data)%512==0:print('PROGRESS',len(data),round(time.monotonic()-qstart,3),flush=True)
lens=[r[1] for r in data];lows=[r[2] for r in data];slo=sum(lows)
summary={'completed':len(data),'requested':len(zero),'cap_hit':len(data)<len(zero),'elapsed':round(time.monotonic()-qstart,3),'explicit_boundary_checks':verified,'proof_min':min(lens),'proof_median':statistics.median(lens),'proof_max':max(lens),'lower_min':min(lows),'lower_median':statistics.median(lows),'lower_max':max(lows),'lower_sum':slo,'unavoidable_max_load':(slo+N-1)//N,'proof_bitset_stream_sha256':phash.hexdigest(),'data_hash':hashlib.sha256(json.dumps(data,separators=(',',':')).encode()).hexdigest()}
print('SUMMARY',json.dumps(summary,separators=(',',':')),flush=True)
print('DATA',json.dumps(data,separators=(',',':')),flush=True)
