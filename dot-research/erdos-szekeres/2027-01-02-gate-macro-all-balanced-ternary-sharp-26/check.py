from pathlib import Path
from itertools import product,combinations
import sys

from geometry import types,ext,inc,ins,child,add,side
from witness import parse
Ht={(m,b):h for m,b,h in types()}
def rem(C,p):
 def f(x):
  if x<0:return x
  assert x//2!=p
  return x-2 if x//2>p else x
 return tuple(f(x)for x in C)
def contexts(b,G):
 h=list(Ht[2,b]);F=[]
 for j,g in enumerate(G):
  p=1+2*g+j;h=[ins(x,p)for x in h];F.append(p)
 f,g,k=F;ray=[[-1,2*f,2*g],[2*f+1,-1,2*k],[2*g+1,2*k+1,-1]];omit=[k,g,f]
 D=[{}, {}, {}];Q=[[],[],[]];B=[]
 for e in range(64):
  E=[h[i]for i in range(6)if e>>i&1]
  for J in range(1,8):
   I=[i for i in range(3)if J>>i&1];C={}
   for i in I:
    R=E+[ray[i][j]for j in I if j!=i];z=ext(R,9)
    if z is None:break
    C[i]=rem(z,omit[i])
   if len(C)!=len(I):continue
   assert len(E)+len(I)<=6
   B.append((J,e))
   for i,c in C.items():
    D[i][c]=max(D[i].get(c,0),len(E)+len(I)-1)
    if len(I)>=2:Q[i].append((J,e,c))
 return [tuple(sorted(x.items()))for x in D],Q,B
def read(path):
 A=Path(path).read_text().splitlines();h=A[0].split();assert h[0]=='TYPE'
 b=int(h[1]);G=tuple(map(int,h[2]));base=int(h[4]);i=1;F=[];Q=[]
 for j in range(3):
  _,role,n=A[i].split();assert int(role)==j;n=int(n);Q.append([tuple(map(int,z.split()))for z in A[i+1:i+1+n]]);i+=n+1
  _,role,n=A[i].split();assert int(role)==j;n=int(n)
  F.append([(int(k),tuple(map(int,v)),s,b)for k,v,s in (z.split()for z in A[i+1:i+1+n])]);i+=n+1
 assert A[i].startswith('END')
 D,Q0,B=contexts(b,G);assert base==len(B)and Q==[[(j,e)for j,e,c in X]for X in Q0]
 return b,G,Q,F,(D,Q0,B),list(map(int,A[i].split()[1:]))
def check_witness(q,i,ctx):
 n,v,t,b=q;D,Q,B=ctx
 def walk(T,U,d):
  if T is None:return 1,{C:1 for C,k in U}
  p,L,R=T;assert 1<=p<d+8;Z=child(U,p,d+8);assert Z is not None
  a,X=walk(L,Z[0],d+1);b,Y=walk(R,Z[1],d+1);M={}
  for C,k in U:
   z=inc(C,p);u=max(X[z],Y[z])
   if side(z,2*p):u=max(u,X[add(z,2*p,d+9)]+Y[add(z,2*p+1,d+9)])
   assert u<=6-k;M[C]=u
  return a+b,M
 k,M=walk(parse(t),D[i],0);return k==n and tuple(M[c]for j,e,c in Q[i])==v
def pareto(A):
 D={}
 for x in A:
  n,v,s,b=x
  if v not in D or n>D[v][0]:D[v]=x
 A=sorted(D.values(),key=lambda x:(-x[0],sum(x[1]),x[1]))
 if not A:return A
 p=len(A[0][1]);bits=[[0]*7 for _ in range(p)]
 for i,q in enumerate(A):
  for j,c in enumerate(q[1]):bits[j][c]|=1<<i
 for v in bits:
  for k in range(1,7):v[k]|=v[k-1]
 R=[]
 for i,q in enumerate(A):
  B=(1<<i)-1
  for j,c in enumerate(q[1]):
   B&=bits[j][c]
   if not B:break
  if not B:R.append(q)
 return R
def join(F,Q):
 A,B,C=[sorted(X,key=lambda x:-x[0])for X in F]
 I=[{t:j for j,t in enumerate(X)}for X in Q];T=[]
 for J,e in sorted(set(sum(Q,[]))):T.append((J,tuple(I[i][J,e]if J>>i&1 else -1 for i in range(3)),6-e.bit_count()))
 AB=sorted([(i,j,k)for J,(i,j,z),k in T if J==3],key=lambda t:t[2]);AC=sorted([(i,z,k)for J,(i,j,z),k in T if J==5],key=lambda t:t[2]);BC=sorted([(j,z,k)for J,(i,j,z),k in T if J==6],key=lambda t:t[2]);ABC=sorted([(i,j,z,k)for J,(i,j,z),k in T if J==7],key=lambda t:t[3])
 bits=[[0]*7 for _ in Q[2]]
 for i,q in enumerate(C):
  for j,v in enumerate(q[1]):bits[j][v]|=1<<i
 for v in bits:
  for k in range(1,7):v[k]|=v[k-1]
 def comp(U,x):
  z=(1<<len(C))-1
  for i,j,k in U:
   v=k-x[1][i]
   if v<0:return 0
   z&=bits[j][v]
  return z
 aa=[comp(AC,x)for x in A];bb=[comp(BC,x)for x in B]
 best=0;W=None;N=0;P=0
 for i,x in enumerate(A):
  R=x[0]+B[0][0]+C[0][0]
  if R<=best:break
  for j,y in enumerate(B):
   if x[0]+y[0]+C[0][0]<=best:break
   N+=1
   if not all(x[1][a]+y[1][b]<=k for a,b,k in AB):continue
   P+=1;z=aa[i]&bb[j]
   if not z:continue
   for a,b,c,k in ABC:
    v=k-x[1][a]-y[1][b]
    if v<0:z=0;break
    z&=bits[c][v]
    if not z:break
   if not z:continue
   c=C[(z&-z).bit_length()-1];M=x[0]+y[0]+c[0]
   if M>best:
    best=M;W=x,y,c
 return best,W,{'pair_checks':N,'pair_compatible':P,'constraints':[len(AB),len(AC),len(BC),len(ABC)]}
from fractions import Fraction as Rat
from math import lcm
from geometry import circle,integer_ray,verify
import json,hashlib
P=Path(__file__).resolve().parent
def physical_three(trees,b,G):
 V=[Rat(i+1,20)for i in range(6)];h=list(Ht[2,b]);F=[]
 for j,g in enumerate(G):
  p=1+2*g+j;t=(V[p-1]+V[p])/2;V.insert(p,t);h=[ins(x,p)for x in h];F.append(p)
 s=[2*V[j]/(1-V[j]**2)for j in F]
 x=s[2]-s[1];y=s[1]-s[0];assert x>0 and y>0
 C=[(Rat(0),Rat(0)),(x,s[0]*x),(x+y,s[0]*x+s[2]*y)];d=lcm(*(v.denominator for p in C for v in p));C=[tuple(int(d*v)for v in p)for p in C]
 assert Rat(C[1][1]-C[0][1],C[1][0]-C[0][0])==s[0] and Rat(C[2][1]-C[0][1],C[2][0]-C[0][0])==s[1] and Rat(C[2][1]-C[1][1],C[2][0]-C[1][0])==s[2]
 A=[];omit=[F[2],F[1],F[0]]
 def walk(T,U,d,path,i):
  if T is None:A.append((i,path));return
  p,L,R=T;lo=U[p-1];t=(lo+U[p])/2
  if t==V[omit[i]]:t=(2*lo+U[p])/3
  assert 1<=p<len(U) and lo<t<U[p] and t!=V[omit[i]]
  v=integer_ray(t);U1=U[:p]+[t]+U[p:]
  walk(L,U1,d+1,path+[(d,(0,0))],i);walk(R,U1,d+1,path+[(d,v)],i)
 for i,T in enumerate(trees):
  p=omit[i];walk(T,V[:p]+V[p+1:],0,[],i)
 depth=max(len(path)for _,path in A)
 O=[tuple((-1 if r&1 else 1)*v for v in circle(V[r//2]))for r in h];den=lcm(*(v.denominator for a in O for v in a));HH=[tuple(int(den*v)for v in a)for a in O]
 M=max(abs(v)for a in HH+C+[u for _,path in A for d,u in path]for v in a);B=64*M*M+1
 Q=[tuple(B**depth*C[i][z]+sum(B**(depth-1-d)*v[z]for d,v in path)for z in range(2))for i,path in A];R0=100*(M+max(abs(v)for a in Q for v in a))**2
 return[(R0*x,R0*y)for x,y in HH]+Q,C,depth


def macro_control():
 from geometry import orient,cross
 from functools import lru_cache
 H0=[(10000,0),(5000,8660),(-5000,8660),(-10000,0),(-5000,-8660),(5000,-8660)]
 A=H0+[(4192,6010),(4207,5989),(-6077,-1241),(-6074,-1252),(2495,-4516),(2513,-4523)]
 N=len(A);Q=list(range(6,N));d=(A[0][0]-A[3][0],A[0][1]-A[3][1])
 assert Q==sorted(Q,key=lambda i:cross(A[i],d))
 def module(S):
  return all(len({orient(A[i],A[j],A[k])for k in S})==1 for i,j in combinations([i for i in range(N)if i not in S],2))
 assert all(module({i,i+1})for i in(6,8,10))and not module(set(Q))
 @lru_cache(None)
 def binary(l,r):
  if r-l==1:return True
  if (l,r)!=(6,N)and not module(set(range(l,r))):return False
  return any(binary(l,m)and binary(m,r)for m in range(l+1,r))
 assert not binary(6,N)
 def mask(i,j):
  S=[k for k in range(6)if orient(A[i],A[j],A[k])<0];assert 3 in S and 0 not in S and S==list(range(S[0],S[-1]+1))
  return S[0]-1,S[-1]
 for i,(a,b)in enumerate(combinations((6,8,10),2)):
  assert all(mask(u,v)==(i,i+3)for u,v in product(range(a,a+2),range(b,b+2)))
 M={mask(i,j)for i,j in combinations(Q,2)}
 assert (1,5)in M and (2,4)in M and any(a<=c and b>d for a,b in M for c,d in M)
 assert verify(A,False)=={'points':12,'triples':220,'convexity':6,'inner_pairs':15}
 return {'actual_integer_stock':A,'root_clusters':[[6,7],[8,9],[10,11]],'masks':[list(x)for x in sorted(M)],'proper_binary_tree_exists':False,'root_uniform':False,'physical':verify(A,False)}
def read_multi(f):
 A=Path(f).read_text().splitlines();T=[];i=0
 while i<len(A)and A[i].startswith('CASE'):
  _,b,G,B,n=A[i].split();assert B=='BASE';T.append((int(b),tuple(map(int,G)),int(n)));i+=1
 R={}
 for k,(b,G,base)in enumerate(T):
  F=[];Q=[]
  for j in range(3):
   _,x,n=A[i].split();assert int(x)==3*k+j;n=int(n);Q.append([tuple(map(int,z.split()))for z in A[i+1:i+1+n]]);i+=n+1
   _,x,n=A[i].split();assert int(x)==3*k+j;n=int(n);F.append([(int(a),tuple(map(int,v)),s,b)for a,v,s in(z.split()for z in A[i+1:i+1+n])]);i+=n+1
  D,Q0,B=contexts(b,G);assert len(B)==base and Q==[[(j,e)for j,e,c in X]for X in Q0]
  R[G]=(b,Q,F,(D,Q0,B))
 assert A[i].startswith('END')
 return R,list(map(int,A[i].split()[1:]))
PATTERNS=['000','001','002','011','111']
def names():
 return [P/f'es-ternary-mixed{b}-multi.txt'for b in(12,18)]+[P/f'es-ternary-mixed{b}-{g}-single.txt'for b in(10,20)for g in PATTERNS]
def main(verify_witnesses=True):
 ALL={};B={};O=[];total=0;phys=[]
 for f in names():
  R,C=read_multi(f);O.append({'file':f.name,'native':C,'patterns':[''.join(map(str,G))for G in R]})
  for G,(b,Q,F,ctx)in R.items():
   assert (b,G)not in B
   if verify_witnesses:assert all(check_witness(w,i,ctx)for i,X in enumerate(F)for w in X)
   total+=sum(map(len,F));z,W,c=join(F,Q);assert z==26
   n=[w[0]for w in W];X,C0,depth=physical_three([parse(w[2])for w in W],b,G);V=verify(X,False)
   assert V=={'points':32,'triples':4960,'convexity':6,'inner_pairs':325}
   ranges=[range(6+sum(n[:i]),6+sum(n[:i+1]))for i in range(3)]
   from geometry import orient
   for no,(i,j)in enumerate(combinations(range(3),2)):
    g=G[no];assert all(tuple(h for h in range(6)if orient(X[a],X[z],X[h])<0)==tuple(range(g+1,g+4))for a,z in product(ranges[i],ranges[j]))
   phys.append({'H_type':b,'pattern':G,'physical':V,'cluster_counts':n,'tree_strings':[w[2]for w in W],'triangle_centers':C0,'binary_depth':depth,'actual_integer_coordinates_hex':[[hex(x),hex(y)]for x,y in X]})
   B[b,G]={'H_type':b,'pattern':G,'front_counts':[len(X)for X in F],'maximum':26,'join':c,'winner':W}
   if G not in ALL:ALL[G]=(Q,[[],[],[]])
   else:assert ALL[G][0]==Q
   for i,X in enumerate(F):ALL[G][1][i]+=X
   print('verified raw',b,G,sum(map(len,F)),'physical max26',flush=True)
 assert len(B)==20
 pooled=[]
 for G,(Q,F)in sorted(ALL.items()):
  A=[pareto(X)for X in F];z,W,c=join(A,Q);z0,W0,c0=join(F,Q);assert z==z0==26
  pooled.append({'pattern':G,'pooled_fronts':[len(X)for X in A],'unpruned_fronts':[len(X)for X in F],'pooled_max':z,'pooled_winner':W,'pooled_join':c,'unpruned_join':c0,'raw_query_labels':Q})
  print('MATCH pooled/unpruned',G,z,[len(X)for X in A],c,c0,flush=True)
 return {'native_runs':O,'cases':[B[k]for k in sorted(B)],'physical':phys,'pooled':pooled,'local_witnesses':total}
if __name__=='__main__':
 if '--make'not in sys.argv:
  for f,v in json.loads((P/'manifest.json').read_text())['files'].items():
   z=(P/f).read_bytes();assert len(z)==v['bytes']and hashlib.sha256(z).hexdigest()==v['sha256'],f
 R=main('--skip-witnesses'not in sys.argv)
 if '--make'in sys.argv:(P/'result.json').write_text(json.dumps(R,separators=(',',':'))+'\n')
 else:assert json.loads(json.dumps(R))==json.loads((P/'result.json').read_text())
 print('MATCH 20 true physical sharp witnesses and all balanced repeated macro-root cases',R['local_witnesses'],flush=True)
