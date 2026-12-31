from fractions import Fraction as F
from pathlib import Path
import itertools,json,math,random
from core import dot,det,row,mask,kernel
from actual import grid,true_catalogue
from weak import weak
D=Path(__file__).resolve().parent;C=itertools.combinations

def relations(P):
 Y=[[*p,F(1),dot(p,p)]for p in P]+[[F(0),F(0),F(0),F(0),F(1)]];Z=[row(y)for y in Y];ds=[F(z[next(i for i,x in enumerate(y)if x)],y[next(i for i,x in enumerate(y)if x)])for y,z in zip(Y,Z)];R=[]
 for k in range(2,7):
  for I in C(range(len(Y)),k):
   M=[Z[i]for i in I]
   w=[]
   for J in C(range(5),k-1):
    w=[(-1)**r*det([[M[i][j]for j in J]for i in range(k)if i!=r])for r in range(k)]
    if any(w):break
   if not any(w)or not all(w):continue
   if any(sum(w[i]*M[i][j]for i in range(k))for j in range(5)):continue
   w=[F(a)*ds[i]for a,i in zip(w,I)];g=sum(abs(x)for x in w);w=[x/g for x in w];assert all(sum(w[i]*Y[I[i]][j]for i in range(k))==0 for j in range(5))
   a=mask(I[i]for i in range(k)if w[i]>0);b=mask(I[i]for i in range(k)if w[i]<0);R.append((a,b,I,w))
 return Y,R

def basis(Y,I):
 A=[];J=[];p=[]
 for i in sorted(set(I)):
  v=list(Y[i])
  for u,j in zip(A,p):
   z=v[j];v=[a-z*b for a,b in zip(v,u)]
  j=next((k for k,x in enumerate(v)if x),None)
  if j is not None:
   z=v[j];v=[x/z for x in v];A.append(v);p.append(j);J.append(i)
   if len(J)==5:break
 return J

def inverse(M):
 n=len(M);A=[list(r)+[F(i==j)for j in range(n)]for i,r in enumerate(M)]
 for k in range(n):
  j=next(i for i in range(k,n)if A[i][k]);A[k],A[j]=A[j],A[k];z=A[k][k];A[k]=[x/z for x in A[k]]
  for i in range(n):
   if i==k:continue
   z=A[i][k];A[i]=[a-z*b for a,b in zip(A[i],A[k])]
 return [r[n:]for r in A]

def cert(P,Y,R,T):
 t=mask(T);J=set();rank=0;L={};chosen=[]
 for a,b,I,w in R:
  if not(((a&t)==a and not(b&t))or((b&t)==b and not(a&t))):continue
  U=J|set(I);B=basis(Y,U)
  if len(B)<=rank:continue
  J=U;rank=len(B);chosen.append(I)
  for i,x in zip(I,w):L[i]=L.get(i,F(0))+abs(x)
  if rank==5:break
 assert rank==5,(T,rank);assert all(x>0 for x in L.values())
 sig=[1 if t>>i&1 else -1 for i in range(len(Y))];Y1=[[sig[i]*x for x in r]for i,r in enumerate(Y)]
 assert all(sum(L[i]*Y1[i][j]for i in L)==0 for j in range(5))
 B=basis(Y1,J);M=[[Y1[i][j]for i in B]for j in range(5)];Q=inverse(M);assert all(sum(M[i][k]*Q[k][j]for k in range(5))==F(i==j)for i in range(5)for j in range(5))
 beta=max(sum(abs(x)for x in r)for r in Q);K=2*max(sum(abs(x)for x in p)for p in P)+3;s=sum(L.values());lam=min(L[i]for i in B);eps=min(F(1),1/(10*beta*K),lam/(4*beta*K*s));assert eps>0
 return {'T':list(T),'support':sorted(J),'weights':{str(i):str(v)for i,v in sorted(L.items())},'basis':B,'beta':str(beta),'K':str(K),'epsilon':str(eps),'circuits':[list(I)for I in chosen]}

def checkgp(P):
 return all(det([row([*P[i],F(1)])for i in I])for I in C(range(16),4))and all(det([row([*P[i],F(1),dot(P[i],P[i])])for i in I])for I in C(range(16),5))

def main():
 rng=random.Random(92615);out=[];FIVE=(0,3,5,6,13)
 for k,x,y in [(1,[-3,-1,1,3],[-3,-1,1,3]),(1,[-4,-2,1,3],[-3,-1,2,4]),(2,[-3,-1,1,4],[-2,0,1,5]),(3,[-3,-1,1,3],[-2,-1,1,2])]:
  P=grid(x,y,k);W,S,_,_=weak(P);assert FIVE in S;Y,R=relations(P);data=[cert(P,Y,R,T)for T in C(FIVE,3)];eps=min(F(a['epsilon'])for a in data);jitter=[]
  while True:
   Q=[[a+eps*F(rng.randint(-1000,1000),2000)for a in p]for p in P]
   if checkgp(Q):break
  T,test,literal=true_catalogue(Q,lambda p:dot(p,p),True);assert all(mask(I)not in T for I in C(FIVE,3));safe=sum(all(mask(J)not in T for J in C(I,3))for I in C(range(16),5));O={'kind':k,'x':x,'y':y,'base_weak_triples':len(W),'base_weak_safe_fives':len(S),'chosen_five':list(FIVE),'circuit_count':len(R),'epsilon_exact':str(eps),'epsilon_float':float(eps),'certificates':data,'perturbed_points':[[str(a)for a in p]for p in Q],'perturbed_strict_triples':len(T),'perturbed_safe_fives':safe,'perturb_gp4_checks':math.comb(16,4),'perturb_gp5_checks':math.comb(16,5),'perturbed_true_score_checks':test,'perturbed_direct_distance_checks':literal};out.append(O);print('STABLE',k,len(W),len(S),float(eps),len(R),len(T),safe,flush=True)
 (D/'stability.json').write_text(json.dumps({'controls':out},indent=2,sort_keys=True)+'\n')
if __name__=='__main__':main()
