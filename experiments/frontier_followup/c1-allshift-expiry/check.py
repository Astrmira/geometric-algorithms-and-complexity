from fractions import Fraction as F
from itertools import product
n=4;d=24*n;w=d.bit_length()
fmt=lambda x:format(x,'0%db'%w)
def code(p,q,u):
 z='0'*(p-1)+'1'+'1'*len(u)+'0'+u+fmt(q)
 assert len(z)<=d
 return z.ljust(d,'0')
pairs=[]
for a in range(n,2*n+1):
 for f in range(4*n,12*n+1):
  for r in range(2,n+1):
   p=d-a-f-2*r-1;q=f+3*r+1
   for uu in product('01',repeat=r):
    u=''.join(uu)
    pairs.append((a,f,r,p,q,u,code(p,q,u),code(q,p,u)))
M=len(pairs);Q=M+1;A=4*d
U=lambda x:((1-x*x)/(1+x*x),2*x/(1+x*x))
dot=lambda x,y:x[0]*y[0]+x[1]*y[1]
count=proj=0
for b in range(n,2*n+1):
 assert len({s[:d-b] for *_,s,t in pairs}|{'0'*(d-b)})==M+1
 assert len({t for *_,s,t in pairs}|{'0'*d})==M+1
 for j,(a,f,r,p,q,u,s,t) in enumerate(pairs,1):
  if b>a:continue
  I=[i for i in range(1,d) if not ('1' in s[:max(0,d-i-b)] or '1' in t[:i])]
  assert I==list(range(d-b-p+1,q))
  if b==a:assert len(I)==r-1
  c,R=(F(I[0]+I[-1],2),F(len(I),2)) if I else (d+2,F(1,4))
  T=(A*A+c*c-R*R)/(2*A*(1-F(1,8*Q*Q)))
  assert T>0
  for jj in [j-1,j,j+1]:
   if not 1<=jj<=M:continue
   for delta in [F(1,16),F(-1,16)]:
    gap=R*R-A*A-c*c+2*A*T*dot(U((jj+delta)/Q),U(F(j,Q)))
    assert gap!=0 and (gap>0)==(jj==j)
    count+=1
 for f in range(4*n,12*n+1):
  for r in range(2,n+1):
   e=f+5*r+2
   h=d-f-b
   target=[(s[:h],t[:e]) for a0,f0,r0,p,q,u,s,t in pairs if (a0,f0,r0)==(b,f,r)]
   X,Y=map(set,zip(*target))
   P={(s[:h],t[:e]) for a0,f0,r0,p,q,u,s,t in pairs if a0>=b and t[:e] in Y}
   assert len(X)==len(Y)==1<<r
   assert {(x,y) for x,y in P if x in X}==set(target)
   assert all('1' in x[:h-2*r-1] for x,y in P)
   proj+=1
print('PASS full pair count, nearest rational tag signs, projection and core witnesses:',M,count,proj)
