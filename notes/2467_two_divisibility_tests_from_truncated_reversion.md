# 2467　一条弯曲行上的形式求逆，给出两个次数很低的整除检验

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2466](2466_reading_chord_height_powers_in_a_rotating_determinant.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　要从有限位置推出什么

设 $m^{1+o(1)}$ 个位置满足 $|x_p|\le2$，横距至少 $m^{-C}$，$|v_p|\le1$。取 $1\le k\le d=m^{o(1)}$，有 [2466 式 (1)](2466_reading_chord_height_powers_in_a_rotating_determinant.md#s1) 的近似恒等式。取
$$
        A=P',\qquad B_1=-Q_1,\qquad
             \deg A\le d-1,\quad\deg B_1\le d .
$$
用 [2464 第 1 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s1) 的 $B,\doteq$。假设 $1/B\le\|A\|_{\rm coeff}\le B$，各输入式系数至多 $B$。则
$$
             A(x_p)v_p\doteq B_1(x_p),\qquad
             B_1^k\doteq A^{k-1} C_1,\quad \deg C_1\le d+k-1          \tag{1}
$$
对某个系数至多 $B$ 的多项式 $C_1$ 成立。第一式逐位置，第二式逐系数。若有另一份 $\widetilde A,\widetilde B_1$，还有
$$
                       A\widetilde B_1\doteq \widetilde A B_1 .       \tag{2}
$$
第一式是一次项。(2) 由相乘后在各位置相减、再插值而得。$k=1$ 时第二式取 $C_1=B_1$ 即可。下设 $k\ge2$。

<a id="s2"></a>

## 2　在正则位置代入有理函数

由一元插值，除至多 $d-1$ 个位置外，$|A(x_p)|\ge1/B$，把 $B$ 预先放大到超过插值损失和原下界倒数的乘积。令 $V=B_1/A$。在这些位置上用 $V(x_p)$ 代替 $v_p$。设 $X$ 为不定元，置
$$
        E(X,\lambda)=
          \sum_{j=0}^k \lambda^j Q_j(X+\lambda V(X))-P(X)
                                             \pmod{\lambda^{k+1}} .
$$
在这些位置上的误差仍 $\doteq0$。乘 $A^d$ 后是次数 $O((d+1)^2)$ 以内的多项式，因而
$$
                           A^d E\doteq0                              \tag{3}
$$
逐系数成立。选一个正则位置 $x_0$。在它周围半径至少 $1/B$ 的复圆盘上 $|A|\ge1/B$，只用一次导数界并再放大 $B$。由 (3)，在此圆盘上 $E$ 的各阶系数一致 $\doteq0$。

<a id="s3"></a>

## 3　为什么是 $A^{k-1}$

形式求逆 $z+\lambda V(z)=X$。对 $j\ge1$ 有
$$
       [\lambda^j]P(z)=\frac{(-1)^j}{j!}
                       \partial_X^{j-1}\!\left(A(X)V(X)^j\right). \tag{4}
$$
可直接取小圆周上的留数。对 $X$ 在上节同心半径一半的圆盘内，在 $X$ 周围取原半径四分之一的圆。$|\lambda|$ 至多某个 $1/B$ 时，$w-X+\lambda V(w)$ 在圆内恰有一个简单零点 $z$，由边界模的比较即得。将
$$
      \frac1{2\pi\mathrm i}\int P(w)\partial_w
               \log\left(1+\frac{\lambda V(w)}{w-X}\right)\,dw
$$
在圆周上展开。它等于 $P(z)-P(X)$。按 $w$ 分部积分后取 $\lambda^j$ 项，得到 (4)。

在 $E$ 中代入 $z$。舍去的高阶不影响前 $k$ 项，各个误差项复合以后仍 $\doteq0$，可在 $|\lambda|=1/B$ 用 Cauchy 系数公式，总代价至多 $B$。故在较小圆盘上
$$
              \partial_X^{k-1}(B_1^k/A^{k-1})
                                  \doteq (-1)^k k!\, Q_k(X).
$$
把右端积分 $k-1$ 次，在 $x_0$ 规定前 $k-2$ 阶及零阶数据与左边括号内的函数相同，得 $C_1$。这些数据由同一圆盘上的 Cauchy 界控制，故系数至多 $B$，次数至多 $d+k-1$。沿线段积分误差，乘回 $A^{k-1}$，得到 (1) 的第二式在圆盘上一致成立。最后在圆盘中插值，返回系数。整个证明没有在 $A$ 的近零点处作除法。
