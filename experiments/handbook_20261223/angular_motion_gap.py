"""用有理数核对双球面检验的矩、删点损失、三次余量及弱网各层参数。"""

from fractions import Fraction as Q
from itertools import product
from math import factorial, prod

ETA = Q(2, 10**9)
P = Q(3, 2)+ETA
D = P-1
THETA = Q(1, 50)
RHO = Q(4, 10**6)
C = Q(39, 100)
Z = 1250*ETA


def moment(indices):
    """三维单位球面均匀方向的单项式平均。"""
    if any(k % 2 for k in indices):
        return 0
    return Q(prod(prod(range(1, k, 2)) for k in indices),
             prod(range(1, sum(indices)+2, 2)))


def mixed(k, r):
    """两份独立均匀方向下计算投影差的 k 次幂与运动项 r 次幂的混合矩。"""
    # 取点方向为第一轴，切向量为第二轴，另一侧只需交换两球。
    ans = 0
    for choices in product((0, 1), repeat=k):
        j = sum(choices)
        ans += (-1)**j * moment((2*(k-j)+r, 0, 0)) * moment((2*j, r, 0))
    return ans


def sphere():
    for k in range(5):
        for r in range(1, 5-k, 2):
            assert mixed(k, r) == 0
        if k % 2:
            assert mixed(k, 0) == 0
    assert mixed(2, 0) == Q(8, 45) and mixed(0, 2) == Q(1, 9)
    assert 3*mixed(1, 2) == Q(2, 15)
    assert mixed(4, 0) == Q(2, 9)-Q(8, 21)+Q(6, 25)
    assert mixed(2, 2) == Q(1, 21)-Q(2, 75)+Q(1, 105)
    assert mixed(0, 4) == Q(1, 25)
    fourth = 2*mixed(4, 0)+6*mixed(2, 2)+9*mixed(0, 4)
    assert fourth < Q(71, 100)
    print("双球面混合三次矩", 3*mixed(1, 2), "四次矩上界", fourth)


def core():
    mean = Q(2, 3)-1/(6*D**2)
    err = 4*D**2/3-Q(1, 3)+(1-D**2)*mean
    assert mean < 3*ETA and err < 4*ETA
    assert 12**2*err < 600*ETA
    assert 2/P-1 > Q(13, 40) and RHO**13 < THETA**40
    assert 1200*ETA < Z < RHO
    assert Q(1, 2)-Q(1, 12)-Q(1, 40) > C
    assert Q(1, 40) > THETA
    assert 4*THETA < ((C-Q(1, 20))*Q(5, 6))**2
    assert (20**1)*(Q(5, 6)**20) < 1
    assert P/(2-P) < Q(301, 100) and 18**100*C**301 > 1
    assert 4*ETA*9 < Q(27, 10**5)**2
    assert 1/P > Q(333, 500)
    assert (Z/9)**333 < (Q(39, 10**5)/9)**500
    print("条件均方、删点及尾积分常数通过，删除质量上限", Z)


def fourth_remainder():
    # 计算四次上界多项式在负半轴越过负一之后的各项系数。
    coeff = (1, -P, P*D/2, P*D*(2-P)/6, Q(1, 6))
    def choose(n, k):
        return factorial(n)//(factorial(k)*factorial(n-k))
    after = [sum(choose(j, k)*coeff[j] for j in range(k, 5)) for k in range(5)]
    assert after[0] > Q(1, 10) and after[1] > Q(1, 10)
    assert after[2] > Q(3, 2) and min(after[3:]) > 0
    assert sum(coeff[:-1]) < 0 and -sum(coeff[:-1]) < Q(1, 6)
    assert P*D*(2-P)*(3-P)/24 < Q(1, 6)
    q = 2/P
    assert (q-1)*5*P**2/4 < 1
    assert (q-1)*Q(5, 4)*P**2/8 + 1/(6*P) < Q(6, 25)
    loss = 8*ETA/45+(ETA/2+Q(33, 10**5))/9
    assert loss < Q(37, 10**6)
    t = Q(1, 64)
    margin = D*(2-P)*t/45-Q(37, 10**6)-ETA-Q(6, 25)*Q(71, 100)*t**2
    assert margin > Q(8, 10**6)
    print("双球面三次检验严格余量超过百万分之八")


def exponents():
    kappa = Q(15, 10**11)
    gamma = Q(4, 10**11)
    alpha = Q(125, 10**13)
    delta = Q(1, 10**11)
    assert kappa < 2*ETA*Q(3, 25)/3
    assert Q(3, 25) < Q(1, 8)
    assert 4-Q(1, 4)-kappa > Q(374, 100)
    assert 4-Q(1, 4)-kappa-Q(102, 100) > Q(272, 100)
    bottom = Q(3, 10)
    assert gamma < (bottom-gamma)*kappa
    assert Q(272, 100)*(bottom-gamma) > Q(27, 10)*bottom
    assert 3*bottom < 1 and delta < alpha and 3*alpha < gamma
    assert 20*(4+3*alpha) < 81 and 81*Q(11, 20)+3*alpha < 46
    print("密度、底层规模与费用指数通过，最终对数指数", delta)


if __name__ == "__main__":
    sphere()
    core()
    fourth_remainder()
    exponents()
