import itertools,json,sys
from collections import Counter
source=sys.argv[1] if len(sys.argv)>1 else 'graph_keep_release_fixed_20261228_result.json'
stocks=json.load(open(source))['details'];stats=Counter();first_conflict=None;first_strict=None;details=[]
for stock in stocks:
 rows=stock['rows'];m=stock['m'];n=3*m;rb=[tuple(r for r,R in enumerate(rows) if t in R) for t in range(n)];cols=[sum(1<<r for r in R[:2]) for R in rb];target=(1<<(2*m))-1
 exact=[z for z in range(1<<n) if all(sum((z>>t)&1 for t in R)==1 for R in rows)];chosen=0;local=Counter()
 for sel in itertools.product(*(rows[r] for r in range(2*m))):
  old=[0]*n
  for t in sel:old[t]+=1
  if any(sum(old[t] for t in R)!=2 for R in rows[2*m:]):continue
  chosen+=1;stats['baselines']+=1;base=0;groups=[];free=[];tieempty=[]
  for r in range(2*m,n):
   R=rows[r];full=[t for t in R if old[t]==2];half=sorted(t for t in R if old[t]==1)
   if full:
    assert len(full)==1 and not half;b=full[0];base^=1<<b;groups.append([(0,0,0)]+[(cols[b]^cols[t],(1<<b)^(1<<t),0) for t in R if t!=b])
   else:
    assert len(half)==2;b,a=half;empty=next(t for t in R if old[t]==0);base^=1<<b;free.append((cols[b]^cols[a],(1<<b)^(1<<a)));tieempty.append(empty);groups.append([(0,0,0),(cols[b]^cols[empty],(1<<b)^(1<<empty),1)])
  basis={}
  def reduce(v):
   proof=0
   for k,(b,p) in sorted(basis.items(),reverse=True):
    if (v>>k)&1:v^=b;proof^=p
   return v,proof
  for j,(v,w) in enumerate(free):
   u,p=reduce(v)
   if u:basis[u.bit_length()-1]=(u,p^(1<<j))
  rhs=target
  for t in range(n):
   if (base>>t)&1:rhs^=cols[t]
  qr=reduce(rhs)[0];stats['max_quotient_rank']=max(stats['max_quotient_rank'],2*m-len(basis))
  optreal=min((sum((z>>t)&1 for t in tieempty) for z in exact),default=None)
  for errors in (False,True):
   # state -> (cost, chosen physical XOR mask, actual AB error mask, number paid ties)
   states={0:(0,0,0,0)}
   for options in groups:
    nex={}
    for st,(co,x,e,paid) in states.items():
     for v,w,p in options:
      q=st^reduce(v)[0]; val=(co+p*(6 if errors else 1),x^w,e,paid+p)
      if q not in nex or val<nex[q]:nex[q]=val
    states=nex
   if errors:
    for r in range(2*m):
     nex=dict(states)
     for st,(co,x,e,paid) in states.items():
      q=st^reduce(1<<r)[0];val=(co+1,x,e^(1<<r),paid)
      if q not in nex or val<nex[q]:nex[q]=val
     states=nex
   if qr not in states:
    assert not errors and not exact;stats['noerror_quotient_unreachable']+=1;continue
   co,x,e,paid=states[qr]
   rr=rhs^e
   for t in range(n):
    if (x>>t)&1:rr^=cols[t]
   u,used=reduce(rr);assert u==0
   word=base^x
   for j,(v,w) in enumerate(free):
    if (used>>j)&1:word^=w
   cnt=[sum((word>>t)&1 for t in R) for R in rows];z=sum(a==3 for a in cnt[2*m:]);assert z<=paid
   assert all(a in (1,3) for a in cnt[2*m:]);assert word.bit_count()==m+2*z
   q0,q1,q2,q3=[cnt.count(k) for k in range(4)];assert q0+q2==e.bit_count() and -q0+q2+2*q3==6*z
   if not errors:
    assert all(a%2==1 for a in cnt) and q3==3*z
    if optreal is not None:
     assert paid<=optreal;stats['strict_lower_than_real']+=paid<optreal
     if paid<optreal and first_strict is None:first_strict=dict(stock_m=m,trial=stock['trial'],rows=rows,baseline=old,exact_targets=exact,base=base,paid=paid,z=z,odd_word=word,cnt=cnt,exact_opt=optreal)
    else:stats['reachable_without_exact']+=1
    if z>0 and first_conflict is None:first_conflict=dict(stock_m=m,trial=stock['trial'],rows=rows,baseline=old,exact_targets=exact,base=base,paid=paid,z=z,odd_word=word,cnt=cnt,exact_opt=optreal)
    stats['noerror_reachable']+=1;stats['noerror_invalid_canonical']+=z>0;stats['noerror_exact_backfill']+=z==0
   else:stats['error_relaxed_reachable']+=1;assert co==e.bit_count()+6*paid
   trim=word
   for _ in range(2*z):trim^=trim&-trim
   cc=[sum((trim>>t)&1 for t in R) for R in rows];D=sum(c%2==0 for c in cc);Q=sum(c!=1 for c in cc);assert trim.bit_count()==m and D<=e.bit_count()+6*z and 2*Q<=3*e.bit_count()+18*z
   key='witherror' if errors else 'noerror';stats[key+'_cost_max']=max(stats[key+'_cost_max'],co);stats[key+'_D_max']=max(stats[key+'_D_max'],D);stats[key+'_z_max']=max(stats[key+'_z_max'],z)
  if chosen>=20:break
 details.append(dict(m=m,trial=stock['trial'],baselines=chosen))
print(json.dumps(dict(stats=dict(stats),first_conflict=first_conflict,first_strict=first_strict,details=details),sort_keys=True,separators=(',',':')))
