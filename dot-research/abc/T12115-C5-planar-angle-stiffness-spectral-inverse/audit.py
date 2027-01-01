import json,itertools as it,sys
from fractions import Fraction as F
def det(M):
 n=len(M);v=F(0)
 for p in it.permutations(range(n)):
  z=F(1)
  for i,j in enumerate(p):z*=M[i][j]
  v+=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))*z
 return v
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return [x-y for x,y in zip(a,b)]
def sg(x):return (x>0)-(x<0)
def audit(inp,out):
 P=[list(map(F,p)) for p in inp["P"]];T=inp["triangles"];n=len(P);E=sorted({tuple(sorted(z)) for t in T for z in it.combinations(t,2)})
 idx={e:i for i,e in enumerate(E)};x=list(map(F,out["x"]));aa=list(map(F,out["a"]));U=[list(map(F,u)) for u in out["U"]]
 assert sum(x)==0 and U[0]==[0,0]
 for k,(i,j) in enumerate(E):
  r=sub(P[j],P[i]);v=sub(U[j],U[i]);assert x[k]==dot(r,v)/dot(r,r)
 a=[F(0)]*len(E);alt=[F(0)]*len(E);checks=0
 for t in T:
  for v in t:
   i,j=sorted(set(t)-{v});r,s=sub(P[i],P[v]),sub(P[j],P[v]);dr,ds=sub(U[i],U[v]),sub(U[j],U[v]);z=cr(r,s);w=dot(r,s)
   z1=cr(dr,s)+cr(r,ds);w1=dot(dr,s)+dot(r,ds)
   a[idx[i,j]]+=-(w1*abs(z)-w*sg(z)*z1)/(dot(r,r)*dot(s,s))
   # cosine-law differentiation, using opposite side squared lengths.
   e=idx[i,j];f=idx[tuple(sorted((v,i)))];g=idx[tuple(sorted((v,j)))]
   A=dot(sub(P[i],P[j]),sub(P[i],P[j]));B=dot(r,r);C=dot(s,s)
   # cos angle = (B+C-A)/(2 sqrt(BC)); differentiate and divide by sin.
   alt[e]+=(2*A*x[e]-2*B*x[f]-2*C*x[g]+(B+C-A)*(x[f]+x[g]))/(2*abs(z))
   checks+=1
 assert a==aa==alt
 J=sorted({tuple(sorted((z[0],z[k]))) for z in [b["cell"] for b in inp["cells"]] for k in range(2,len(z)-1)})
 assert all(aa[idx[e]]==-(1+k%7) for k,e in enumerate(J))
 t=F(out["t"]);X=[[p[j]+t*u[j] for j in range(2)] for p,u in zip(P,U)];count=0
 for I in T:
  M=[[1,*X[i]] for i in I];ori=det(M);assert ori
  for j in set(range(n))-set(I):
   d=det([[1,*X[i],dot(X[i],X[i])] for i in (*I,j)])
   assert d*ori>0
   count+=1
 assert count==out["counts"]["exact_triangle_power_checks"]
 return {"n":n,"angle_positions":checks,"physical_edges":len(E),"artificial":len(J),"strict_circle_checks":count}
if __name__=="__main__":
 z=json.loads(sys.stdin.read());print(json.dumps(audit(z["in"],z["out"]),sort_keys=True))
