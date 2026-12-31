# 2420　旗上两种高阶导数的共同核，用一个一元式的两个零点计算

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md) · [2351](2351_eight_directions_are_sharp_for_two_horizontal_derivations.md) · [2418](2418_singular_counts_with_growing_flag_bidegrees.md) · [有限核验](../experiments/handbook_20261223/two_thresholds_contact_jets_and_implicit_derivatives.py)

<a id="main"></a>

<a id="s1"></a>

## 1　原点处的有限展开

在三元坐标 $(X,Y,S)$ 上令
$$
             P=\partial_X+S\partial_Y,\qquad Q=\partial_S .
$$
前者固定 $S$ 及 $Y-SX$，后者固定 $X,Y$。给 $X,S$ 权一，$Y$ 权二。设 $g$ 在原点附近全纯，$[g]_{\le n}$ 为保留权至多 $n$ 的 Taylor 展开，系数范数一律取最大模。

**引理。** 设非负整数 $d,e$ 及 $n\ge 2(d+e)$。存在 [2418](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 的 $F\in\mathcal H_{d,e}$，代入 $B=Y-SX$ 后有
$$
 \begin{split}
 \|[g]_{\le n}-F\|_{\rm coeff}
   &\le \exp(C(n+1))
          \big(\|[P^{d+1}g]_{\le n}\|_{\rm coeff}
                       +\|[Q^{e+1}g]_{\le n}\|_{\rm coeff}\big),\\
 \|F\|_{\rm rep}&\le\exp(C(n+1))\|[g]_{\le n}\|_{\rm coeff}.
 \end{split}                                                       \tag{1}
$$
$\|\cdot\|_{\rm rep}$ 指在该文独立代表中的最大系数模。$C$ 绝对。特别地，两个高阶导数都恒零的全纯函数局部恰好是这些多项式。这里不要求两个算子交换，其交换子为 $-\partial_Y$。

<a id="s2"></a>

## 2　把一个权次再分成两项指标

将 $X^aY^bS^c$ 放进 $(p,q)=(a+b,c+b)$ 这一块。其权为 $p+q$。$P$ 降低 $p$ 一，$Q$ 降低 $q$ 一。两种高阶导数分别检验时，未截断的高权项不可能混入被检验的一块。

固定 $p+q\le n$。用记号 $T=Y/(XS)$，整块为
$$
                  X^p S^q f(T),\qquad \deg f\le h=\min(p,q).
$$
这只是给单项式重新编号，不需要在数值点上作除法。令
$$
                     a=(q-e)_+,\qquad b=(p-d)_+ .
$$
在 $X,Y,S$ 中读 $Q^{e+1}$，就是检查 $f$ 在零点处次数低于 $a$ 的各项。换到 $X,B,S$，$B=Y-SX$，$P$ 变为保持 $B,S$ 的横向偏导，检验的是 $f(1+T)$ 中次数低于 $b$ 的各项。求导时非零的降阶系数均至少为一，换坐标的损失至多 $\exp(C(n+1))$。故这两批被检验的系数模至多为 (1) 右端的量，记为 $\eta$。这里允许 $a$ 或 $b$ 大于 $h$。

先从 $f$ 中去掉零点处次数低于 $a$ 的项，写剩余式为 $T^a u(T)$。在 $T=1$ 附近除以 $T^a$，只用 $(1+t)^{-a}$ 的前 $b$ 项，它们的系数和至多 $\exp(C(n+1))$。于是 $u(1+t)$ 中次数低于 $b$ 的项也都至多为 $\exp(C(n+1))\eta$。去掉这些项，平移回去，再乘 $T^a$，得到
$$
                      \widetilde f=T^a(T-1)^b v(T),
                     \qquad \deg\widetilde f\le h .                \tag{2}
$$
改变量符合 (1) 的要求。整个截取、平移和乘回的线性操作在系数范数下代价至多 $\exp(C(n+1))$，即使 $\eta$ 很大也可用输入范数控制输出。

<a id="s3"></a>

## 3　为什么得到原来的双次数

若 $a+b>h$，(2) 为零。否则其中 $v$ 的每一项 $T^j$ 给出
$$
                X^{p-a-b-j} S^{q-a-b-j} Y^{a+j} B^b .
$$
两组次数为 $p-b\le d,\ q-a\le e$。当 $b>0$ 时恰有 $p-b=d$，所以这已经是 [2418](2418_singular_counts_with_growing_flag_bidegrees.md#s3) 的代表项。把这些项相加即证 (1)。反向包含可分别固定 $X,Y$ 或 $S,B$ 直接求导。每项代入后的权至多 $2(d+e)$，故全纯情形可让 $n$ 任意增大。

在任意中心 $(x_0,y_0,s_0)$，取
$$
       \xi=X-x_0,\quad \zeta=S-s_0,\quad
                     \nu=Y-y_0-s_0\xi .
$$
算子仍为 $\partial_\xi+\zeta\partial_\nu$ 和 $\partial_\zeta$。又
$$
          \nu-\zeta\xi=B-(y_0-s_0 x_0)+x_0\zeta .
$$
所以两组变量各自只作仿射变换，保留双次数。在中心坐标模至多 $m^C$ 时，变回原代表的代价至多 $m^{O_C(1+d+e)}$，必要时用 $B=Y-SX$ 去掉多余的 $B$ 因子。
