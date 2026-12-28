# Exact deterministic simultaneous coordinate subspace recognition on actual supported-test canonical relation banks.
import json,sys,itertools,collections
def ins(B,z,w=0):
 while z:
  k=z.bit_length()-1
  if k in B:a,b=B[k];z^=a;w^=b
  else:B[k]=(z,w);return True,z,w
 return False,0,w
def basis(vec):
 B={}
 for z in vec:ins(B,z)
 return [a for a,b in B.values()]
def bits(x):
 while x:
  b=x&-x;yield b.bit_length()-1;x^=b
def convert(z,B):
 w=0
 while z:
  k=z.bit_length()-1;assert k in B
  a,b=B[k];z^=a;w^=b
 return w
def simultaneous(S,t):
 current=[1<<i for i in range(t)];profiles=[0]*t
 for r,space in enumerate(S):
  T={}
  for i,z in enumerate(current):assert ins(T,z,1<<i)[0]
  assert len(T)==t
  sc=basis(convert(z,T)for z in space);groups={}
  for i,p in enumerate(profiles):groups[p]=groups.get(p,0)|(1<<i)
  chosen=[];np=[];dim=0
  for p,w in sorted(groups.items(),reverse=True):
   up=0
   for q,v in groups.items():
    if q&p==p:up|=v
   E={};L={}
   for z in sc:
    ok,v,u=ins(E,z&~up,z)
    if not ok:
     assert u&~up==0
     ok2,a,b=ins(L,u&w,u)
     if ok2:chosen.append(u);np.append(p|(1<<r));dim+=1
   # extend projection axes to all W_p
   for i in bits(w):
    if ins(L,1<<i,1<<i)[0]:chosen.append(1<<i);np.append(p)
  if dim!=len(sc):return {'compatible':False,'first_conflict_owner':r,'previous_profiles':len(groups),'new_rank':len(sc),'max_inner_rank':dim}
  assert len(chosen)==t and len(basis(chosen))==t
  new=[]
  for z in chosen:
   v=0
   for j in bits(z):v^=current[j]
   new.append(v)
  current=new;profiles=np
  # independent certificate each prior subspace is span of designated coordinate axes
  for j in range(r+1):
   B={}
   for v,p in zip(current,profiles):
    if p>>j&1:ins(B,v)
   assert len(B)==len(S[j])
   for v in S[j]:assert not ins(dict(B),v)[0]
 return {'compatible':True,'profiles':len(set(profiles))}
out=[]
for R in json.load(open(sys.argv[1])):
 rows=R['rows'];n=R['N'];mons=[0]+[1<<i for i in range(n)]+[(1<<i)|(1<<j)for i,j in itertools.combinations(range(n),2)];idx={m:i for i,m in enumerate(mons)};bank=[]
 def poly(ms):
  v=0
  for m in ms:v^=1<<idx[m]
  return v
 for r,c in enumerate(rows):
  b=[0]+[1<<i for i in c];bank.append((r,poly(b)))
  for i in range(n):bank.append((r,poly([m|(1<<i)for m in b])))
  for i,j in itertools.combinations(c,2):bank.append((r,poly([(1<<i)|(1<<j)])))
 B={};rels=[]
 for i,(r,v)in enumerate(bank):
  ok,z,w=ins(B,v>>1,1<<i)
  if not ok:rels.append(w)
 t=len(rels);U=[[0]*len(mons)for _ in rows]
 for h,w in enumerate(rels):
  for i in bits(w):
   r,v=bank[i]
   for k in bits(v):U[r][k]^=1<<h
 S=[basis(g)for g in U]
 records=[]
 for name,order in [('full_original',list(range(n))),('full_reverse',list(reversed(range(n))))]:
  v=simultaneous([S[i]for i in order],t);records.append({'order':name,**v})
 bad=[]
 for i in range(n):
  o=[j for j in range(n)if j!=i];v=simultaneous([S[j]for j in o],t)
  if v['compatible']:bad.append(i)
 q={'seed':R['seed'],'N':n,'relation_dimension':t,'owner_span_dims':[len(s)for s in S],'records':records,'single_owner_deletion_compatible':bad};out.append(q);print(q,flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'exact structural recognition on six native canonical all-relation owner spans; negative only this coordinate representation','records':out},indent=2)+'\n')
