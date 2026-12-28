"""有理点上闭路多项式权的导数检验。"""
from math import comb

P = 1009


def basis(d):
    return [(r,j,k) for r in range(1,d+1) for j in range(d-r+1)
            for k in range(d-r-j+1) if k or j>r]


def derivatives(vertices, d):
    # 先在有理函数中求导，再在分母可逆的整数点上约化。
    basis_set = basis(d)
    n = len(vertices)
    mat = [[0]*(2*n) for _ in basis_set]
    for i in range(n):
        x,y = vertices[i]
        z,w = vertices[(i+1)%n]
        den = pow(x-z,-1,P)
        s = (y-w)*den%P
        b = (y-s*x)%P
        for row,(r,j,k) in zip(mat,basis_set):
            g = pow(s,j,P)*pow(b,k,P)%P
            gs = j*pow(s,j-1,P)*pow(b,k,P)%P if j else 0
            gb = k*pow(s,j,P)*pow(b,k-1,P)%P if k else 0
            factor = (pow(x,r,P)-pow(z,r,P))*den%P
            a = factor*(gs-z*gb)%P
            c = -factor*(gs-x*gb)%P
            vals = (r*pow(x,r-1,P)*g-s*a,a,-r*pow(z,r-1,P)*g-s*c,c)
            for h,v in enumerate(vals):
                col = (2*i+h)%(2*n)
                row[col]=(row[col]+v)%P
    return mat


def minor(mat):
    n = 0
    det = 1
    cols=[]
    for j in range(len(mat[0])):
        t = next((i for i in range(n,len(mat)) if mat[i][j]),None)
        if t is None:
            continue
        if n!=t:
            mat[n],mat[t]=mat[t],mat[n]
            det = -det
        lead = mat[n][j]
        det = det*lead%P
        inv = pow(lead,-1,P)
        row = mat[n][j:]
        for i in range(n+1,len(mat)):
            a = mat[i][j]*inv%P
            if a:
                mat[i][j:] = [(x-a*y)%P for x,y in zip(mat[i][j:],row)]
        cols.append(j)
        n += 1
        if n==len(mat):
            break
    return n,det,cols


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    assert all(P % j for j in range(2, 32))
    cert = [933, 281, 812, 328, 558, 147, 512, 115, 279, 61, 789]
    print("次数  基维数  顶点数  步数  前列子式模", P)
    for d, expected in enumerate(cert, 2):
        count = comb(d+3, 3)-comb(d+2, 2)-sum(d-2*v+1 for v in range(d//2+1))+1
        assert count == len(basis(d)) and basis(d) == sorted(set(basis(d)))
        n = max(4, (count+1)//2)
        vertices = [(i, pow(3, i*i+i+1, P)) for i in range(n)]
        mat = derivatives(vertices, d)
        rank, det, cols = minor([row[:count] for row in mat])
        assert rank == count and cols == list(range(count))
        assert det == expected != 0
        print(f"{d:4} {count:7} {n:7} {2*n:5} {det:8}")
    print("十一张满秩子式证书均通过。")


if __name__ == "__main__":
    main()
