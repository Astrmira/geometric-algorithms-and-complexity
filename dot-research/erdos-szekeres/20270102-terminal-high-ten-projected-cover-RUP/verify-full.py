import json
from pathlib import Path
from encoder import cnf
import hashlib
class Checker:
 def __init__(self,n,F):
  self.n=n;self.F=[];self.W=[[] for _ in range(2*n+1)];self.pos=[];self.units=[];self.empty=None
  for row in F:self.add(row)
 def ix(self,x):return x+self.n
 def add(self,row):
  # Set semantics only for propagation; preserve canonical row index.
  row=list(dict.fromkeys(row));j=len(self.F);self.F.append(row)
  if len(row)==0:self.empty=j;self.pos.append([0,0])
  elif len(row)==1:self.units.append((row[0],j));self.pos.append([0,0])
  else:self.pos.append([0,1]);self.W[self.ix(row[0])].append((j,0));self.W[self.ix(row[1])].append((j,1))
  return j
 def rup(self,row):
  A=[0]*(self.n+1);R=[-2]*(self.n+1);T=[]
  def val(l):return A[abs(l)]*(1 if l>0 else -1)
  def put(l,c):
   x=abs(l);v=1 if l>0 else -1
   if A[x]==-v:return False
   if not A[x]:A[x]=v;R[x]=c;T.append(l)
   return True
  def deps(init):
   stack=list(init);out=set()
   while stack:
    c=stack.pop()
    if c<0 or c in out:continue
    out.add(c)
    for l in self.F[c]:
     if val(l)<0:
      z=R[abs(l)]
      if z>=0 and z not in out:stack.append(z)
   return out
  if self.empty is not None:return {self.empty}
  for l in row:
   if not put(-l,-1):return set()
  for l,c in self.units:
   if not put(l,c):return deps([c,R[abs(l)]])
  k=0
  while k<len(T):
   false=-T[k];k+=1;W=self.W[self.ix(false)];j=0
   while j<len(W):
    c,side=W[j];row0=self.F[c];P=self.pos[c];assert row0[P[side]]==false
    other=row0[P[1-side]]
    if val(other)>0:j+=1;continue
    new=-1
    for a,l in enumerate(row0):
     if a!=P[0] and a!=P[1] and val(l)>=0:new=a;break
    if new>=0:
     P[side]=new;W[j]=W[-1];W.pop();self.W[self.ix(row0[new])].append((c,side));continue
    if val(other)<0:return deps([c])
    if not put(other,c):return deps([c,R[abs(other)]])
    j+=1
  return None
def parse_trace(T):
 A=[];d=0
 for l in T:
  s=l.split()
  if not s:continue
  if s[0]=='d':d+=1;continue
  x=list(map(int,s));assert x[-1]==0;A.append(x[:-1])
 return A,d
def verify_full(F,A,n,extract=True):
 C=Checker(n,F);B=len(F);deps=[]
 for i,row in enumerate(A):
  dep=C.rup(row);assert dep is not None,(i,row);assert all(j<B+i for j in dep)
  deps.append(dep);C.add(row)
 assert A[-1]==[]
 if not extract:return
 seen=set();roots=set();stack=[len(A)-1]
 while stack:
  k=stack.pop()
  if k in seen:continue
  seen.add(k)
  for j in deps[k]:
   if j<B:roots.add(j)
   else:stack.append(j-B)
 return sorted(roots),[A[k] for k in sorted(seen)]
def canonical(n,F):
 return hashlib.sha256(('p cnf %d %d\n'%(n,len(F))+''.join(' '.join(map(str,row))+' 0\n' for row in F)).encode()).hexdigest()

if __name__=='__main__':
 T=json.loads(Path(__file__).with_name('full-trace.json').read_text())
 n,F,*_=cnf(10);A,d=parse_trace(T);R,B=verify_full(F,A,n)
 verify_full([F[i] for i in R],B,n,False)
 C=json.loads(Path(__file__).with_name('core.json').read_text())
 assert canonical(n,F)==C['sha256'] and R==C['coreRows'] and B==C['coreAdds']
 print(json.dumps({'fullRUP':len(A),'ignoredDeletions':d,'coreRows':len(R),'coreRUP':len(B)},separators=(',',':')))
