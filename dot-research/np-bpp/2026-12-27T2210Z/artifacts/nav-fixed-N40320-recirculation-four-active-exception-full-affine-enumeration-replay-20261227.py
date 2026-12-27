import json,hashlib,collections,sys
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e';R=json.loads(raw)['rows'];B=json.load(open(sys.argv[2]))
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
targets={3:8,31:8,34:7,39:7};out=[];checks=0
for b in B:
 rid=b['region']
 if rid not in targets:continue
 V=b['materials'];Z=b['zero_ids'];D=b['bD'];rr=sum((b[k] for k in ('twin_rows','pair_rows','H_cubic_rows','H_nonterminal_C_matching_rows','H_nonterminal_D_matching_rows','J_cubic_rows')),[])
 assert len(V)==600 and len(rr)==576 and len(set(rr))==576 and len(Z)==len(D)==72
 mat=collections.Counter(v for r in rr for v in R[r]);assert set(mat)==set(V) and {v for v,d in mat.items() if d==2}==set(D) and all(d in (2,3) for d in mat.values())
 idx={v:i for i,v in enumerate(V)};n=len(V);pair={}
 for r in b['pair_rows']:
  z,=[v for v in R[r] if v in Z];d,=[v for v in R[r] if v in D];pair[z]=d
 DD=[pair[z] for z in Z]
 eq=[(sum(1<<idx[v] for v in R[r]),1) for r in rr]+[(1<<idx[z],0) for z in Z]
 P={}
 for x,c in eq:
  while x:
   j=x.bit_length()-1
   if j not in P:P[j]=(x,c);break
   y,bv=P[j];x^=y;c^=bv
  else:assert c==0
 free=[i for i in range(n) if i not in P];assert len(free)==targets[rid]
 f={i:j for j,i in enumerate(free)};norm=[0]*n;off=[0]*n
 for i in range(n):
  if i in f:norm[i]=1<<f[i];continue
  x,c=P[i];x^=1<<i
  while x:
   q=x&-x;j=q.bit_length()-1;x^=q;assert j<i;norm[i]^=norm[j];c^=off[j]
  off[i]=c
 # Check exact affine polynomial parity identities for all base rows and actual Z0 pins.
 for x,c in eq:
  m=0
  while x:
   q=x&-x;j=q.bit_length()-1;x^=q;m^=norm[j];c^=off[j]
  assert m==0 and c==0
 hhist=collections.Counter();hh=hashlib.sha256();exact=[];alltab=[];minQ=576;minL=1152;minQw=[];localrows=[[idx[v] for v in R[r]] for r in rr]
 for z in range(1<<len(free)):
  x=[b^((a&z).bit_count()&1) for a,b in zip(norm,off)]
  assert all(x[idx[v]]==0 for v in Z)
  hist=collections.Counter(sum(x[i] for i in row) for row in localrows);checks+=len(localrows)
  assert hist[0]==hist[2]==0 # all local rows odd
  Q=hist[3];L1=2*Q;E=sum(x[idx[v]] for v in DD);W=sum(x)
  bm=sum(x[idx[v]]<<i for i,v in enumerate(DD));wm=sum(v<<i for i,v in enumerate(x))
  hh.update(z.to_bytes(2,'little'));hh.update(wm.to_bytes(75,'little'))
  alltab.append([z,Q,L1,E,W,hex(bm)])
  hhist[(Q,E)]+=1
  if Q<minQ:minQ=Q;minQw=[z]
  elif Q==minQ:minQw.append(z)
  minL=min(minL,L1)
  if not Q:
   assert E==36;exact.append({'phase':z,'W':W,'bD_mask':hex(bm),'local_word':hex(wm)})
 rec={'region':rid,'full_free_dim':len(free),'enumerated':len(alltab),'all_actual_row_checks':len(alltab)*576,'minQ':minQ,'minL1':minL,'minQ_phases':minQw,'exact_words':exact,'exact_bD_masks':sorted({w['bD_mask'] for w in exact}),'Q_E_hist':[[q,e,k] for (q,e),k in sorted(hhist.items())],'wordstream_sha':hh.hexdigest(),'truth_table':alltab}
 out.append(rec);print('REGION',rid,'dim',len(free),'states',len(alltab),'minQ',minQ,'minL1',minL,'exact',len(exact),'masks',len(rec['exact_bD_masks']),flush=True)
assert len(out)==4 and sum(x['enumerated'] for x in out)==768 and checks==442368
print('SUMMARY',json.dumps({'states':768,'checks':checks,'exact_words':sum(len(x['exact_words']) for x in out),'regions_exact':sum(bool(x['exact_words']) for x in out),'data_sha':sha(out)},separators=(',',':')),flush=True)
print('DATA',json.dumps(out,separators=(',',':')),flush=True)
