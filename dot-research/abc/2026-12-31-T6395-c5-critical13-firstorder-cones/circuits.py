# Independent homogeneous strict-feasibility oracle: minimal signed row circuits, using exact Gordan alternative.
import itertools,json,sys
from fractions import Fraction as F
from pathlib import Path
from core import row,dot,det,mask
D=Path(__file__).resolve().parent
C=itertools.combinations

def circuits(Y):
 out=[];N=len(Y)
 for k in range(2,7):
  for I in C(range(N),k):
   M=[Y[i]for i in I]
   w=[]
   for J in C(range(5),k-1):
    w=[(-1)**r*det([[M[i][j]for j in J]for i in range(k)if i!=r])for r in range(k)]
    if any(w):break
   if not any(w) or not all(w):continue
   if any(sum(w[i]*M[i][j]for i in range(k))for j in range(5)):continue
   A=mask(I[i]for i in range(k)if w[i]>0);B=mask(I[i]for i in range(k)if w[i]<0);out.append((A,B))
 return out

def verify(Y,k=3,lastplus=True,mixed_n=None):
 N=len(Y)-1;A=circuits(Y);S=[];e=1<<N
 for I in C(range(N),k):
  t=mask(I)
  if mixed_n is not None and not(I[0]<mixed_n<=I[-1]):continue
  w=t|(e if lastplus else 0)
  if not any(((a&w)==a and not(b&w))or((b&w)==b and not(a&w))for a,b in A):S.append(t)
 return sorted(S),len(A)

def main():
 S=json.loads((D/'input.json').read_text());P=[[F(a)for a in p]for p in S['P']];Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
 T,N=verify(Y,lastplus=False);assert T==sorted(S['T']);print('CORE',len(T),N,flush=True)
 L=json.loads((D/'limit.replay.json').read_text())
 for E in L['controls']:
  P=E['P'];V=E['V'];n=len(P);Y=[[*p,1,0]for p in P]+[[*v,0,-dot(v,v)]for v in V]+[[0,0,0,0,1]]
  T,N=verify(Y,mixed_n=n);assert T==E['mixed_triples'];R=E['checks'][0]['R'];Q=P+[[R*x for x in v]for v in V];Y=[[*p,1,dot(p,p)]for p in Q]+[[0,0,0,0,1]]
  T2,N2=verify(Y,lastplus=False);assert T2==E['checks'][0]['actual_catalogue'];print('MATCH',n,len(T),N,len(T2),N2,flush=True)
if __name__=='__main__':main()
