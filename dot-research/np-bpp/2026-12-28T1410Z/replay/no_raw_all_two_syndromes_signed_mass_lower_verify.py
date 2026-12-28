# Exhaust every feasible physical D=2 syndrome using a cheap independent-normal lower bound
# on each entire affine fiber. Exact integer arithmetic, grouped material counts.
import json,sys,collections,hashlib,time,itertools,math,gc
import numpy as np
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);assert N%8==0
left=json.load(open(sys.argv[2]));assert left['raw_sha256']==hashlib.sha256(raw).hexdigest() and left['zero_signature_rows']==0
P={}
for j,row in enumerate(R):
 v=sum(1<<i for i in row);p=1<<j
 while v:
  z=v.bit_length()-1
  if z in P:u,q=P[z];v^=u;p^=q
  else:P[z]=(v,p);break
A=[];U=[];d=0
for i in range(N):
 if i not in P:A.append(1<<d);U.append(0);d+=1;continue
 v,p=P[i];v^=1<<i;q=0
 while v:
  bit=v&-v;j=bit.bit_length()-1;q^=A[j];p^=U[j];v^=bit
 A.append(q);U.append(p)
assert d==448 and len(P)==N-d and all(A[i]^A[j]^A[k]==0 for i,j,k in R)
del P;gc.collect()
G=collections.defaultdict(list)
for i,v in enumerate(A):G[v].append(i)
norms=sorted(G,reverse=True);assert norms[-1]==0;counts=np.array([len(G[v]) for v in norms],dtype=np.int32);assert np.all(counts%8==0)
order=[i for v in norms for i in reversed(G[v])];byte=N//8
# Column-major (by physical syndrome row) packed particular material-coordinate response.
# Each original normal group's material coordinates are contiguous and byte aligned.
H=np.zeros((N,byte),np.uint8)
for i in range(0,N,1024):
 ids=order[i:i+1024];v=np.frombuffer(b''.join(U[j].to_bytes(byte,'little') for j in ids),np.uint8).reshape(len(ids),byte)
 H[:,i//8:(i+len(ids))//8]=np.packbits(np.unpackbits(v,axis=1,bitorder='little').T,axis=1,bitorder='big')
del U;gc.collect();starts=np.r_[0,np.cumsum(counts)[:-1]]//8;lookup=np.array([i.bit_count() for i in range(256)],np.uint8)
# Every pair with same nonzero left kernel signature is feasible. Exhaust groups.
pairs=0;best=N+1;bestpair=None;below=[];hist=collections.Counter();worst=0;groups=[v for k,v in left['groups'] if int(k,16)]
for it,g in enumerate(groups):
 p=np.array(list(itertools.combinations(g,2)),np.int32)
 if not len(p):continue
 diff=np.bitwise_xor(H[p[:,0],:],H[p[:,1],:])
 # For x=1+h0+a·t, relax each distinct nonzero normal eval independently.
 one=np.add.reduceat(np.bitwise_count(diff),starts,axis=1,dtype=np.int32)
 vals=np.minimum(one,counts-one);vals[:,-1]=counts[-1]-one[:,-1]
 W=vals.sum(axis=1,dtype=np.int32)
 pairs+=len(W);j=int(np.argmin(W));v=int(W[j]);worst=max(worst,int(W.max()));hist.update(map(int,W))
 if v<best:best=v;bestpair=p[j].tolist()
 for k in np.flatnonzero(W<=N//3):below.append([int(p[k,0]),int(p[k,1]),int(W[k])])
 if (it+1)%128==0:print('groups',it+1,'pairs',pairs,'minimum lower',best,'not screened',len(below),flush=True)
assert pairs==left['pairs_same_nonzero_sig']==546624
out={'scope':'exact lower bound on EVERY feasible physical D2 syndrome affine fiber, by independent normal weight relaxation; D0 excluded by prior exact odd certificate, D1 by full left kernel. If min bound>legal threshold then no legal D<=2, not fixed-gap lower. Otherwise list unresolved D2 pairs.','raw_sha256':hashlib.sha256(raw).hexdigest(),'pairs_checked':pairs,'normal_classes_including_zero':len(norms),'min_fiber_W_lower':best,'best_pair':bestpair,'max_fiber_W_lower':worst,'legal_weight_threshold':N//3,'pairs_requiring_exact_DP':below,'histogram':dict(hist)}
old=json.load(open(sys.argv[3]));assert old['pairs_checked']==pairs and old['histogram']=={str(k):v for k,v in hist.items()} and old['pairs_requiring_exact_DP']==below
# Independent packed-response direct parity spot check on every 12th signature group, including special pair.
check=[(g[0],g[1]) for g in groups[::12] if len(g)>=2]+[tuple(bestpair)]
perm=np.array(order,dtype=np.int64);rows=np.array(R,dtype=np.int64)
for i,j in check:
 bits=np.unpackbits(np.bitwise_xor(H[i],H[j]),bitorder='big');y=np.empty(N,dtype=np.uint8);y[perm]=bits;bad=np.flatnonzero(y[rows].sum(axis=1)%2);assert list(bad)==sorted([i,j])
print(json.dumps({'all_pairs_checked':pairs,'all_histogram_bins_match':True,'unresolved_pairs_match':True,'physical_syndrome_spot_checks':len(check),'min_screened_W_excluding_exception':min(int(k) for k in old['histogram'] if int(k)!=best),'scope':'reversed material group/order, big-endian packed material response, independent vectorized bitwise_count and exact integer checks'}))
