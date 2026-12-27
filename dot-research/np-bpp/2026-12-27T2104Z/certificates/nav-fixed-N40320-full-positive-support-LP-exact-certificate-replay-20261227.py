import json,struct,hashlib,collections,itertools,time,math
import sys
if len(sys.argv)!=4: raise SystemExit('usage: python replay.py <raw-json> <raw-derived-alias-json> <raw-derived-dictionary-bin>')
RAW, ALIAS, DICT = sys.argv[1:4]
PAIR_CAP=2_000_000; TRADE_CAP=5_000_000; TRADE_ROUNDS=2; DIV_CAP=1000; BIT_CAP=128; MOD=65521; RECHART_ROUNDS=2
raw_bytes=open(RAW,'rb').read(); raw=json.loads(raw_bytes); N=raw['N']; R=raw['rows']; A=json.load(open(ALIAS)); b=open(DICT,'rb').read(); M,P=struct.unpack('<II',b[:8]); D=A['dim']; F=[int.from_bytes(b[8+i*P*8:8+(i+1)*P*8],'little') for i in range(M)]
norm=[F[c] if c>=0 else 0 for c,o in A['read']]; off=[1]*N
assert len(R)==N and len(norm)==N and len({tuple(sorted(r)) for r in R})==N
deg=[0]*N
for row in R:
 assert len(row)==len(set(row))==3 and all(0<=v<N for v in row)
 for v in row:deg[v]+=1
 assert norm[row[0]]^norm[row[1]]^norm[row[2]]==0
assert all(x==3 for x in deg)
def sha(x):return hashlib.sha256(json.dumps(x,separators=(',',':'),sort_keys=True).encode()).hexdigest()
def chart_check(norm,off):
 for u,v,w in R:
  assert norm[u]^norm[v]^norm[w]==0 and off[u]^off[v]^off[w]==1
def components(norm,off):
 freq=collections.Counter(norm);forms=sorted(x for x in freq if x);piv={};basis=[];reps={}
 for a in forms:
  x=a;rep=0
  while x:
   q=x.bit_length()-1
   if q not in piv:break
   v,r=piv[q];x^=v;rep^=r
  if x:
   j=len(basis);basis.append(a);piv[x.bit_length()-1]=(x,rep^(1<<j));reps[a]=1<<j
  else:reps[a]=rep
 par=list(range(len(basis)))
 def find(x):
  while par[x]!=x:par[x]=par[par[x]];x=par[x]
  return x
 def union(a,b):
  a,b=find(a),find(b)
  if a!=b:par[b]=a
 for a,rep in reps.items():
  q=(rep&-rep).bit_length()-1;z=rep
  while z:
   bit=z&-z;j=bit.bit_length()-1;union(q,j);z^=bit
 ci={a:find((rep&-rep).bit_length()-1) for a,rep in reps.items()}
 stats={}
 for i in range(len(basis)):
  k=find(i);stats.setdefault(k,[0,0,0,0,0]);stats[k][0]+=1
 for a,w in freq.items():
  if a:stats[ci[a]][1]+=w
 constant_only=constant_bad=0
 for row in R:
  ids={ci[norm[v]] for v in row if norm[v]}
  assert len(ids)<=1
  if not ids:
   constant_only+=1;constant_bad+=int(sum(off[v] for v in row)!=1)
  else:
   s=stats[next(iter(ids))];s[2]+=1
   for v in row:
    if norm[v]==0:s[3+off[v]]+=1
 hist=collections.Counter(tuple(s) for s in stats.values())
 for s in stats.values():assert 3*s[2]==3*s[1]+s[3]+s[4]
 return {'rank':len(basis),'components':len(stats),'maxdim':max((s[0] for s in stats.values()),default=0),'maxmass':max((s[1] for s in stats.values()),default=0),'const_materials':freq.get(0,0),'const_selected':sum(off[v] for v in range(N) if norm[v]==0),'constant_only':constant_only,'constant_bad':constant_bad,'dim_le16':sum(s[0]<=16 for s in stats.values()),'mass_dim_le16':sum(s[1] for s in stats.values() if s[0]<=16),'hist':[list(s)+[c] for s,c in sorted(hist.items(),reverse=True)]}
def bank(norm,off):
 g=[(a<<1)|(o^1) for a,o in zip(norm,off)];gset=sorted(set(g));idx={v:i for i,v in enumerate(gset)};types=[idx[x] for x in g]
 freq=collections.Counter(types);orig=collections.Counter(tuple(sorted(types[v] for v in row)) for row in R)
 assert all(gset[a]^gset[b]^gset[c]==0 for a,b,c in orig)
 if len(gset)*(len(gset)+1)//2>PAIR_CAP:return gset,types,freq,orig,None,{'cap':'candidate-pairs','type_count':len(gset)}
 cand=set()
 for i,a in enumerate(gset):
  for j in range(i,len(gset)):
   k=idx.get(a^gset[j])
   if k is not None and k>=j:cand.add((i,j,k))
 assert set(orig)<=cand
 pos=set(orig);trace=[];rounds=[]
 for it in range(TRADE_ROUNDS):
  rows=sorted(pos);new={};attempt=0;cap=False
  for i,T in enumerate(rows):
   if cap:break
   for J in rows[i:]:
    if cap:break
    for JJ in sorted(set(itertools.permutations(J))):
     attempt+=1
     if attempt>TRADE_CAP:cap=True;break
     K=tuple(idx.get(gset[a]^gset[b],-1) for a,b in zip(T,JJ))
     if -1 in K or tuple(sorted(K)) not in pos:continue
     cols=[tuple(sorted((a,b,c))) for a,b,c in zip(T,JJ,K)]
     assert all(t in cand for t in cols)
     assert collections.Counter(T+JJ+K)==collections.Counter(sum(cols,()))
     for c in cols:
      if c not in pos and c not in new:new[c]=(T,J,tuple(sorted(K)),cols)
  for c,w in sorted(new.items()):trace.append([c,w])
  pos.update(new)
  rounds.append({'start':len(rows),'new':len(new),'attempts':min(attempt,TRADE_CAP),'cap':cap,'end':len(pos)})
  if not new or pos==cand:break
 return gset,types,freq,orig,pos,{'types':len(gset),'original':len(orig),'candidate':len(cand),'positive_lower':len(pos),'complete_positive':pos==cand,'rounds':rounds,'trade_hash':sha(trace),'first_trades':trace[:3]}
def mk_eq(gset,orig,pos):
 m=len(gset);eq=[]
 for T in sorted(pos):
  row=dict(collections.Counter(T));row[m]=1;eq.append(row)
 for i,g in enumerate(gset):
  if g>>1==0:eq.append({i:1,m:(g^1)&1} if (g^1)&1 else {i:1})
  if g&1: # complement counterpart is g^1
   j=next((j for j in [lookup.get(g^1)] if j is not None),None)
   if j is not None:eq.append({i:1,j:1,m:1})
 return eq
def sat(gset,pos):
 global lookup
 lookup={g:i for i,g in enumerate(gset)};m=len(gset);eq=mk_eq(gset,None,pos)
 piv={};chosen=[]
 for i,row in enumerate(eq):
  x={j:v%MOD for j,v in row.items() if v%MOD}
  while x:
   q=min(x);v=x[q]
   if q not in piv:
    inv=pow(v,MOD-2,MOD);piv[q]={j:(c*inv)%MOD for j,c in x.items()};chosen.append(i);break
   for j,c in piv[q].items():
    a=(x.get(j,0)-v*c)%MOD
    if a:x[j]=a
    else:x.pop(j,None)
 B=[eq[i].copy() for i in chosen]
 def mask(row):return sum(1<<j for j,v in row.items() if v&1)
 def dep(B):
  piv={}
  for i,row in enumerate(B):
   x=mask(row);comb=1<<i
   while x:
    q=x.bit_length()-1
    if q not in piv:piv[q]=(x,comb);break
    a,b=piv[q];x^=a;comb^=b
   if not x:return comb,len(piv)
  return 0,len(piv)
 _,initial_mod2_lower=dep(B) # rank of first dependencies only, actual separate below
 def rank2(rows):
  piv={}
  for row in rows:
   x=mask(row)
   while x:
    p=x.bit_length()-1
    if p not in piv:piv[p]=x;break
    x^=piv[p]
  return len(piv)
 ir=rank2(B);trace=[];cap=''
 for step in range(DIV_CAP+1):
  comb,r=dep(B)
  if not comb:break
  if step==DIV_CAP:cap='division-cap';break
  ids=[];z=comb
  while z:
   q=z&-z;ids.append(q.bit_length()-1);z^=q
  total={}
  for i in ids:
   for j,v in B[i].items():total[j]=total.get(j,0)+v
  assert all(v%2==0 for v in total.values())
  new={j:v//2 for j,v in total.items() if v}
  if any(abs(v).bit_length()>BIT_CAP for v in new.values()):cap='bit-cap';break
  replace=ids[-1];B[replace]=new;trace.append([replace,ids])
 pins=[]
 for row in B:
  a=0;rhs=row.get(m,0)&1
  for j,v in row.items():
   if j<m and v&1:a^=gset[j]>>1;rhs^=(gset[j]^1)&1
  if a or rhs:pins.append((a,rhs))
 return pins,{'equations':len(eq),'mod65521_independent_lower':len(chosen),'initial_basis_mod2rank':ir,'final_basis_mod2rank':rank2(B),'basis_2saturated':not cap,'cap':cap,'divisions':len(trace),'chosen_hash':sha(chosen),'division_hash':sha(trace),'first_divisions':trace[:3],'new_nontrivial_equations':len(pins),'pin_hash':sha([(hex(a),b) for a,b in pins])}
def add_pins(norm,off,pins):
 E=[];bad=False
 for a,b in pins:
  for p,row,rhs in E:
   if (a>>p)&1:a^=row;b^=rhs
  if not a:
   if b:bad=True;break
   continue
  p=a.bit_length()-1;E.append((p,a,b))
 if bad:return norm,off,len(E),True
 norm=norm[:];off=off[:]
 for p,a,b in E:
  for i,x in enumerate(norm):
   if (x>>p)&1:norm[i]=x^a;off[i]^=b
 return norm,off,len(E),False

import numpy as np
from scipy.optimize import linprog
from scipy.sparse import csc_matrix
from fractions import Fraction as Fr
LP_CAP=12; DEN_CAPS=(10000,1000000); LP_TIME=10
def candidate_data(norm,off):
 g=[(a<<1)|(o^1) for a,o in zip(norm,off)];gs=sorted(set(g));idx={v:i for i,v in enumerate(gs)};typ=[idx[x] for x in g]
 freq=collections.Counter(typ);orig=collections.Counter(tuple(sorted(typ[v] for v in row)) for row in R)
 C=[]
 for i,x in enumerate(gs):
  for j in range(i,len(gs)):
   k=idx.get(x^gs[j])
   if k is not None and k>=j:C.append((i,j,k))
 C=sorted(C);assert set(orig)<=set(C);return gs,freq,orig,C
def solve_support(norm,off,name):
 gs,freq,orig,C=candidate_data(norm,off);Ntypes=len(gs);T=len(C);ci={t:i for i,t in enumerate(C)};n=[freq[i] for i in range(Ntypes)]
 row=[];col=[];val=[]
 for j,Tp in enumerate(C):
  for i,c in collections.Counter(Tp).items():row.append(i);col.append(j);val.append(c)
 Bmat=csc_matrix((val,(row,col)),shape=(Ntypes,T),dtype=float)
 pos={ci[t] for t in orig}; initial=len(pos); rec=[];allcert=[];status='cap'
 def primal_cert(res):
  for den in DEN_CAPS:
   x=[Fr(float(v)).limit_denominator(den) if abs(v)>1e-10 else Fr(0) for v in res.x]
   if any(v<0 for v in x):continue
   sums=[Fr(0)]*Ntypes
   for j,w in enumerate(x):
    if w:
     for i in C[j]:sums[i]+=w
   if sums==n:return x,den
  return None,None
 def dual_cert(res,weights):
  for den in DEN_CAPS:
   y=[Fr(float(-v)).limit_denominator(den) if abs(v)>1e-10 else Fr(0) for v in res.eqlin.marginals]
   if sum(y[i]*n[i] for i in range(Ntypes))!=0:continue
   if all(sum(y[i] for i in C[j])>=weights[j] for j in range(T)):return y,den
  return None,None
 for it in range(LP_CAP):
  if len(pos)==T:status='all-candidates-positive';break
  weights=np.array([int(j not in pos) for j in range(T)],dtype=int)
  start=time.monotonic()
  res=linprog(-weights.astype(float),A_eq=Bmat,b_eq=np.array(n,dtype=float),bounds=(0,None),method='highs',options={'time_limit':LP_TIME})
  rr={'iter':it,'status':int(res.status),'message':str(res.message)[:100],'elapsed':round(time.monotonic()-start,3),'numerical_max':float(-res.fun) if res.fun is not None else None}
  if not res.success:status='numerical-lp-failure';rec.append(rr);break
  x,den=primal_cert(res)
  if x is None:rr['primal_exact']=False;status='uncertified-primal';rec.append(rr);break
  w=sum(x[j] for j in range(T) if j not in pos);new={j for j,v in enumerate(x) if v>0 and j not in pos}
  cert={'kind':'primal','iter':it,'den':den,'entries':[[j,v.numerator,v.denominator] for j,v in enumerate(x) if v]}
  allcert.append(cert);rr.update({'primal_exact':True,'actual_positive_outside_weight':[w.numerator,w.denominator],'new':len(new),'primal_hash':sha(cert)})
  pos.update(new);rr['positive_lower']=len(pos)
  if not new:
   y,dn=dual_cert(res,weights)
   if y is not None:
    dc={'kind':'dual-zero','iter':it,'den':dn,'entries':[[i,v.numerator,v.denominator] for i,v in enumerate(y) if v]};allcert.append(dc)
    rr['dual_exact']=True;rr['dual_hash']=sha(dc);status='complete-positive-support'
   else:rr['dual_exact']=False;status='numeric-zero-no-exact-dual'
   rec.append(rr);break
  rec.append(rr)
 else:status='iteration-cap'
 S={C[j] for j in pos}
 pins,ss=sat(gs,S);norm2,off2,gain,bad=add_pins(norm,off,pins)
 if not bad:chart_check(norm2,off2)
 return {'state':name,'types':Ntypes,'candidates':T,'initial_positive':initial,'positive_lower':len(pos),'support_status':status,'steps':rec,'gs_hash':sha([hex(g) for g in gs]),'candidate_hash':sha(C),'count_hash':sha(n),'exact_certificates':allcert,'support_hash':sha(sorted(pos)),'saturation':ss,'pin_gain':gain,'contradiction':bad,'post_components':None if bad else components(norm2,off2)}
# Reproduce ORIGINAL-SATURATION-only prior final state, without any new LP effects.
chart_check(norm,off); g0,f0,o0,C0=candidate_data(norm,off); pins0,ss0=sat(g0,set(o0));n1,o1,gain,bad=add_pins(norm,off,pins0);assert gain==141 and not bad;chart_check(n1,o1)
g1,f1,orig1,C1=candidate_data(n1,o1);pins1,ss1=sat(g1,set(orig1));n2,o2,gain2,bad2=add_pins(n1,o1,pins1);assert gain2==0 and not bad2
out=[solve_support(norm,off,'original'),solve_support(n2,o2,'post-original-lattice')]
print(json.dumps(out,separators=(',',':')))
