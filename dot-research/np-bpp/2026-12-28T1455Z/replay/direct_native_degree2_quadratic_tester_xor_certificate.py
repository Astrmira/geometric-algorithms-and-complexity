# Allword-supported quadratic failure testers; exact GF2 span and nonlinear prefix atom identity.
import json,sys,itertools,collections
D=json.load(open(sys.argv[1]));out=[]
for R in D:
 rows=R['rows'];n=R['N'];mons=[0]+[1<<i for i in range(n)]+[(1<<i)|(1<<j) for i,j in itertools.combinations(range(n),2)];idx={m:i for i,m in enumerate(mons)};bank=[]
 def poly(ms):
  v=0
  for m in ms:v^=1<<idx[m]
  return v
 for r,c in enumerate(rows):
  b=[0]+[1<<i for i in c];bank.append((r,'parity',poly(b)))
  for i in range(n):bank.append((r,'parity_times_'+str(i),poly([m|(1<<i) for m in b])))
  for i,j in itertools.combinations(c,2):bank.append((r,'pair_'+str(i)+'_'+str(j),poly([(1<<i)|(1<<j)])))
 B={}
 for i,(r,typ,v) in enumerate(bank):
  z=1<<i
  while v:
   j=v.bit_length()-1
   if j in B:w,t=B[j];v^=w;z^=t
   else:B[j]=(v,z);break
 v=1;z=0
 while v:
  j=v.bit_length()-1
  if j not in B:break
  w,t=B[j];v^=w;z^=t
 rec={'seed':R['seed'],'N':n,'actual_allword_min_bad':R['allword_min_bad'],'degree2_bank_cols':len(bank),'rank':len(B),'status':'UNKNOWN'}
 if not v:
  T=[b for i,b in enumerate(bank) if z>>i&1];xx=0
  for r,typ,p in T:xx^=p
  assert xx==1;load=collections.Counter(r for r,typ,p in T);L=max(load.values());checks=0
  # Every quadratic tester is false on exact own row; verify entire XOR and prefix identity.
  for a in range(1<<n):
   def val(p):return sum(bool(p>>idx[m]&1) and (a&m)==m for m in mons)%2
   vs=[val(p) for r,t,p in T];assert sum(vs)%2==1
   for u,(r,typ,p) in zip(vs,T):assert not u or sum(a>>i&1 for i in rows[r])!=1
   cum=vs[0];atoms=0
   for u in vs[1:]:atoms+=cum*u;cum^=u
   assert sum(vs)-1==2*atoms
   cost=sum(sum(a>>i&1 for i in c)!=1 for c in rows);assert L*cost>=1;checks+=1
  rec.update(status='exact_GF2_quadratic_xor_NO_and_positive_prefix_cert',testers=len(T),max_owner_load=L,physical_Q_lower=f'1/{L}',allword_checks=checks,selected=[{'row':r,'type':t,'monomials':[m for m in mons if p>>idx[m]&1]} for r,t,p in T])
 out.append(rec);print({k:v for k,v in rec.items() if k!='selected'})
open(sys.argv[2],'w').write(json.dumps({'scope':'pure fixed direct native controls, quadratic testers allword; no general rank existence','records':out},indent=2)+'\n')
