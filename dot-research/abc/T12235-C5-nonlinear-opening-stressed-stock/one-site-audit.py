import itertools as it,json
from math import isqrt,comb
N=53;k=20;u=8;v=3;p=2000000001877;z=917882173228;I=291952981509;rr=894884707973
assert p%2 and all(p%d for d in range(3,isqrt(p)+1,2))
assert pow(z,N,p)==1 and z!=1 and I*I%p==p-1
inv=lambda x:pow(int(x)%p,-1,p)
Z=[pow(z,j,p) for j in range(N)]
A=3*inv(5)%p;B=4*inv(5)%p
C=[(A*(Z[t]+Z[-t%N])*inv(2)%p,A*(Z[t]-Z[-t%N])*inv(2*I)%p,B*(Z[k*t%N]+Z[-k*t%N])*inv(2)%p,B*(Z[k*t%N]-Z[-k*t%N])*inv(2*I)%p) for t in range(N)]
dot=lambda a,b:sum(x*y for x,y in zip(a,b))%p
sub=lambda a,b:tuple((x-y)%p for x,y in zip(a,b))
G1=dot(sub(C[u],C[0]),sub(C[u],C[0]));G2=dot(sub(C[v],C[0]),sub(C[v],C[0]));G12=dot(sub(C[u],C[0]),sub(C[v],C[0]));G=(G1*G2-G12*G12)%p
s=(G1*G2-G12*G2)*inv(2*G)%p;t=(G1*G2-G12*G1)*inv(2*G)%p;al=[(1-s-t)%p,s,t]
T=[(j,(j+u)%N,(j+v)%N) for j in range(N)]+[((j+u+v)%N,(j+v)%N,(j+u)%N) for j in range(N)]
P=[tuple(sum(a*C[i][k] for a,i in zip(al,t))%p for k in range(4)) for t in T]
rho2=dot(P[0],P[0]);assert rr*rr%p==rho2
assert all(dot(x,x)==rho2 for x in P)
def d3(a,b,c):
 return (a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]))%p
def orth(rows):
 return tuple((-1)**j*d3(*[r[:j]+r[j+1:] for r in rows])%p for j in range(4))
W=[orth([C[i] for i in t]) for t in T]
for j,(w,t) in enumerate(zip(W,T)):
 assert any(w) and dot(w,w) and dot(w,P[j])==0 and all(dot(w,C[i])==0 for i in t)
S=[[] for _ in C]
for j,t in enumerate(T):
 for role,i in enumerate(t):S[i].append((j,role))
anchors={i:sorted(j for j,r in A if j not in (0,N))[:4] for i,A in enumerate(S)}
assert all(len(x)==4 and not ({0,N}&set(x)) for x in anchors.values())
# Explicit rational-parameter exact sphere moves.
q=inv(1000);pole0=[v*inv(5854142)%p for v in [5851561,142721,99179,2581]]
assert dot(pole0,pole0)==1
pole=tuple(rr*v%p for v in pole0)
out=[]
for j in (0,N):
 w=W[j];w2=dot(w,w);eta=w2*inv(rho2)%p;D=(1+eta*q*q)%p;assert D
 pp=tuple(((1-eta*q*q)*x+2*q*y)*inv(D)%p for x,y in zip(P[j],w))
 assert dot(pp,pp)==rho2 and pp!=P[j]
 delta=-2*w2*q*q*inv(D)%p;assert delta
 Q=P[:];Q[j]=pp
 total=0;contacts=0
 for i,A in enumerate(S):
  for l,role in A:
   rr0=(dot(C[i],Q[l])-rho2)%p
   if l in anchors[i]:assert not rr0
   if l==j:assert rr0==delta;contacts+=1
   else:assert not rr0
   if l not in anchors[i]:total+=(1 if l<N else -1)*al[role]*rr0
 assert contacts==3 and total%p==delta*(1 if j<N else -1)%p
 checks=0
 # certify all four-subsets affected by this one site; unaffected were checked in parent packet
 Deltas=[sub(P[i],pp) for i in range(2*N) if i!=j]
 targetp=sub(pole,pp);targetm=sub(tuple(-x%p for x in pole),pp)
 for B in it.combinations(Deltas,3):
  n=orth(B);assert dot(n,targetp) and dot(n,targetm)
  checks+=2
 assert checks==2*comb(105,3)
 out.append({"site":j,"w2_mod":w2,"cap_residual_mod":delta,"stress_residual_mod":total%p,"contacts_removed":contacts,"affected_gp_checks":checks})
print(json.dumps({"p":p,"seed_rho2":rho2,"alpha":al,"one_site_kernel_lines":len(W),"anchor_ball_count":len(anchors),"rational_parameter":"1/1000","actual_displacement_bound":"1/250","moves":out},sort_keys=True))
