#!/usr/bin/env python3
"""Exact actual row-combination certificates for exposed b_D under fixed z, measured L1 loads."""
import json,collections,sys,hashlib,time
from fractions import Fraction as Q
R=json.load(open(sys.argv[1]))['rows'];B=json.load(open(sys.argv[2]));ZR=json.load(open(sys.argv[3]));menus={};cur=None
for line in open(sys.argv[4]):
 if line.startswith('REGION'):cur=int(line.split()[1]);menus[cur]=[]
 elif line.strip():menus[cur].append(int(line.split()[3],16))
def sub(d,e,c):
 for j,z in e.items():
  q=d.get(j,Q(0))-c*z
  if q:d[j]=q
  else:d.pop(j,None)
def scale(d,c):return {j:z/c for j,z in d.items()}
def serial(q):return str(q)
out=[];digest=hashlib.sha256();t0=time.time()
ofile=open(sys.argv[sys.argv.index('--witnesses')+1],'w') if '--witnesses' in sys.argv else None
for bi,x in enumerate(B):
 Z=set(x['zero_ids']);D=sorted(x['bD']);internal=sorted(set(x['materials'])-Z-set(D));V=internal+D;idx={v:i for i,v in enumerate(V)}
 rows=sum((x[k] for k in ('twin_rows','pair_rows','H_cubic_rows','H_nonterminal_C_matching_rows','H_nonterminal_D_matching_rows','J_cubic_rows')),[])
 piv={};proj=[]
 for r in rows:
  d={idx[v]:Q(1) for v in R[r] if v not in Z};w={r:Q(1)}
  while d:
   k=min(d);c=d[k]
   if k>=len(internal):proj.append((d,w));break
   if k not in piv:piv[k]=(scale(d,c),scale(w,c));break
   e,p=piv[k];sub(d,e,c);sub(w,p,c)
 pp={}
 for d0,w0 in proj:
  d=d0.copy();w=w0.copy()
  while d:
   k=min(d);c=d[k]
   if k not in pp:pp[k]=(scale(d,c),scale(w,c));break
   e,p=pp[k];sub(d,e,c);sub(w,p,c)
 assert len(pp)==72
 direct={}
 for k in sorted(pp,reverse=True):
  d,w=pp[k];u=w.copy()
  for j,c in d.items():
   if j!=k:sub(u,direct[j],c)
  direct[k]=u
 # actual verified physical coefficients; each witness isolates one bD and only z labels.
 loads=collections.defaultdict(Q);coeff={};maxsupport=0;maxbits=0;total=0
 for k,w in sorted(direct.items()):
  d=collections.defaultdict(Q)
  for r,c in w.items():
   loads[r]+=abs(c)
   for v in R[r]:d[v]+=c
  non={v:c for v,c in d.items() if c and v not in Z};assert non=={V[k]:Q(1)}
  q={v:c for v,c in d.items() if c and v in Z};assert sum(q.values())==Q(1,2) and sum(w.values())==Q(1,2)
  coeff[V[k]]=q
  maxsupport=max(maxsupport,len(w));total+=len(w);maxbits=max(maxbits,max(max(abs(c.numerator).bit_length(),c.denominator.bit_length()) for c in w.values()))
  line=json.dumps([bi,V[k],[[r,c.numerator,c.denominator] for r,c in sorted(w.items())],[[v,c.numerator,c.denominator] for v,c in sorted(q.items())]],separators=(',',':'))
  digest.update((line+'\n').encode())
  if ofile:ofile.write(line+'\n')
 C=max(loads.values());active_dist=[];mincharge=None
 zr=ZR[x['region']];assert set(zr['zero_ids'])==Z
 for a in menus[zr['start']]:
  active={z for j,z in enumerate(zr['zero_ids']) if a>>j&1}
  beta=[sum(c for v,c in q.items() if v in active) for q in coeff.values()]
  dist=sum(min(abs(b),abs(b-1)) for b in beta)
  charge=dist/C
  active_dist.append([a.bit_count(),serial(dist),serial(charge)])
  if active:
   rate=charge/len(active)
   if mincharge is None or rate<mincharge:mincharge=rate
 out.append(dict(block=bi,max_row_L1_load=serial(C),uniform_active_L1_lower=serial(Q(36)/C),all_clean_mask_lower_charge_per_active=serial(mincharge),menu_distances_charges=active_dist,max_witness_support=maxsupport,total_witness_support=total,max_coefficient_bits=maxbits))
 print('block',bi,'load',float(C),'uniform charge',float(Q(36)/C),'seconds',time.time()-t0,file=sys.stderr,flush=True)
 if time.time()-t0>180:break
if ofile:ofile.close()
r=dict(blocks_completed=len(out),all_actual_witnesses_verified=True,original_witness_stream_sha256=digest.hexdigest(),max_load_min=str(min(Q(x['max_row_L1_load']) for x in out)),max_load_max=str(max(Q(x['max_row_L1_load']) for x in out)),uniform_active_lower_min=str(min(Q(x['uniform_active_L1_lower']) for x in out)),uniform_active_lower_max=str(max(Q(x['uniform_active_L1_lower']) for x in out)),clean_mask_charge_per_active_min=str(min(Q(x['all_clean_mask_lower_charge_per_active']) for x in out)),details=out)
print(json.dumps(r,sort_keys=True,indent=2))
