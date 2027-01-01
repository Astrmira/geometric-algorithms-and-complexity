import json,random,itertools,bisect,math
from fractions import Fraction as F

def n2(v):return sum(x*x for x in v)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def geo(R):
    A=[F(0)]
    while A[-1]<R:A.append(min(R,2*A[-1]+1))
    return A
def run():
    rng=random.Random(60319)
    stats={k:0 for k in ('banks','scale_checks','residuals','queries','explicit_codes','default_codes','interior_codes','score_checks','matching_checks','mismatch_checks','interior_checks','scan_outcomes','exact_reads')}
    zeta=F(1,4); c=F(1)
    for q in (1,2):
      for b in (2,3,4):
        l=math.lcm(*(q+b+m for m in range(b+1)))
        h=F(1,2**l)
        B=[F(1,2**(2*q*l//(q+b+m))) for m in range(b+1)]
        for m in range(b+1):
          assert B[m]**(q+b+m)==h**(2*q);stats['scale_checks']+=1
          if m>=1:
            assert B[m]**m<=B[1];assert B[m]**(-(b-m))<=B[1]**(-(b-1))
            assert B[0]**(-b)>B[m]**(-(b-m));stats['scale_checks']+=3
        # The exact identities above use common h. Use smaller dyadic finite
        # scales for geometry controls (not simulations of the grid tail).
        B=[F(1,2**math.ceil(96/(q+b+m))) for m in range(b+1)]
        h=F(1,2**18)
        for R in (F(3),F(7)):
          T=[R*x for x in B];Tmax=max(T[1:])
          assert Tmax<zeta/2
          A=geo(R)
          patterns=list(itertools.product((-1,0,1),repeat=b))
          points=[]
          for s in patterns:
            J=[i for i in range(b) if s[i]];m=len(J)
            for typ in range(4):
              e=[F(rng.randrange(-4,5),8) for i in range(b)]
              for j in J:
                if typ==0:t=F(0)
                elif typ==1:t=T[m]*F(rng.randrange(0,17),16*max(m,1))
                elif typ==2:t=Tmax
                else:t=T[m]*F(rng.randrange(1,9),8)
                e[j]=s[j]*(1-t)
              points.append(tuple(e))
          for _ in range(24):
            points.append(tuple(F(rng.randrange(-64,65),64) for i in range(b)))
          stats['banks']+=1;stats['residuals']+=len(points)
          centers={};encoded=[]
          for e in points:
            signs=tuple((1 if x>=0 else -1) if 1-abs(x)<=Tmax else 0 for x in e)
            J=[i for i in range(b) if signs[i]];I=[i for i in range(b) if not signs[i]];m=len(J)
            t=[1-signs[j]*e[j] for j in J]
            if m==0:
              a=();eta=B[0];kind='inner';key=(signs,a)
            elif sum(t)>T[m]:
              encoded.append(('default',signs,(),None,None));stats['default_codes']+=1;continue
            else:
              a=tuple(A[min(len(A)-2,bisect.bisect_right(A,tj/B[m])-1)] for tj in t)
              eta=B[m]*(1+sum(a));kind='face';key=(signs,a)
              assert all(B[m]*aj<=tj<=B[m]*(2*aj+1) for aj,tj in zip(a,t))
            v=tuple(e[i] for i in I);bucket=centers.setdefault(key,[])
            u=next((x for x in bucket if n2(sub(v,x))<=eta),None)
            if u is None:u=v;bucket.append(u)
            assert n2(sub(v,u))<=eta
            encoded.append((kind,signs,a,u,eta));stats['explicit_codes' if kind=='face' else 'interior_codes']+=1
          projected=[sum((h*rng.randrange(-8,9))**2 for _ in range(q)) for e in points]
          for s in patterns:
            J=[i for i in range(b) if s[i]];I=[i for i in range(b) if not s[i]];m=len(J)
            ds={j:F(rng.randrange(2,9),4) for j in J}
            v=tuple(s[j]*(1+ds[j]) if s[j] else F(rng.randrange(-6,7),8) for j in range(b))
            minscore=sum(d*d for d in ds.values())
            true=[]
            for e in points:
              xi=n2(sub(e,v))-minscore
              assert xi==sum(2*ds[j]*(1-s[j]*e[j])+(1-s[j]*e[j])**2 for j in J)+sum((e[j]-v[j])**2 for j in I)
              true.append(xi)
            for interior in (False,True):
              if not interior and m==0:continue
              low=[];stats['queries']+=1
              for xi,(kind,signs,a,u,eta) in zip(true,encoded):
                if m==0:
                  if kind=='inner':
                    L=max(0,n2(sub(v,u))/2-eta);assert xi<=4*L+6*B[0];stats['interior_checks']+=1
                  else:L=zeta*zeta/4;stats['mismatch_checks']+=1
                elif kind=='face' and signs==s:
                  L=sum(2*ds[j]*B[m]*aj+(B[m]*aj)**2 for j,aj in zip(J,a))+max(0,n2(sub(tuple(v[i] for i in I),u))/2-eta)
                  assert xi<=(6*b+24)*(L+B[m]);stats['matching_checks']+=1
                else:L=c*T[m];stats['mismatch_checks']+=1
                assert 0<=L<=xi;low.append(L);stats['score_checks']+=1
              score=[p+x for p,x in zip(projected,true)]
              lowers=[p+x for p,x in zip(projected,low)]
              order=sorted(range(len(points)),key=lambda i:(lowers[i],i))
              for k in (1,3):
                actual=sorted((x,i) for i,x in enumerate(score))[:k]
                held=[];reads=0
                for i in order:
                  if len(held)==k and lowers[i]>held[-1][0]:break
                  bisect.insort(held,(score[i],i));held=held[:k];reads+=1
                assert held==actual
                assert reads==sum(x<=actual[-1][0] for x in lowers)
                stats['scan_outcomes']+=1;stats['exact_reads']+=reads
    print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
