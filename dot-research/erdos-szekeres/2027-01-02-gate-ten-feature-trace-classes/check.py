from itertools import combinations,combinations_with_replacement,permutations
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import hashlib,json,math
P=Path(__file__).resolve().parent;M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
W=[z for z in combinations_with_replacement(range(5),4)if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
def path(z):
 x,y=0,3;A=[(x,y)]
 for v in z:
  while y<3+v:y+=1;A.append((x,y))
  x+=1;A.append((x,y))
 while y<7:y+=1;A.append((x,y))
 return A
V=list(map(path,W));F=[(s,r)for s in range(1,8)for r in range(min(A[s][0]for A in V)+1,max(A[s][0]for A in V)+1)]
assert len(F)==10
bits=[sum(1<<f for f,(s,r)in enumerate(F)if A[s][0]>=r)for A in V];assert len(set(bits))==54
def gate(f):
 t=3+F[f][0];return max(0,min(2,(t-5)//2)),max(3,min(5,(t+1)//2))
def diff(a,b):return [g for g in range(10)if (bits[a]^bits[b])>>g&1]
def control(a,b,O):return next(g for g in O if (bits[a]^bits[b])>>g&1)
def ih(a,b,h,O):
 f=control(a,b,O);u,v=gate(f)
 return ((bits[b]>>f&1)-(bits[a]>>f&1))*(-1 if u<h<=v else 1)
def it(a,b,c,O):
 J=(a,b,c);K=sorted(J,key=lambda u:tuple(bits[u]>>x&1 for x in O))
 p=tuple(J.index(x)for x in K);sgn=(-1)**sum(p[i]>p[j]for i,j in ((0,1),(0,2),(1,2)))
 x,y,z=K;return sgn*(1 if control(x,y,O)<control(y,z,O)else -1)
Comm={(i,i+1)for i in range(9)if gate(i)==gate(i+1)}
assert Comm=={(0,1),(1,2),(2,3),(4,5),(5,6),(7,8),(8,9)}
for f,g in Comm:
 assert len({(u>>f&1,u>>g&1)for u in bits})==3
# Construct explicit noncommutation witnesses for every other pair.
non=[]
for f,g in combinations(range(10),2):
 if(f,g)in Comm:continue
 rest=[h for h in range(10)if h not in(f,g)];O=[f,g]+rest;U=[g,f]+rest
 t={(u>>f&1,u>>g&1)for u in bits}
 if len(t)==4:
  a=next(i for i,u in enumerate(bits)if(u>>f&1,u>>g&1)==(0,1))
  b=next(i for i,u in enumerate(bits)if(u>>f&1,u>>g&1)==(1,0))
  assert ih(a,b,0,O)==-ih(a,b,0,U);non.append((f,g,'IH',(a,b,0),O,U));continue
 if gate(f)!=gate(g):
  a=next(i for i,u in enumerate(bits)if(u>>f&1,u>>g&1)==(0,0))
  b=next(i for i,u in enumerate(bits)if(u>>f&1,u>>g&1)==(1,1))
  h=next(h for h in range(6)if ih(a,b,h,O)!=ih(a,b,h,U))
  non.append((f,g,'IH',(a,b,h),O,U));continue
 witness=None
 for a,b,c in combinations(range(54),3):
  if witness:break
  for x,y,z in permutations((a,b,c)):
   if witness:break
   for (u,v),(p,q) in [((x,y),(y,z)),((y,z),(x,y))]:
    A=diff(u,v);B=diff(p,q)
    if f not in A or g not in A or not(bits[u]>>f&1)<(bits[v]>>f&1):continue
    for h in range(f+1,g):
     if h not in B or not(bits[p]>>h&1)<(bits[q]>>h&1):continue
     E={(f,t)for t in A if t not in(f,g)}|{(h,f if t==g else t)for t in B if t!=h}
     if (f,h)in E and(h,f)in E:continue
     L=[];left=set(range(10))-{g}
     while left:
      c0=next((i for i in sorted(left)if not any(a in left and b==i for a,b in E)),None)
      if c0 is None:break
      L.append(c0);left.remove(c0)
      if c0==f:L.append(g)
     if left:continue
     U=L.copy();i=U.index(f);assert U[i+1]==g;U[i:i+2]=[g,f]
     if it(x,y,z,L)==it(x,y,z,U):continue
     witness=(f,g,'III',(x,y,z),L,U);break
    if witness:break
 assert witness is not None,(f,g)
 non.append(witness)
assert len(non)==38
print('all 38 noncommuting pairs explicit orientation-flip witnesses; triple cases',sum(r[2]=='III'for r in non),flush=True)
# Matching polynomial of disjoint paths of 4,3,3 vertices.
A=[1,3,1];B=[1,2]
def mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
p=mul(mul(A,B),B);assert p==[1,7,17,16,4]
count=sum((-1)**k*c*math.factorial(10-k)for k,c in enumerate(p));assert count==1696320
with TemporaryDirectory()as t:
 t=Path(t);q=t/'count';run(['g++','-O3','-std=c++17',str(P/'count.cpp'),'-o',str(q)],check=True);r=run([str(q)],capture_output=True,text=True,check=True);assert r.stdout.strip()=='3628800 1696320'
print('MATCH: 10! permutations, exactly',count,'trace classes, at most this many full physical chirotopes.')
