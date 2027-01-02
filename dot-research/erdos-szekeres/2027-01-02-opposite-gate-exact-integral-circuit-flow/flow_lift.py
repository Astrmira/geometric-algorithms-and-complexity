from itertools import combinations,product
from collections import Counter,deque
def signs(C,n):
 I=dict(zip(combinations(range(n),3),C))
 assert len(I)==len(C)and set(C)=={-1,1}
 def chi(t):return I[tuple(sorted(t))]*(-1)**sum(t[i]>t[j]for i in range(3)for j in range(i+1,3))
 return chi
def terms(row):
 m,x,a,b,c,d,p,q=row
 assert type(m)==int and m>0 and len({x,a,b,c,d})==5 and 0<=p<3 and 0<=q<3 and p!=q
 return [((x,a,b),(x,c,d)),((x,a,c),(x,b,d)),((x,a,d),(x,b,c))]
def valid(chi,row):
 Z=terms(row);s=[chi(u)*chi(v)*(-1 if i==1 else 1)for i,(u,v)in enumerate(Z)]
 return s.count(s[row[-2]])==1
def cert(C,n,rows):
 ch=signs(C,n);F,G=Counter(),Counter()
 for r in rows:
  assert min(r[1:6])>=0 and max(r[1:6])<n and valid(ch,r)
  m,*z,p,q=r;T=terms(r)
  for t in T[p]:F[tuple(sorted(t))]+=m
  for t in T[q]:G[tuple(sorted(t))]+=m
 assert F==G and F
 return sum(F.values())
def substitute(row,v,a):
 m,*z,p,q=row
 return [m,*[a if i==v else i+(i>v)for i in z],p,q]
def residual(row,A):
 T=terms(row);p,q=row[-2:];R=Counter()
 for j,s in((p,1),(q,-1)):
  for t in T[j]:
   if A in t:R[tuple(sorted(i for i in t if i!=A))]+=s
 return {k:v for k,v in R.items()if v}
class Flow:
 def __init__(self):self.adj={};self.edge=[]
 def add(self,u,v,c):
  assert type(c)==int and c>=0 and u!=v
  a=len(self.edge);self.edge.extend([[v,c],[u,0]]);self.adj.setdefault(u,[]).append(a);self.adj.setdefault(v,[]).append(a+1);return a
 def flow(self,i):return self.edge[i^1][1]
 def solve(self,s,t):
  result=0
  while True:
   Q=deque([s]);prev={s:None}
   while Q and t not in prev:
    u=Q.popleft()
    for i in self.adj.get(u,[]):
     v,c=self.edge[i]
     if c>0 and v not in prev:prev[v]=(u,i);Q.append(v)
   if t not in prev:return result,tuple(prev)
   x=t;v=[]
   while x!=s:u,i=prev[x];v.append(i);x=u
   m=min(self.edge[i][1]for i in v);result+=m
   for i in v:self.edge[i][1]-=m;self.edge[i^1][1]+=m

def lift(parent,child,n,rows,v):
 # n = old total label count; split old v into A=v and B=v+1 in the new n+1 table.
 c0=signs(parent,n);c1=signs(child,n+1);cert(parent,n,rows);A=v;B=v+1
 K=[j for j in range(n+1)if j not in(A,B)];mp={a:i for a,i in zip(K,[i for i in range(n)if i!=v])};mp[A]=mp[B]=v
 for t in combinations(K,3):assert c1(t)==c0(tuple(mp[i]for i in t))
 unchanged=[];nonpivot=[];pivots=[];miss=[]
 for k,r in enumerate(rows):
  m,*t=r
  if v not in r[1:6]:
   z=substitute(r,v,A);assert valid(c1,z);unchanged.append((k,z));continue
  a=substitute(r,v,A);b=substitute(r,v,B);va,vb=valid(c1,a),valid(c1,b)
  if not va and not vb:miss.append(k);continue
  L=0 if vb else m;U=m if va else 0;assert L<=U
  D=residual(a,A);assert sum(D.values())==0
  if r[1]!=v:
   assert sorted(D.values())==[-1,1]
   e=next(k for k,z in D.items()if z==1);f=next(k for k,z in D.items()if z==-1)
   nonpivot.append((k,a,b,L,U,e,f))
  else:pivots.append((k,a,b,L,U,D))
 if miss:return None,{'uncovered_rows':miss,'case_count':0}
 transfers=[]
 for x in K:
  for a,b in combinations([i for i in K if i!=x],2):
   for p,q in((1,2),(2,1)):
    row=[1,x,a,b,A,B,p,q]
    if valid(c1,row):
     D=residual(row,A);assert sorted(D.values())==[-1,1]
     e=next(k for k,z in D.items()if z==1);f=next(k for k,z in D.items()if z==-1)
     transfers.append((row,e,f))
 checks=0;fail=[]
 for C in product(*(range(L,U+1)for k,a,b,L,U,D in pivots)):
  checks+=1;D=Counter();F=Flow();ep=[];et=[]
  for w,(k,a,b,L,U,R)in zip(C,pivots):
   for e,z in R.items():D[e]+=w*z
  for k,a,b,L,U,e,f in nonpivot:
   D[e]+=L;D[f]-=L;ep.append(F.add(e,f,U-L))
  assert sum(D.values())==0;need=sum(-z for z in D.values()if z<0)
  for row,e,f in transfers:et.append(F.add(e,f,need))
  for e,z in D.items():
   if z<0:F.add('S',e,-z)
   elif z>0:F.add(e,'T',z)
  got,cut=F.solve('S','T')
  if got!=need:
   fail.append({'pivot_allocation':list(C),'supply':need,'flow':got,'reachable_cut':[list(z)for z in cut if isinstance(z,tuple)]});continue
  out=[];idx=[]
  def row(k,a,b,w):
   m=a[0]
   if w:out.append([w,*a[1:]]);idx.append(k)
   if m-w:out.append([m-w,*b[1:]]);idx.append(k)
  for k,a in unchanged:out.append(a);idx.append(k)
  for w,(k,a,b,L,U,R)in zip(C,pivots):row(k,a,b,w)
  for i,(k,a,b,L,U,e,f)in zip(ep,nonpivot):
   w=L+F.flow(i);assert L<=w<=U;row(k,a,b,w)
  ec=[]
  for i,(r,e,f)in zip(et,transfers):
   w=F.flow(i)
   if w:out.append([w,*r[1:]]);idx.append(-1);ec.append((e,f,w))
  cert(child,n+1,out)
  R=Counter()
  for z,k in zip(out,idx):
   if k>=0:
    R[k]+=z[0];assert [*map(mp.get,z[1:6]),*z[6:]]==rows[k][1:]
  assert R==Counter({k:r[0]for k,r in enumerate(rows)})
  return {'rows':out,'old_indices':idx,'edges':ec,'case_count':checks}, {'nonpivot':len(nonpivot),'pivot':len(pivots),'transfer_pool':len(transfers),'supply':need}
 return None,{'nonpivot':len(nonpivot),'pivot':len(pivots),'transfer_pool':len(transfers),'case_count':checks,'cuts':fail}
