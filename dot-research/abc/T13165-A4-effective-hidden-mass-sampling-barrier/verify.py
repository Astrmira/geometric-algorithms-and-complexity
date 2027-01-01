"""Exact rational Chernoff certificates for effective hidden mass."""
import json
R=[[100,148,25,846468],[120,268,47,870752],[150,760,143,912978],[170,2046,400,939432],[180,3982,794,953200],[190,9618,1955,967953],[200,38463,7970,983305],[205,140567,29382,990420]]
checks=0;rows=[]
def ck(x):
    global checks
    assert x
    checks+=1
for a,m,k,q in R:
    d=1000; N=m-2; Q=1000000; X=m*q
    ck(0<a<d and k*d>a*N and k<N)
    G=X*X-(6*k+1)*X*Q+6*k*(k+1)*Q*Q
    ck(2*X>(6*k+1)*Q and G>0 and q<Q)
    num=(a*N)**k*((d-a)*N)**(N-k)
    den=(d*k)**k*(d*(N-k))**(N-k)
    ck(G*den>m*(m-1)*Q*Q*num)
    rows.append([f"{a}/{d}",str(m),str(k),f"{q}/{Q}",f"{Q-q}/{Q*(m-1)}"])
print(json.dumps(dict(checks=checks,rows=rows),sort_keys=True))
