"""Necessary linking equations. Labels are masks. Print only consistent graphs."""
from itertools import combinations
import sys
def bits(x):
    while x:
        yield (x&-x).bit_length()-1
        x &= x-1
def consistent(H):
    T={1<<i|1<<j|1<<k for i,j,k in combinations(range(16),3)
       if (H[i]&H[j]&H[k]).bit_count()>=2}
    ext={}
    for t in T:
        for i in bits(t):
            e=t^(1<<i)
            ext[e]=ext.get(e,0)|(1<<i)
    ids={}
    def var(key): return 1<<ids.setdefault(key,len(ids)+1)
    pivots={}
    for t in sorted(T):
        for i,j in combinations(range(16),2):
            e=(1<<i)|(1<<j)
            if t&e or (H[i]>>j&1 and not ext.get(e,0)&~t):continue
            x=var(('p',t,i))^var(('p',t,j))
            for k,m in combinations(bits(t),2):
                a=(1<<k)|(1<<m)
                x^=var(('x',min(a,e),max(a,e)))
                x^=int(i<k<j<m)
            while x>1:
                b=x.bit_length()
                if b not in pivots:
                    pivots[b]=x
                    break
                x^=pivots[b]
            if x==1:return False
    return True
if __name__=='__main__':
    total=passed=0
    for line in sys.stdin:
        tag,*values=line.split()
        H=list(map(int,values))
        assert tag=="SURVIVOR" and len(H)==16 and sum(x.bit_count() for x in H)==110
        assert all((H[i]>>i&1)==0 and all((H[i]>>j&1)==(H[j]>>i&1) for j in range(16)) for i in range(16))
        total+=1
        if consistent(H):
            print(line,end='')
            passed+=1
    print("representatives",total,"link-consistent",passed,file=sys.stderr)
