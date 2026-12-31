"""Complete physical affine Radon catalogue: true ordinary traces and all deletion guards."""
from pathlib import Path
import itertools as I,json,collections
from core import dot,mask,det
D=Path(__file__).parent
C=I.combinations

def subs(m):
    s=m
    while True:
        yield s
        if not s:return
        s=(s-1)&m

def dependencies(V):
    # All affine minimal circuits on raw rows (works for degenerate rank).
    r=len(V[0]);n=len(V);out=[]
    for k in range(2,min(r+1,n)+1):
        for ix in C(range(n),k):
            M=[V[i]for i in ix];w=None
            for J in C(range(r),k-1):
                a=[(-1)**j*det([[M[i][l]for l in J]for i in range(k)if i!=j])for j in range(k)]
                if any(a):w=a;break
            if w is None or not all(w):continue
            if any(sum(w[i]*M[i][j]for i in range(k))for j in range(r)):continue
            out.append((ix,w))
    return out

def affine_catalogue(P):
    W=[[*p,1]for p in P];out=set();C0=dependencies(W);zero=0
    for ix,w in C0:
        a=mask(i for i,v in zip(ix,w)if v>0);b=mask(i for i,v in zip(ix,w)if v<0)
        assert a and b and sum(w)==0
        z=sum(v*dot(P[i],P[i])for i,v in zip(ix,w))
        if z>=0:
            assert a.bit_count()>=2;out.add((a,b))
        if z<=0:
            assert b.bit_count()>=2;out.add((b,a))
        zero+=z==0
    return out,len(C0),zero

def homogeneous(P):
    n=len(P);e=1<<n;Y=[[*p,1,dot(p,p)]for p in P]+[[0]*(len(P[0])+1)+[1]]
    H=dependencies(Y);out=set()
    for ix,w in H:
        a=mask(i for i,v in zip(ix,w)if v>0);b=mask(i for i,v in zip(ix,w)if v<0)
        if not a&e:out.add((a,b&~e))
        if not b&e:out.add((b,a&~e))
    return out,len(H)

def subblock(X,C0):
    a,b=X
    return next(((u,v)for u in subs(a)if u for v in subs(b)if v and (u,v)in C0),None)

def direct_rays(P):
    # Independent raw score arrangement enumeration, negative squared coefficient pole.
    n=len(P);d=len(P[0]);r=d+2;e=1<<n;M=e-1;N=2*e-1
    Z=[[*p,1,dot(p,p)]for p in P]+[[0]*(d+1)+[1]]
    assert any(det([Z[i]for i in ix])for ix in C(range(n+1),r))
    Q=[0]*e;checks=0;rays=0
    for ix in C(range(n+1),r-1):
        A=[Z[i]for i in ix];w=[(-1)**j*det([[x[k]for k in range(r)if k!=j]for x in A])for j in range(r)]
        if not any(w):continue
        h=[dot(w,x)for x in Z];checks+=len(h);rays+=1
        a=mask(i for i,v in enumerate(h)if v>0);b=mask(i for i,v in enumerate(h)if v<0)
        for u,v in ((a,b),(b,a)):
            if u&e:continue
            for s in subs(M&~(u|v)):Q[u|s]|=u|v
    return [z==N for z in Q],checks,rays

def blocked_table(A,n):
    M=(1<<n)-1;B=bytearray(M+1);cnt=0
    for a,b in sorted(A):
        assert a&b==0 and a and b
        for m in subs(M&~(a|b)):B[a|m]=1;cnt+=1
    return B,cnt

def minimal(T,B):
    E=sorted({q for a,q in B if a&T==a and q&T==0},key=lambda x:(x.bit_count(),x));R=[]
    for q in E:
        if not any(z&q==z for z in R):R.append(q)
    return tuple(R)

def main():
    Total=collections.Counter();out=[]
    for bank in json.load(open(D/'banks.json')):
        # Our collinear/planar controls lie in coordinate subspaces; discard only identically
        # constant coordinates. Their squared-distance score restrictions are exact.
        P0=bank['P'];k=[j for j in range(3)if len(set(p[j]for p in P0))>1]
        P=[[p[j]for j in k]for p in P0];n=len(P);d=len(P[0]);N=(1<<n)-1
        A,na,z=affine_catalogue(P);H,nh=homogeneous(P);ar,ca=blocked_table(A,n);hr,ch=blocked_table(H,n)
        truth,sc,nr=direct_rays(P);assert ar==hr and all(bool(ar[t])!=truth[t]for t in range(1<<n))
        assert truth[0] and truth[N]
        # Strong independent certificate containment proves entire 3^n space of joint
        # (target,disjoint-deletion) masks, even without literal exponential enumeration.
        htoa=[];atoh=[]
        for a,b in sorted(H):
            q=subblock((a,b),A);assert q is not None
            htoa.append([[a,b],list(q)])
        for a,b in sorted(A):
            q=subblock((a,b),H);assert q is not None
            atoh.append([[a,b],list(q)])
        stat=collections.Counter(physical_affine_circuits=na,zero_height_circuits=z,physical_directed_blockers=len(A),homogeneous_circuits=nh,homogeneous_directed_blockers=len(H),certificate_containments=len(A)+len(H),all_target_masks=len(truth),joint_target_deletion_pairs_proved=3**n,phys_score_comparisons=sc,phys_rays=nr,physical_conformal_assignments=ca,homogeneous_conformal_assignments=ch)
        G=collections.Counter();counts=collections.Counter();sample=[]
        # Explicit minimal guard antichains checked from both independent catalogues.
        cutoff=n if n<=10 else 4
        for T in range(1<<n):
            if T.bit_count()>cutoff:continue
            a=minimal(T,A);b=minimal(T,H);assert a==b
            assert bool(a)==bool(ar[T]);stat['minimal_antichains_checked']+=1
            if not a:continue
            assert all(1<=q.bit_count()<=d for q in a)
            for q in a:G[T.bit_count(),q.bit_count()]+=1
            if n<=10 or T.bit_count()==3 and (T%19==0):
                # Literally check every outside deletion via independent full score truth
                # catalogue and every guard core. Use monotone supertrace closure.
                O=[i for i in range(n)if not T>>i&1];e=1<<len(O)
                real=bytearray(e)
                for x in range(e):real[x]=truth[T|mask(i for j,i in enumerate(O)if x>>j&1)]
                for j in range(len(O)):
                    for x in range(e):
                        if x>>j&1:real[x]|=real[x^(1<<j)]
                gs=[mask(j for j,i in enumerate(O)if q>>i&1)for q in a]
                for x in range(e):assert bool(real[x])==all(x&g for g in gs)
                stat['literal_joint_deletion_masks']+=e
                if len(sample)<12:sample.append(dict(T=T,guards=a,minimum_delete=min(x.bit_count()for x,r in enumerate(real)if r)))
        for t,s in enumerate(truth):
            if s:counts[t.bit_count()]+=1
        print(bank['name'],dict(stat),flush=True);Total.update(stat)
        out.append(dict(name=bank['name'],dimension=d,labels=n,stats=dict(stat),true_by_size=sorted(counts.items()),guard_size_hist=[[list(x),v]for x,v in sorted(G.items())],examples=sample,physical_blockers=sorted(A),homogeneous_to_physical=htoa,physical_to_homogeneous=atoh))
    print('TOTAL',dict(Total),flush=True)
    (D/'replay.json').write_text(json.dumps(dict(total=dict(Total),controls=out),separators=(',',':'),sort_keys=True)+'\n')
if __name__=='__main__':main()
