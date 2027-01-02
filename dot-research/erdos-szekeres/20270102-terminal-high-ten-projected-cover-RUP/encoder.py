from itertools import combinations
import json,sys,time

def cnf(n,sign=True):
 cnt=0
 def new():
  nonlocal cnt
  cnt+=1
  return cnt
 V=list(range(n)); Ps=list(combinations(V,2)); Ts=list(combinations(V,3)); Qs=list(combinations(V,4)); Fs=list(combinations(V,5))
 H={p:new() for p in Ps}; C={p:new() for p in Ts}; Q0=[new() for _ in V];Q1=[new() for _ in V];Q2=[new() for _ in V];HT={p:new() for p in Ts}
 F=[];W={}
 def turns(a,b,c,z):
  return [[a,-b,z],[-a,b,-z],[-a,-b,-z],[a,b,-c],[-a,-b,c]]
 def signs(A):
  return [[x,-y,z] for x,y,z in combinations(A,3)]+[[-x,y,-z] for x,y,z in combinations(A,3)]
 for i,j,k in Ts:
  a,b,c=H[i,j],H[j,k],H[i,k];s=C[i,j,k];F+=turns(a,b,c,s)
  t=HT[i,j,k];F += [[-t,a],[-t,b],[t,-a,-b],[-t,Q2[k]]]
  F += [[-Q1[i],s]] # no cap2 from q1 (q2 no later)
 for i in V:
  L=[H[j,i] for j in range(i)]; T=[HT[j,k,i] for j,k in combinations(range(i),2)]
  F += [[-Q0[i],-a] for a in L]+[[Q0[i],*L],[-Q2[i],*T],[Q0[i],Q1[i],Q2[i]],[-Q0[i],-Q1[i]],[-Q0[i],-Q2[i]],[-Q1[i],-Q2[i]]]
  if i<n-1:F.append([-Q2[i]])
 for i,j,k,l in Qs:
  if sign:F+=signs([C[i,j,k],C[i,j,l],C[i,k,l],C[j,k,l]])
  F += [[C[i,j,k],C[j,k,l]]]
 for i,j,k,l,m in Fs:F += [[-C[i,j,k],-C[j,k,l],-C[k,l,m]]]
 for k in [1,2,3]:
  for S in combinations(V,k):W[S]=new()
 for i,j,k in Ts:F += [[-W[i,j,k],Q0[i]],[-W[i,j,k],-H[i,j]],[-W[i,j,k],-H[j,k]],[-W[i,j,k],-C[i,j,k]]]
 # Each singleton/pair may use one independent hypothetical outside low-H vertex z.
 # For singleton q0, requiring one feasible first-low point is a necessary overapproximation to two-low cap.
 for size in [1,2]:
  for S in combinations(V,size):
   u=S[0];w=W[S];Z=n;HZ=[new() for _ in V];CZ={p:new() for p in Ps};options=[]
   if size==1:options.append(Q2[u])
   else:
    i,j=S;D=new();F += [[-D,Q1[i]],[-D,-H[i,j]]];options.append(D)
   for g in range(u+1,n+1):
    if n==10 and g>n-3:continue
    a=new();options.append(a)
    order=V[:g]+[Z]+V[g:]
    def h(i,j):
     if i==Z:return -HZ[j]
     if j==Z:return HZ[i]
     return H[i,j]
    def c(i,j,k):
     if Z in (i,j,k):return CZ[tuple(t for t in (i,j,k) if t!=Z)]
     return C[i,j,k]
    def add(row):F.append([-a,*row])
    # no incoming H into low z from any earlier high vertex
    for i in range(g):add([-HZ[i]])
    if size==1:
     add([-Q2[u]]);add([-h(u,Z)])
     if n==10:
      for i,j in combinations(range(u),2):add([-Q0[u],-C[i,j,u]])
     else:
      for i,j,k in combinations(range(u),3):add([-Q0[u],-C[i,j,k],-C[j,k,u]])
    else:
     v=S[1];add([Q0[u]])
     if v<g:
      add([-h(u,v)]);add([-h(v,Z)]);add([-c(u,v,Z)])
     else:
      add([-h(u,Z)]);add([-h(Z,v)]);add([-c(u,Z,v)])
      if n==10:
       for i,j in combinations(range(u),2):add([-C[i,j,u]])
    for i,j,k in combinations(order,3):
     if Z not in (i,j,k):continue
     for row in turns(h(i,j),h(j,k),h(i,k),c(i,j,k)):add(row)
     if i!=Z:add([-Q1[i],c(i,j,k)])
    for i in range(g):add([-Q2[i]])
    for i,j,k,l in combinations(order,4):
     if Z not in (i,j,k,l):continue
     if sign:
      for row in signs([c(i,j,k),c(i,j,l),c(i,k,l),c(j,k,l)]):add(row)
     if i!=Z:add([c(i,j,k),c(j,k,l)])
     add([h(i,j),h(j,k),h(k,l),c(i,j,k),c(j,k,l)]) # no LM cap3
    for i,j,k,l,m in combinations(order,5):
     if Z in (i,j,k,l,m):add([-c(i,j,k),-c(j,k,l),-c(k,l,m)])
   F.append([-w,*options])
 for D in combinations(V,6):
  R=set(V)-set(D);F.append([v for S,v in W.items() if set(S)<=R])
 return cnt,F,H,C,Q0,Q1,Q2,W

if __name__=='__main__':
 n,F,*_=cnf(10)
 print('p cnf %d %d'%(n,len(F)))
 for row in F: print(' '.join(map(str,row))+' 0')
