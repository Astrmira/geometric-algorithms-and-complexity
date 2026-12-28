import json,itertools,sys
input=json.load(open(sys.argv[1]));prior=json.load(open(sys.argv[2]))
def guided(inp,prior,boxcap=20,nodecap=5000):
 n=inp['n'];rows=inp['rows'];cs=[[0,0] for _ in range(n)]
 for row in rows:
  for v,s in row:cs[v][s]+=1
 gauge=[int(a>=b) for a,b in cs]
 roots=[];child=[];horn=[];negative=[]
 for row in rows:
  p=[v for v,s in row if s==gauge[v]];m=[v for v,s in row if s!=gauge[v]]
  if len(p)==3:roots.append(p)
  elif len(p)==2:child.append(m+p)
  elif len(p)==1:horn.append(m+p)
  else:negative.append(m)
 sizes=[3]*len(roots)+[2]*len(child);keys=[(i,j) for i,s in enumerate(sizes) for j in range(1,s)];ids={x:i+1 for i,x in enumerate(keys)};M=1+len(keys);pairs={}
 for i,k in enumerate(keys):
  for l in keys[i+1:]:
   if k[0]!=l[0]:pairs[ids[k],ids[l]]=M;M+=1
 assert M==prior['M']
 def vec(point):
  a=[ids[i,j] for i,j in enumerate(point) if j];w=1
  for x in a:w|=1<<x
  for x,y in itertools.combinations(a,2):w|=1<<pairs[x,y]
  return w
 basis={};innov=[]
 def add(v,p=None,q=None,bi=None):
  while v:
   j=v.bit_length()-1
   if j not in basis:
    basis[j]=v
    if p is not None:innov.append({'p':p,'q':q,'index':j,'box':bi})
    return True
   v^=basis[j]
  return False
 for a in prior['innovations']:assert add(vec(a['point']))
 assert len(basis)==prior['rank']
 def closure(A,wantproof=False):
  x=[0]*n;why=[None]*n
  def add0(v,g,m,parents):
   if x[v]:return False
   x[v]=1;why[v]=(g,m,parents);return True
  for g,t in enumerate(roots):
   for m,v in enumerate(t):
    if A[g]>>m&1:add0(v,g,m,[])
  while True:
   change=False
   for i,(a,b,c) in enumerate(child):
    g=len(roots)+i
    if x[a]:
     for m,v in enumerate((b,c)):
      if A[g]>>m&1:change=add0(v,g,m,[a]) or change
   for a,b,c in horn:
    if x[a] and x[b]:change=add0(c,None,None,[a,b]) or change
   if not change:break
  conflicts=[r for r in negative if all(x[v] for v in r)];q=len(conflicts)
  if all(v&(v-1)==0 for v in A):
   assert q==sum(all(x[v]!=int(s==gauge[v]) for v,s in r) for r in rows)
  if not wantproof or not q:return q,{}
  fixed=set();seen=set()
  def back(v):
   if v in seen:return
   seen.add(v);g,m,parents=why[v]
   if g is not None:fixed.add((g,m))
   for u in parents:back(u)
  for v in conflicts[0]:back(v)
  return q,sorted(fixed)
 def find_in_box(poly,A):
  choices=[[j for j in range(s) if A[i]>>j&1] for i,s in enumerate(sizes)]
  base=[z[0] for z in choices];active=[ids[i,j] for i,j in enumerate(base) if j]
  N=len(keys)+1
  # active dot linear and all pair terms
  val=(poly&vec(base)).bit_count()&1
  if val:return base
  moves=[]
  def coeff(i,j):
   if not i or not j:return 0
   a,b=sorted((i,j));k=pairs.get((a,b),-1)
   return 0 if k<0 else (poly>>k)&1
  for i,z in enumerate(choices):
   old=ids.get((i,base[i]),0)
   for j in z[1:]:
    new=ids.get((i,j),0)
    eff=((poly>>old)&1 if old else 0)^((poly>>new)&1 if new else 0)
    for a in active:
     if a!=old:eff^=coeff(a,old)^coeff(a,new)
    if eff:
     v=base[:];v[i]=j;assert (poly&vec(v)).bit_count()&1;return v
    moves.append((i,j,old,new))
  for (i,j,a,b),(k,l,c,e) in itertools.combinations(moves,2):
   if i==k:continue
   if coeff(a,c)^coeff(a,e)^coeff(b,c)^coeff(b,e):
    v=base[:];v[i]=j;v[k]=l;assert (poly&vec(v)).bit_count()&1;return v
  return None
 def search(poly):
  stack=[[(1<<s)-1 for s in sizes]];nodes=0
  while stack and nodes<nodecap:
   A=stack.pop();nodes+=1
   # Upper oracle cheap, then check quadratic support inside box.
   q,ops=closure(A,True)
   if not q:continue
   p=find_in_box(poly,A)
   if p is None:continue
   if all(A[g]==(1<<m) for g,m in ops):
    q,ops2=closure([1<<m for m in p],True);assert q>0;assert (poly&vec(p)).bit_count()&1
    return p,q,nodes
   g,m=next((g,m) for g,m in ops if A[g]!=(1<<m))
   a=A[:];b=A[:];a[g]=1<<m;b[g]&=~(1<<m);stack.append(b);stack.append(a)
  return None,None,nodes
 traces=[];seen_proved=set();tested=0;unknown=0
 for bi in range(boxcap):
  found=False
  for free in range(M):
   if free in basis:continue
   p=1<<free
   for j,v in sorted(basis.items()):
    if (p&v).bit_count()&1:p|=1<<j
   if p in seen_proved:continue
   pt,q,nodes=search(p);tested+=1
   if pt is None:
    if nodes>=nodecap:unknown+=1
    else:seen_proved.add(p)
    continue
   q,ops=closure([1<<m for m in pt],True)
   fixed=dict(ops);base=pt[:];freeg=[i for i in range(len(sizes)) if i not in fixed]
   choices=[(i,x) for i in freeg for x in range(sizes[i]) if x!=base[i]]
   before=len(basis);ev=0
   for edits in itertools.chain([()],((x,) for x in choices),((x,y) for x,y in itertools.combinations(choices,2) if x[0]!=y[0])):
    z=base[:]
    for i,m in edits:z[i]=m
    q0,_=closure([1<<j for j in z],False);assert q0>0
    add(vec(z),z,q0,bi);ev+=1
    if len(basis)==M:break
   assert len(basis)>before
   traces.append({'box':bi,'before':before,'after':len(basis),'nodes':nodes,'fixed':sorted(fixed.items()),'evaluations':ev})
   found=True;print('seed',seed if False else inp['seed'],'box',bi,'rank',len(basis),'of',M,'nodes',nodes,'evals',ev, file=sys.stderr,flush=True)
   break
  if not found or len(basis)==M:break
  if unknown>10:break
 return {'seed':inp['seed'],'M':M,'initialRank':prior['rank'],'rank':len(basis),'fullRank':len(basis)==M,'boxcap':boxcap,'nodecap':nodecap,'tests':tested,'unknown':unknown,'traces':traces,'innovations':innov}
out=[guided(s,p) for s,p in zip(input['src'],prior)]
json.dump(out,sys.stdout,separators=(',',':'))
