# 2136　未知实数的个数增加时，用平方罚函数把消元代价压到单指数

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) · [有限核验](../experiments/handbook_20261223/penalty_roots_and_projective_returns.py)

<a id="main"></a>

沿用 [1894](1894_simultaneous_elimination_of_private_real_variables_with_fixed_common_parameters.md) 的记法，但公共实数个数 $b$ 可变。先只看无量词的布尔式 $\Phi(z,\theta)$。$\theta\in\mathbb R^b$，整系数多项式总次数至多 $D\ge2$，对数系数和至多 $H\ge1$。不限制式子的个数。

**引理。** 有绝对常数 $C$。若存在
$$
           0<z<\exp\big(-(1+H)(CD)^{C(b+1)}\big),\qquad
                           \Phi(z,\theta),
$$
则存在任意小的正可行值 $z$。参数无需有界。记 $n=b+1$。若不同多项式的条数 $s$ 满足 $\log(s+2)\le (1+H)(nD)^{O(1)}$，则第 3 节给出更小的门槛指数
$$
                    (1+H)(2D+1)^n(nD)^{O(1)}                       \tag{1}
$$
其中多项式因子的幂只依赖上面的条数条件。

<a id="s1"></a>

## 1　把一个符号组合的下确界取出来

固定某次成功处的全部符号。去重后写作 $P_i=0$ 和 $Q_j>0$，把 $z>0$ 添入后一类。以 $a$ 记这个组合中 $z$ 的下确界。令 $X=(z,\theta)$。对 $t>0$，改用
$$
          P_i=0,\qquad Q_j\ge t,\qquad 1\pm t X_l\ge0
                         \quad(1\le l\le n).
$$
当 $t$ 充分小时，紧集非空，最小值 $a_t$ 随 $t\downarrow0$ 下降到 $a$。把等式左端平方相加，不等式写成 $B_j\ge0$ 后只加 $\min(0,B_j)^2$，得非负函数 $G_t$。它处处一阶连续。

置 $h=2D+1$。取 $\epsilon>0$，在整个实空间极小化
$$
              G_t(X)+\epsilon z+\epsilon^2\sum_{l=1}^n X_l^{h+1}.
                                                                    \tag{2}
$$
极小点存在。固定 $t$ 后，令 $\epsilon\downarrow0$，任取全局极小点，其第一坐标趋于 $a_t$。确实与取到 $a_t$ 的可行点比较，右端上界为 $\epsilon a_t+O_t(\epsilon^2)$。由 $G_t\ge(\max(0,-z))^2$ 先得 $z$ 有界，再得 $G_t=O_t(\epsilon)$，从盒子项得全部坐标有界。极限点可行，而第一坐标至多 $a_t$。

<a id="s2"></a>

## 2　只消去幂次过高的项

在实际极小点把 $G_t$ 换成只将违反的不等式左端平方相加、再加全部等式平方的多项式 $G$。在恰有等号处，无论是否添入该项，一阶导数相同。故有
$$
       (h+1)\epsilon^2 X_l^h
            =-\partial_l G-\epsilon\,{\bf1}_{l=1}
                    \qquad (1\le l\le n).                          \tag{3}
$$
右端关于 $X$ 的总次数小于 $h$。取 $0\le e_l<h$ 的全部单项式组成列 $v$，长度 $r=h^n$，含常数一。将 $zv$ 每项用 (3) 反复降低总次数，每个分支至多 $K=nh+1$ 步。统一分母 $q=((h+1)\epsilon^2)^K$，得到整多项式矩阵 $A(t,\epsilon)$ 使
$$
                         qzv=A(t,\epsilon)v .
$$
不要求这些单项式模原方程线性无关。因 $v\ne0$，
$$
                   F(t,\epsilon,z)=\det(qzI-A(t,\epsilon))=0 .       \tag{4}
$$
该式不是零多项式，首项系数为 $q^r$。

先沿 $t\downarrow0$ 取一列。对每个固定 $t$，再沿 $\epsilon\downarrow0$ 取子列使违反的项集相同。项集的可能数虽大却有限，沿 $t$ 再取子列，固定同一个 $G$ 的写法。取 (4) 关于 $\epsilon$ 的最低非零系数 $F_0(t,z)$，它在 $(t,a_t)$ 处为零，除以相应幂次后取极限即可。再取 $F_0$ 关于 $t$ 的最低非零系数 $F_1(z)$，得 $F_1(a)=0$。两次都是在取系数前保留参数为不定元。

<a id="s3"></a>

## 3　高度只算一次行列式

设原式用了 $s$ 个不同多项式。$G$ 的对数系数和至多 $2H+O(1+\log(s+2n))$。每步降次至多将系数和乘以
$$
                   \exp\big(O(H+\log(2D)+\log(s+2n))\big)
$$
倍，含补分母的代价。按行列式展开，$F_1$ 的对数系数和至多
$$
               C r\big(K(H+\log(2D)+\log(s+2n))+\log(2r)\big).       \tag{5}
$$
这给出 (1) 的适用范围，例如 $\log(s+2)\le(1+H)(nD)^{O(1)}$ 时即可。一般情形直接数整数系数，$\log(s+2)\le C(1+H)(D+1)^n$，依然是单指数。若 $a>0$，去掉 $F_1$ 的零根后用常数项，即得下界，矛盾。$\square$

因此要把 $z$ 送到零，可以给各输出预加有理闭盒及连续的闭条件，在输出空间取极限。不要求 (2) 在 $t=0$ 或 $\epsilon=0$ 时保留原来的极小点。
