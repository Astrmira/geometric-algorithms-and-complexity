# 2466　把一条行转到横坐标即将压扁的位置，逐次读出弦高的幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2465](2465_continuation_of_several_columns_with_one_surviving_minor.md) · [有限核验](../experiments/handbook_20261223/rotating_abscissae_minor_continuation_and_row_reversion.py)

<a id="main"></a>

<a id="s1"></a>

## 1　行列式中只取所需的系数

沿用 [2465](2465_continuation_of_several_columns_with_one_surviving_minor.md#s4)。固定一条检测行，省去行指标。写
$$
 y_p=s x_p+b+R v_p,\qquad |v_p|\le1,\qquad \max|v_p|=1 .
$$
最左、最右两点的 $v$ 都为零。取任意一列 $Z$ 及其平面式 $F$，令 $P(X)=F(s,X,sX+b)$。**结论**是有 $\deg Q_j\le d$，$Q_0=P$，系数至多 $B$，使
$$
     P(x_p)\ \doteq\
          \sum_{j=0}^k \lambda^j Q_j(x_p+\lambda v_p)
                                  \pmod{\lambda^{k+1}}              \tag{1}
$$
在全行成立。这里 $\doteq$ 按 [2464 第 1 节](2464_short_interpolation_trees_for_a_pencil_of_coordinates.md#s1) 逐系数使用。

在任意 $d+2$ 个不同位置上，写
$$
       \det[\,1,x+\lambda v,\ldots,(x+\lambda v)^d,Z(t)\,]
                   =\sum_{j=0}^{T_d} f_j(t)\lambda^j .
$$
取 $u=t-s$。因 $U_p(t)=b-u x_p+R v_p$，将 [2465 式 (2)](2465_continuation_of_several_columns_with_one_surviving_minor.md#s2) 的末列改用 $Z(t)$ 后，其值恰为
$$
                    (-u)^{T_d}\sum_{j=0}^{T_d} f_j(s+u)(-R/u)^j .   \tag{2}
$$
这是一条有理函数恒等式，在 $u=0$ 右边没有极点。各 $f_j$ 在 $s$ 的前 $T_d$ 阶 Taylor 系数至多 $B$，(2) 的这些系数至多 $B\epsilon$。

取 $u^{T_d-a}$ 的系数，$0\le a\le k$。$j<a$ 不出现，$j=a$ 给出差一个符号的 $R^a f_a(s)$，$j>a$ 的和至多 $BR^{a+1}$。故
$$
        |f_a(s)|\le B(R+\epsilon/R^a)
                     \le B(R+e^{-m^\gamma}) .                      \tag{3}
$$
此时才用 [2465 式 (5)](2465_continuation_of_several_columns_with_one_surviving_minor.md#s4) 将 $Z_p(s)$ 换成 $P(x_p)$，只损失 $B(\tau+\epsilon+R)$。若在取系数以前就换掉，误差中的 $\tau$ 可能被除以 $R^a$。

<a id="s2"></a>

## 2　返回截断插值

先任取 $d+1$ 个位置，用 $x_p+\lambda v_p$ 插值 $P(x_p)$，在实系数环模 $\lambda^{k+1}$ 中计算。常数阶的 Vandermonde 行列式模至少 $m^{-O(d^2)}$，故可逆，而且各阶系数至多 $B$。所得一元多项式的常数阶就是 $P$。在每个其余位置，误差乘该行列式就是第 1 节的 $d+2$ 阶行列式，差一个符号。用 (3) 再乘回逆元，得到 (1)。

<a id="s3"></a>

## 3　行内确实可能到第 $d$ 阶才看得见

取首末横坐标为 $-1,1$，令 $v=x^2-1$，在零处也取一点，使归一化成立。令 $P(X)=X$。形式求逆
$$
                       z+\lambda(z^2-1)=X
$$
时，第 $j$ 项系数的次数恰为 $j+1$，最高项系数为 $(-1)^j \binom{2j}j/(j+1)$。从 $z=X+\lambda-\lambda z^2$ 比较最高项，得到 Catalan 递推。故到第 $d-1$ 阶都能用次数至多 $d$ 的式子，第 $d$ 阶需要 $d+1$ 次。只要至少有 $d+2$ 个不同位置，这最后一步也无法用次数至多 $d$ 的式子精确完成。例子只说明单行的阶数，未给出整表的谱下界取等例。
