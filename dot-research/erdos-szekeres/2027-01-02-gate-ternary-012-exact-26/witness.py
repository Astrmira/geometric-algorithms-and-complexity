from fractions import Fraction as F
from itertools import combinations
from math import lcm
from pathlib import Path
from geometry import ext,add,ins,inc,side,child,physical,verify,circle,integer_ray
import json,sys
P=Path(__file__).resolve().parent

def parse(s):
 j=0
 def walk():
  nonlocal j
  a=s[j];j+=1
  if a=='.':return None
  return(ord(a)-65,walk(),walk())
 T=walk();assert j==len(s);return T

def root_data(G=(0,1,2),cup=True):
 H=list(range(6));V=[F(i+1,20)for i in range(6)];f=[]
 for g in G:
  p=H[2*g];t=(V[p-1]+V[p])/2 if p else V[p]/2;V.insert(p,t);H=[i+(i>=p)for i in H];f=[i+(i>=p)for i in f]+[p]
 h=(2*H[4],2*H[0]+1,2*H[2]+1,2*H[5]+1,2*H[1],2*H[3]);f01,f02,f12=(f[0],f[1],f[2])if cup else(f[2],f[1],f[0]);R=[[-1,2*f01,2*f02],[2*f01+1,-1,2*f12],[2*f02+1,2*f12+1,-1]];omit=(f12,f02,f01)
 def rem(C,p):
  assert all(a<0 or a//2!=p for a in C);return tuple(a-2 if a>=0 and a//2>p else a for a in C)
 K=[{}for _ in range(3)];T=[]
 for m in range(64):
  E=[h[i]for i in range(6)if m>>i&1]
  for j in range(1,8):
   J=[i for i in range(3)if j>>i&1];D={i:ext(E+[R[i][k]for k in J if k!=i],9)for i in J}
   if any(a is None for a in D.values()):continue
   assert len(E)+len(J)<=6
   D={i:rem(a,omit[i])for i,a in D.items()}
   for i,a in D.items():K[i][a]=max(K[i].get(a,0),len(E)+len(J)-1)
   T.append((6-len(E),D))
 H0=[tuple(a-(a>omit[i])for a in H)for i in range(3)];V0=[V[:p]+V[p+1:]for p in omit]
 return V,H,h,f,omit,K,H0,V0,T

def profile(tree,K,H):
 nodes=0;depth=0
 def walk(T,U,H,d):
  nonlocal nodes,depth
  nodes+=1;depth=max(depth,d);n=d+8
  if T is None:return 1,{C:1 for C,k in U}
  p,L,R=T;assert p<=H[0]or H[1]<p<=H[2]or H[3]<p<=H[4];Z=child(U,p,n);assert Z is not None;H1=tuple(i+(i>=p)for i in H);a,X=walk(L,Z[0],H1,d+1);b,Y=walk(R,Z[1],H1,d+1);M={};f=2*p
  for C,k in U:
   Q=inc(C,p);z=max(X[Q],Y[Q]);
   if side(Q,f):z=max(z,X[add(Q,f,n+1)]+Y[add(Q,f+1,n+1)])
   assert z<=6-k;M[C]=z
  return a+b,M
 n,M=walk(tree,tuple(sorted(K.items())),tuple(H),0);return n,M,nodes,depth

def physical_three(trees,D,cup=True):
 V,H,h,f,omit,K,H0,V0,T=D;s=[2*V[j]/(1-V[j]**2)for j in f]
 if not cup:s=s[::-1]
 x=abs(s[2]-s[1]);y=abs(s[1]-s[0]);C=[(F(0),F(0)),(x,s[0]*x),(x+y,s[0]*x+s[2]*y)];d=lcm(*(v.denominator for p in C for v in p));C=[tuple(int(d*v)for v in p)for p in C]
 assert F(C[1][1]-C[0][1],C[1][0]-C[0][0])==s[0] and F(C[2][1]-C[0][1],C[2][0]-C[0][0])==s[1] and F(C[2][1]-C[1][1],C[2][0]-C[1][0])==s[2]
 A=[];rec=[]
 def walk(T,U,d,path,i):
  if T is None:A.append((i,path));return
  p,L,R=T;lo=U[p-1]if p else F(0);t=(lo+U[p])/2
  if t==V[omit[i]]:t=(2*lo+U[p])/3
  assert lo<t<U[p]and t!=V[omit[i]];v=integer_ray(t);U1=U[:p]+[t]+U[p:];rec.append((i,d,p,t));walk(L,U1,d+1,path+[(d,(0,0))],i);walk(R,U1,d+1,path+[(d,v)],i)
 for i,T in enumerate(trees):walk(T,V0[i],0,[],i)
 depth=max(len(path)for _,path in A)
 O=[tuple((-1 if r&1 else 1)*v for v in circle(V[r//2]))for r in h];den=lcm(*(v.denominator for a in O for v in a));HH=[tuple(int(den*v)for v in a)for a in O]
 M=max(abs(v)for a in HH+C+[u for _,path in A for d,u in path]for v in a);B=64*M*M+1
 Q=[tuple(B**depth*C[i][z]+sum(B**(depth-1-d)*v[z]for d,v in path)for z in range(2))for i,path in A];R0=100*(M+max(abs(v)for a in Q for v in a))**2
 return[(R0*x,R0*y)for x,y in HH]+Q,C,depth

if __name__=='__main__':
 A=(P/'results.txt').read_text().splitlines();z=A[0].split();assert z[1]=='012'and z[2]=='1'and z[3]=='MAX';trees=[parse(s.split()[3])for s in A[1:]];D=root_data();K,H0,T=D[5],D[6],D[8];Q=[profile(tree,K[i],H0[i])for i,tree in enumerate(trees)];assert [q[0]for q in Q]==[13,11,2]and sum(q[0]for q in Q)==int(z[4])==26
 for cap,E in T:assert sum(Q[i][1][c]for i,c in E.items())<=cap
 X,C,depth=physical_three(trees,D);V=verify(X,True);assert V['convexity']==6 and V['points']==32
 J={'blocks':[q[0]for q in Q],'root_constraints_checked':len(T),'local_contexts':[len(K0)for K0 in K],'local_nodes':[q[2]for q in Q],'local_depths':[q[3]for q in Q],'triangle_centers':C,'actual_coordinates_hex':[[hex(x),hex(y)]for x,y in X],'physical':V,'tree_strings':[s.split()[3]for s in A[1:]]}
 if '--make'in sys.argv:(P/'actual-stock.json').write_text(json.dumps(J,indent=2)+'\n')
 else:assert json.loads(json.dumps(J))==json.loads((P/'actual-stock.json').read_text())
 print('MATCH ternary root exact actual',J['blocks'],J['root_constraints_checked'],J['local_contexts'],J['local_depths'],V,flush=True)
