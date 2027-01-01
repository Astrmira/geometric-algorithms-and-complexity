from fractions import Fraction as F
from math import lcm
from pathlib import Path
from geometry import ext,add,ins,inc,side,child,verify,circle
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

def root_data():
 H=list(range(6));f=[];G=[0,0,1,1,2,2]
 for g in G:
  p=H[2*g];H=[i+(i>=p)for i in H];f=[i+(i>=p)for i in f]+[p]
 h=(2*H[4],2*H[0]+1,2*H[2]+1,2*H[5]+1,2*H[1],2*H[3]);A=[(0,1),(0,2),(1,2),(0,3),(1,3),(2,3)];R={};omit=[[]for i in range(4)]
 for z,(i,j)in zip(f,A):
  R[i,j]=2*z;R[j,i]=2*z+1
  for k in range(4):
   if k not in(i,j):omit[k].append(z)
 def rem(C,p):
  assert all(a<0 or a//2 not in p for a in C);return tuple(a-2*sum(b<a//2 for b in p)if a>=0 else a for a in C)
 K=[{}for _ in range(4)];T=[]
 for m in range(64):
  E=[h[i]for i in range(6)if m>>i&1]
  for j in range(1,16):
   J=[i for i in range(4)if j>>i&1];D={i:ext(E+[R[i,k]for k in J if k!=i],12)for i in J}
   if any(a is None for a in D.values()):continue
   assert len(E)+len(J)<=6;D={i:rem(a,omit[i])for i,a in D.items()}
   for i,a in D.items():K[i][a]=max(K[i].get(a,0),len(E)+len(J)-1)
   T.append((6-len(E),D))
 H0=[tuple(a-sum(x<a for x in omit[i])for a in H)for i in range(4)]
 return H,h,f,omit,K,H0,T,A

def profile(T,K,H):
 nodes=0;depth=0
 def walk(T,U,H,d):
  nonlocal nodes,depth
  nodes+=1;depth=max(depth,d);n=d+9
  if T is None:return 1,{C:1 for C,k in U}
  p,L,R=T;assert p<=H[0]or H[1]<p<=H[2]or H[3]<p<=H[4];Z=child(U,p,n);assert Z is not None;H1=tuple(i+(i>=p)for i in H);a,X=walk(L,Z[0],H1,d+1);b,Y=walk(R,Z[1],H1,d+1);M={};f=2*p
  for C,k in U:
   Q=inc(C,p);v=max(X[Q],Y[Q]);
   if side(Q,f):v=max(v,X[add(Q,f,n+1)]+Y[add(Q,f+1,n+1)])
   assert v<=6-k;M[C]=v
  return a+b,M
 n,M=walk(T,tuple(sorted(K.items())),tuple(H),0);return n,M,nodes,depth

def physical_four(trees,D):
 H,h,f,omit,K,H0,T,A=D;P=[0,1,3,6];C=[(20*x,x*x)for x in P];s=[F(P[i]+P[j],20)for i,j in A];assert s==sorted(s)and len(set(s))==6
 t=[F(2,25),F(9,100),F(3,20),F(4,25),F(1,4),F(3,10)];u=[2*x/(1-x*x)for x in t];V=[None]*12
 for z,y in zip(H,u):V[z]=y
 for z,y in zip(f,s):V[z]=y
 assert V==sorted(V)and len(set(V))==12;V0=[[x for j,x in enumerate(V)if j not in omit[i]]for i in range(4)]
 leaves=[]
 def walk(T,U,d,path,i):
  if T is None:leaves.append((i,path));return
  p,L,R=T;lo=U[p-1]if p else F(0);hi=U[p];t=(lo+hi)/2
  for k in range(3,10):
   if t not in [V[x]for x in omit[i]]:break
   t=lo+(hi-lo)/k
  assert lo<t<hi and t not in [V[x]for x in omit[i]];v=(t.denominator,t.numerator);U1=U[:p]+[t]+U[p:];walk(L,U1,d+1,path+[(d,(0,0))],i);walk(R,U1,d+1,path+[(d,v)],i)
 for i,T in enumerate(trees):walk(T,V0[i],0,[],i)
 depth=max(len(path)for _,path in leaves);O=[tuple((-1 if z&1 else 1)*v for v in circle(t[H.index(z//2)]))for z in h];den=lcm(*(v.denominator for a in O for v in a));HH=[tuple(int(den*v)for v in a)for a in O];M=max(abs(v)for a in HH+C+[u for _,path in leaves for _,u in path]for v in a);B=64*M*M+1
 Q=[tuple(B**depth*C[i][z]+sum(B**(depth-1-d)*v[z]for d,v in path)for z in range(2))for i,path in leaves];R=100*(M+max(abs(v)for a in Q for v in a))**2
 return[(R*x,R*y)for x,y in HH]+Q,C

def checked(lines):
 z=lines[0].split();assert z[:3]==['QUATERNARY','001122','MAX'];trees=[parse(s.split()[3])for s in lines[1:]];D=root_data();K,H0,T=D[4],D[5],D[6];Q=[profile(tree,K[i],H0[i])for i,tree in enumerate(trees)];assert sum(q[0]for q in Q)==int(z[3])==26
 for cap,E in T:assert sum(Q[i][1][c]for i,c in E.items())<=cap
 X,C=physical_four(trees,D);V=verify(X,True);assert V['convexity']==6 and V['points']==32
 return {'blocks':[q[0]for q in Q],'root_constraints_checked':len(T),'local_contexts':[len(k)for k in K],'local_nodes':[q[2]for q in Q],'local_depths':[q[3]for q in Q],'quotient_centers':C,'actual_coordinates_hex':[[hex(x),hex(y)]for x,y in X],'physical':V,'tree_strings':[s.split()[3]for s in lines[1:]]}
if __name__=='__main__':
 D=checked((P/'results.txt').read_text().splitlines());
 if '--make'in sys.argv:(P/'actual-stock.json').write_text(json.dumps(D,indent=2)+'\n')
 else:assert json.loads(json.dumps(D))==json.loads((P/'actual-stock.json').read_text())
 print('MATCH actual primitive quaternary',D['blocks'],D['root_constraints_checked'],D['local_contexts'],D['physical'],flush=True)
