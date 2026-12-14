from itertools import combinations
import sys
from functools import lru_cache
V=range(16)
@lru_cache(None)
def pairs(t):
 return tuple((i,j,(1<<i)|(1<<j)) for i,j in combinations([i for i in V if t>>i&1],2))
ALL=65535
triples=[sum(1<<i for i in w) for w in combinations(V,3)]
fives=[sum(1<<i for i in w) for w in combinations(V,5)]
@lru_cache(None)
def subs(v):
 return tuple(sum(1<<i for i in w) for w in combinations([i for i in V if v>>i&1],3))
def init(T,G):
 piv={};ids={};X={}
 def bit(k):return 1<<ids.setdefault(k,len(ids)+1)
 def row(t,u):
  if (t,u) in X:return X[t,u]
  i,j,e=pairs(u)[0]
  r=bit((0,t,i))^bit((0,t,j))
  for a,b,f in pairs(t):
   r^=bit((1,min(e,f),max(e,f)))^int(i<a<j<b)
  X[t,u]=r
  return r
 def push(z,extra):
  while z>1:
   d=z.bit_length()
   r=piv.get(d) or extra.get(d)
   if not r:extra[d]=z;return True
   z^=r
  return z==0
 E={t:G|{e for a in T if not a&t for i,j,e in pairs(a)} for t in T}
 for t in T:
  for e in E[t]:
   if not e&t and not push(row(t,e),piv):return None
 def ok(t):
  more={}
  for e in sorted(G|{e for a in T if not a&t for i,j,e in pairs(a)}):
   if not e&t and not push(row(t,e),more):return False
  for a in T:
   if not a&t:
    for i,j,e in pairs(t):
     if e not in E[a] and not push(row(a,e),more):return False
  return True
 return ok
def facets(m,G):
 def con(w):
  if not w:return True
  v=w&-w
  while True:
   o=v
   for i,j,e in pairs(w):
    if e&v and e in G:v|=e
   if v==o:return v==w
 F=[]
 for v in range(3,m.bit_count()):
  for x in combinations([i for i in V if m>>i&1],v):
   a=sum(1<<i for i in x)
   if all(sum(e in G and bool((1<<k)&e) for i,j,e in pairs(a))==2 for k in x) and con(a) and con(m^a):F.append(a)
 if len(F)!=2+sum(e in G for i,j,e in pairs(m))-m.bit_count():return None
 return {t for a in F for t in subs(a) if sum(e in G for i,j,e in pairs(t))>=2}
def adm(t,S,G):
 es=[e for i,j,e in pairs(t)if e not in G]
 if not es:return True
 e=es[0]
 m=t^e
 for a in S:
  if a&e==e:m|=a^e
 if m.bit_count()>3:return False
 if m.bit_count()==3 and any(z not in G for i,j,z in pairs(m)):return False
 if m.bit_count()==2 and m not in G and any(a&m==m and (a^m)&~e for a in S):return False
 return True
def more(T,avail,C,G):
 C={m:s for m,s in C.items() if s<=avail and all((m&t).bit_count()!=2 or (m&t) in G for t in T)}
 targets=set(G)
 for i,j,e in pairs(ALL):
  if e not in G:
   n=sum(t^e for t in T if t&e==e)
   targets|={n|(1<<i),n|(1<<j)}
 extra=set()
 for x in sorted(targets):
  cc=[s for m,s in C.items() if m&x==x]
  if not cc:return None,None
  extra|=set.intersection(*cc)
 return C,extra
def main(H,T,C):
 G={e for i,j,e in pairs(ALL) if not H[i]>>j&1}
 T=T|{t for t in triples if sum((H[i]&t)==t for i in V)>=2}
 avail={t for t in triples if sum(e in G for i,j,e in pairs(t))>=2}
 assert T<=avail and len(G)==68
 C={m:s for m in C if (s:=facets(m,G))!=None}
 return rec(T,avail,C,G,'-')
def rec(T,avail,C,G,depth):

 while True:
  if not all(adm(t,T,G) for t in T):return 'overload'
  f=init(T,G)
  if f==None:return 'gf'
  avail={t for t in avail if t in T or (adm(t,T,G) and f(t))}
  C,new=more(T,avail,C,G)
  if C==None:return 'cell'
  opts=[]
  for v in fives:
   s=avail.intersection(subs(v))
   if not s:return 'empty',v
   if len(s)==1:new.update(s)
   if len(s)==2 and not T&s:opts.append((v,tuple(sorted(s))))
  if new<=T:
   if not opts or len(depth)>7:raise RuntimeError('unresolved')
   from collections import Counter
   pop=Counter(x for _,p in opts for x in p)
   v,opt=max(opts,key=lambda p:sum(pop[x] for x in p[1]))
   print(depth,'split',v,*opt,flush=True)
   for k,t in enumerate(opt):
    path=depth+str(k)
    r=rec(T|{t},avail,C,G,path)
    if r:print(path,r,flush=True)
   return None
  T|=new
if __name__=='__main__':
 rows=[open(x).read().splitlines() for x in sys.argv[1:4]]
 assert len(rows)==3 and len(set(map(len,rows)))==1
 for i,(g,t,c) in enumerate(zip(*rows)):
  print("graph",i+16)
  r=main(list(map(int,g.split()[1:])),set(map(int,t.split())),list(map(int,c.split())))
  if r:print("-",r)
