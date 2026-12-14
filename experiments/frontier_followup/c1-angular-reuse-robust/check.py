from fractions import Fraction as F
from random import Random
from collections import Counter,defaultdict
R=Random(448)
def pw(m):return [1<<i for i in range(m.bit_length())]
cnt=[0]*8
for m in [6,12,25,44]:
    for run in range(3):
        r=[0]+(list(range(1,m+1)) if run==0 else sorted(R.sample(range(1,6*m),m)))
        D=min(r[i]-r[i-1] for i in range(2,m+1));M=r[-1];C=2*M
        gain=F(D*D,M);delta=gain/C
        # Embed a rational circle in the first two coordinates.
        P=defaultdict(list)
        for a in range(5):
            for i in range(1,m+1):
                if R.random()<(a+1)/5:
                    for j in range(1+R.randrange(3)):
                        t=F(a-2,3)+delta*R.randrange(301)/600
                        P[a,i].append(C*(1-t*t)/(1+t*t))
        for a in range(5):
            allvals=[x for (w,i),V in P.items() if w==a for x in V]
            if allvals:assert max(allvals)-min(allvals)<=gain
        for side in (0,1):
            def idx(i):return m+1-i if side else i
            parts=defaultdict(list);pay=Counter()
            for (a,i0),V in P.items():
                i=idx(i0)
                for d in pw(i-1):
                    g=max([e for e in range(1,d+1) if (a,idx(i-e)) in P]+[0])
                    b=max(pw(max(1,g)));q=d//b;p=((i-1)//b)*b+1
                    if q>=4:pay[a,q]+=q*len(V)
                    for x in V:parts[d,q,p].append((i,x,g,P[a,idx(i-g)] if g else [x]))
            for (a,q),s in pay.items():
                assert s<=8*m*max(len(V) for (w,i),V in P.items() if w==a)
                cnt[7]+=1
            for Q in [-5,0,M*M+1]+[r[z]*r[z+1] for z in range(1,m)]:
                f=[None]+[F(r[idx(i)]**2+Q,2*r[idx(i)]) for i in range(1,m+1)]
                for j in [i for i in range(1,m+1) if f[i]==min(f[1:])]:
                    for i in range(j+2,m+1):
                        assert f[i]-f[i-1]>=gain;cnt[side]+=1
                    for (d,q,p),T in parts.items():
                        if not any(2*d<=i-j<4*d for i,x,g,V in T):continue
                        for i,x,g,V in T:
                            assert j<=i-g<=p and p-j>=2
                            if g:assert i-g<p
                            else:assert i==p and V==[x]
                            if x>f[p]:
                                assert min(V)>f[i-g]
                                cnt[2+side]+=1;cnt[4+int(g>0)]+=1
                                cnt[6]+=int(len(V)>1)
assert min(cnt)>0
print('forward/reflected steps, forward/reflected representatives, exact self, strict step, multiple destinations, gap charges:',*cnt)
