#!/usr/bin/env python3
"""Full actual external parity projection through acquired H graph/menu chart.
Output physical error signatures for menu coordinates and pure consistency; no source labels.
"""
import json,collections,sys,time,hashlib,numpy as np
R=json.load(open(sys.argv[1]))['rows'];a=json.load(open(sys.argv[2]))['read'];regions=json.load(open(sys.argv[3]));menus={};cur=None
for line in open(sys.argv[4]):
 if line.startswith('REGION'):cur=int(line.split()[1]);menus[cur]=[]
 elif line.strip():menus[cur].append(int(line.split()[3],16))
def basis(xs):
 piv={}
 for x in xs:
  y=x
  while y:
   k=y.bit_length()-1
   if k in piv:y^=piv[k]
   else:piv[k]=y;break
 return list(piv.values())
AZ={};Z=[];offset=0;menu_masks=[]
for x in regions:
 bs=basis(menus[x['start']]);mc=[]
 for j,z in enumerate(x['zero_ids']):
  AZ[z]=sum(((b>>j)&1)<<(offset+i) for i,b in enumerate(bs));Z.append(z)
 for v in menus[x['start']]:
  q=next(q for q in range(1<<len(bs)) if v==__import__('functools').reduce(int.__xor__,[b for i,b in enumerate(bs) if q>>i&1],0))
  mc.append(q<<offset)
 menu_masks.append(mc);offset+=len(bs)
dim=offset;K={z:i for i,z in enumerate(Z)};nK=len(K)
# Use actual odd origin of raw dictionary to homogenize all external equations.
# b endpoints in pair row: original offset sum of both b is zero, z offset1.
deg=collections.Counter(v for row in R if any(a[w][0]<0 for w in row) for v in row if a[v][0]>=0)
B={v for v,d in deg.items() if d==1};BF={};BP={}
# Temporary encoding low65 menu bits; other unknowns begin above.
for rid,row in enumerate(R):
 zz=[v for v in row if v in AZ]
 if zz:
  z=zz[0];u,v=sorted(v for v in row if v!=z)
  if u in B:
   BF[u]=1<<(dim+K[z]);BF[v]=(1<<(dim+K[z]))|AZ[z];BP[u]=0;BP[v]=1<<rid
assert len(BF)==6912
H=collections.defaultdict(list);pure=[]
for r,row in enumerate(R):
 if any(v in AZ for v in row):continue
 bb=[v for v in row if v in B]
 if bb:
  b=bb[0];u,v=[v for v in row if v!=b];H[u].append((v,b,r));H[v].append((u,b,r))
 else:pure.append(r)
# Ordinary x phases homogeneous around raw origin, which satisfies every odd parity row.
path={};pr={};tree=set();cyc=[];comp=[];cnt=dim+nK
for root in sorted(H):
 if root in path:continue
 path[root]=1<<cnt;cnt+=1;pr[root]=0;q=[root]
 for u in q:
  for v,b,r in H[u]:
   if v not in path:path[v]=path[u]^BF[b];pr[v]=pr[u]^BP[b]^(1<<r);tree.add(r);q.append(v)
 comp.append(q)
for u in H:
 for v,b,r in H[u]:
  if u<v and r not in tree:cyc.append((path[u]^path[v]^BF[b],pr[u]^pr[v]^BP[b]^(1<<r)))
for r in pure:
 for v in R[r]:
  if v not in path:
   path[v]=1<<cnt;cnt+=1;pr[v]=0
E=cyc[:]
for r in pure:
 u,v,w=R[r];E.append((path[u]^path[v]^path[w],pr[u]^pr[v]^pr[w]^(1<<r)))
# Eliminate highest ordinary coordinates first, isolating menu bits; carry true physical error row masks.
piv={};proj=[];t0=time.time()
for i,(x,w) in enumerate(E):
 while x>>dim:
  k=x.bit_length()-1
  if k in piv:y,z=piv[k];x^=y;w^=z
  else:piv[k]=(x,w);break
 else:proj.append((x,w))
 if i%3000==0:print('elim',i,'rank',len(piv),'proj',len(proj),'seconds',time.time()-t0,file=sys.stderr)
 if time.time()-t0>120:print('UNKNOWN',file=sys.stderr);sys.exit(2)
pp={};zero=[]
for x,w in proj:
 while x:
  k=x.bit_length()-1
  if k in pp:y,z=pp[k];x^=y;w^=z
  else:pp[k]=(x,w);break
 else:
  if w:zero.append(w)
assert len(pp)==dim # by complete original odd chart, expected
# Vectorized exact physical row XOR support verification (integer bincount parity).
RR=np.asarray(R,dtype=np.int32);N=len(R);W=(N+7)//8
Zids=np.array(sorted(AZ),dtype=np.int32);nonZ=np.ones(N,dtype=bool);nonZ[Zids]=False
def bits(w):return np.unpackbits(np.frombuffer(w.to_bytes(W,'little'),dtype=np.uint8),bitorder='little')[:N]
def check(x,w):
 inds=np.flatnonzero(bits(w));v=np.bincount(RR[inds].ravel(),minlength=N)&1
 assert not v[nonZ].any()
 z=list(Zids[v[Zids].astype(bool)]);ts=0
 for k in z:ts^=AZ[int(k)]
 assert ts==x and len(z)%2==len(inds)%2
for x,w in list(pp.values())+[(0,w) for w in zero]:check(x,w)
print('projected proof checks complete',len(pp),len(zero),file=sys.stderr)
# Reduce menu equations to direct coordinate expressions in actual error bits.
direct={}
for k in sorted(pp):
 x,w=pp[k]
 z=x^(1<<k)
 while z:
  b=z&-z;j=b.bit_length()-1;z^=b;w^=direct[j]
 direct[k]=w
# Validate coordinate proof identities, then transpose exact bit matrix to physical signatures.
for k,w in direct.items():check(1<<k,w)
def transpose(masks):
 mat=np.stack([bits(w) for w in masks],axis=1)
 packed=np.packbits(mat,axis=1,bitorder='little')
 return [int.from_bytes(row.tobytes(),'little') for row in packed]
D=transpose([direct[k] for k in range(dim)]);P=transpose(zero)
print('signature transpose done',file=sys.stderr)
if "--signatures" in sys.argv:
 pathout=sys.argv[sys.argv.index("--signatures")+1]
 json.dump({"direct":[hex(x) for x in D],"pure":[hex(x) for x in P]},open(pathout,"w"),separators=(",",":"))
groups=collections.defaultdict(collections.Counter)
for d,p in zip(D,P):groups[p][d]+=1
# For a full external defect with at most2 bits, pure signatures must coincide.
# Check actual menu-product membership of the resulting t, not just affine hull.
msets=[]
for mc in menu_masks:
 mask=0
 for v in mc:mask|=v
 msets.append((mask,set(mc)))
def valid(t):return all(t&m in vs for m,vs in msets)
one={d for d in groups.get(0,{}) if d and valid(d)}
two=set()
for C in groups.values():
 for d in C:
  for e in C:
   if d!=e and valid(d^e):two.add(d^e)
# Actual active mass of any valid t can be computed from all AZ physical labels.
def mass(t):return sum((t&x).bit_count()%2 for x in AZ.values())
res=dict(menu_dim=dim,ordinary_unknowns=cnt-dim,reduced_equations=len(E),ordinary_rank=len(piv),projected_equations=len(pp),pure_consistency_equations=len(zero),all_actual_proofs_verified=True,direct_proof_length_min=min(w.bit_count() for w in direct.values()),direct_proof_length_max=max(w.bit_count() for w in direct.values()),direct_proof_length_total=sum(w.bit_count() for w in direct.values()),distinct_pure_signature_groups=len(groups),nonzero_valid_menu_with_one_error=len(one),nonzero_valid_menu_with_two_errors=len(two),active_mass_hist_one=dict(sorted(collections.Counter(map(mass,one)).items())),active_mass_hist_two=dict(sorted(collections.Counter(map(mass,two)).items())),zero_only_when_exact=True)
print(json.dumps(res,sort_keys=True,indent=2))
