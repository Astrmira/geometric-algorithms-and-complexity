# 2212　二进差标号的部分匹配，任意权下逐级取到最佳常数

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [2211](2211_a_short_list_for_fewer_than_t_bit_changes.md) · [有限核验](../experiments/handbook_20261223/conditional_bit_changes_matching_weights_and_prefix_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两边能有许多个顶点给出同一个词

设 $A,C$ 是两个有限点集，分别给定到 $\{0,1\}^d$ 的映射 $w,b$。选 $m$ 个不同的有号词 $x\in\{-1,0,1\}^d$。每个 $x$ 有一个两部部分匹配 $M_x$，满足
$$
                 w(u)-b(v)=x\quad ((u,v)\in M_x).
$$
允许空匹配。对任意概率权 $\pi,\rho$（分别在 $A,C$ 上），取 $0<r<1,\ \ell=1-r$，定义
$$
 Z=\frac1m\sum_x\sum_{(u,v)\in M_x}\pi(u)^r\rho(v)^\ell,\qquad
 B=1+\ln\min(|w(A)|,|b(C)|).
$$
$B$ 用的是实际出现的不同词，坐标长度可以任意大。令 $\mathcal E=-r\ln r-\ell\ln\ell$。

**定理。** 对任意固定正整数 $t$，存在 $c,C_0>0$ 仅依赖 $t,r$，使
$$
 \boxed{\displaystyle Z\le e^{-t\mathcal E}
                              +C_0(B^{t-1}/m)^c .}                   \tag{1}
$$
特别取均匀权，$Z$ 就是边数除以 $m|A|^r|C|^\ell$。若 $B^{t-1}=o(m)$，(1) 的首项不能减小。下一节的例子在 $m$ 比 $B^{t-1}$ 大任意慢的发散倍数时也能达到。

**证明。** $Z>0$ 时，按各边在求和中的权重归一化抽取 $(X,U,V)$。给定 $X$ 后，任一端都确定整条边。由熵的链式法则，
$$
 \begin{aligned}
 -\ln Z={}&\ln m-H(X)+r I(X;U)+\ell I(X;V)\\
           &+rD_{\rm KL}(\mathcal L(U)\Vert\pi)
                    +\ell D_{\rm KL}(\mathcal L(V)\Vert\rho).
 \end{aligned}
$$
把两端换成它们的词，互信息只能减小。对 [2211](2211_a_short_list_for_fewer_than_t_bit_changes.md#s1) 取 $P$ 常数、均匀参考标记、$a=1$，有 $\Delta=\ln m-H(X)$，端点熵给出的参数不超过 $B$。当 $m/B^{t-1}$ 充分大时，式 (2) 给出 $-\ln Z\ge t\mathcal E-O((B^{t-1}/m)^c)$。取指数即证。其余情形用每个匹配的 Hölder 界 $Z\le1$ 并增大常数。$\square$

<a id="s2"></a>

## 2　同时擦掉多个一

取 $s=\lfloor rd\rfloor$，$A$ 为重量 $s$ 的全部二进词，$C$ 为重量 $s-t$ 的全部二进词。任选 $m\le\binom dt$ 个不同的 $t$ 元集 $J$，标号为 $\mathbf 1_J$。在 $A$ 中选取 $J$ 上全是一的词，擦去 $J$ 上的一得到对应匹配。每个标号恰有 $\binom{d-t}{s-t}$ 条边。两端均匀给出
$$
 Z=\left(\frac{\binom{d-t}{s-t}}{\binom ds}\right)^r
   \left(\frac{\binom{d-t}{s-t}}{\binom d{s-t}}\right)^\ell
     =r^{tr}\ell^{t\ell}+O_{r,t}(1/d).
$$
这里 $B\asymp_r d$，故从 $d^{t-1}\ll m$ 到 $\binom dt$ 都用同一个常数。若 $m$ 仅为 $d^{t-1}$ 量级，取所有 $(t-1)$ 元集就能回到上一级（$t=1$ 时取空集）。

<a id="s3"></a>

## 3　两种平方读数同时保留

在平面下界用的 $0<r<1/2$，也能把上述例子直接放入 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 的槽中。取四进词 $w$，高位数字即二或三，至多 $s$ 个。令 $u=2\mathbf1_J$，只取 $J$ 中全是高位的词。一个正号槽取 $w$，另两个、负号槽 $a$、辅助槽及本块平移全取 $u$。

两种外推码都是 $w+u$。数字至少四的位置恰是 $J$，因此恢复整条记录。移后 $w-u$ 至多有 $s-t$ 个高位。若平方槽正是特殊槽，移前移后平方位置分别为 $2(w-\mathbf1_J)$ 和 $2(w-2\mathbf1_J)$。括号里的词至多有 $s$ 和 $s-t$ 个高位。其余平方位置的计数直接随 $u$。令
$$
 A_0=2^d\sum_{h\le s}\binom dh,\quad C_0'=2^d\sum_{h\le s-t}\binom dh,\quad
 S=m2^d\sum_{h\le s-t}\binom{d-t}{h}.
$$
这些分别是特殊槽两端的可用预算和实际记录数。按 [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) 的几何尾估计，
$$
        S/(m A_0^r(C_0')^\ell)=e^{-t\mathcal E}+O_{r,t}(1/d).
$$
具体地，三个和除以各自最后一项后都等于 $\ell/(\ell-r)+O_{r,t}(1/d)$，最后一项的比值与第二节相同。投影到各数字的高位，普通差正好为 $\mathbf1_J$。允许某些预算没有用满，不影响下界，实际值数还受 (1) 约束。
