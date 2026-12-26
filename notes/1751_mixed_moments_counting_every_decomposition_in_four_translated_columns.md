# 1751　四列平移的混合矩同时计入一个主码的全部拆法

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [两次平移](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#certificate) · [单集检验](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [有限核验](../experiments/handbook_20261223/fixed_positions_and_mixed_translation_moments.py) · [English proof](#english)

<a id="main"></a>

## 1　把逐点最大值换成幂和

在任意交换群中取有限集 $E_i,L_i$，$0\le i\le3$。对 $x=(a,b,c,z)\in\prod E_i$ 写
$$
 F(x)=b+c+z-a,\qquad m(x)=|\bigcap_{i=0}^3(x_i-L_i)|.
$$
有
$$
 \boxed{\displaystyle
 \sum_f\left(\sum_{x:F(x)=f}m(x)^{39/11}\right)^{11/24}
 \le |E_0|^{1/4}|L_0|^{3/4}
          \prod_{i=1}^3 |E_i|^{11/24}|L_i|^{13/24}.}              \tag{1}
$$
内层也可只取选定的记录。八集相同为 $D$ 时，右边等于 $|D|^4$。只留每个 $f$ 的极大项即得 [1743](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) 中 $13/8$ 次矩的已知界。

**外幂最优。** 保持每条记录的总幂 $13/8$，即把内外幂换成 $13/(8r),r$。取八集均为 $[1,n]\cap\mathbb Z$。有 $\gg n$ 个 $f$，每个至少有 $\gg n^3$ 条记录且各有 $\gg n$ 个平移。确实，可把 $b,c,z$ 限在 $n/2$ 上下 $n/40$ 内，把 $f$ 限在 $n$ 上下 $n/40$ 内，解出的 $a$ 在 $[2n/5,3n/5]$。故 $1+3r+13/8\le4$，即 $r\le11/24$。同一例中 (1) 的左边与只留最大项的左边之比为 $\Theta(n^{11/8})$。

## 2　分三次给出恢复原列所需的编号

取有限支撑联合律 $(X,V)$，记 $X=(A,B,C,Z)$，$Y_i=X_i-V$，$h=H(V\mid X)$，$d=H(X\mid F)$，取二进熵。若对所有这类律有
$$
 H(F)+\beta h\le C_w=\sum_i\big((1-w_i)H(X_i)+w_iH(Y_i)\big),
 \qquad 0\le w_i\le1,                                               \tag{2}
$$
且在群的任意有限直幂上对一切有限支撑律也成立，将 $1-w_i$ 降序排列为 $c_1,\ldots,c_4$，对应原列为 $U_j$。则
$$
 H(F)+\beta h+\sum_{j=1}^3 c_j H(U_j\mid F,U_{<j})\le C_w .         \tag{3}
$$
前三列与 $F$ 决定剩下一列，故增量至少为 $c_3d$。

证明取 $n$ 个独立副本。设 $d_j=H(U_j\mid F,U_{<j})$。对 $\eta>0$，第 $j$ 列词单独给一个编号 $T_j$，值数不超过 $\lceil 2^{n(d_j+2\eta)}\rceil$。有一组确定的编号，使给定 $F^n$ 与三个编号时能以 $o(1)$ 的错误概率恢复 $X^n$。事实上按 $j$ 依次恢复，已知真前缀与 $F^n$ 时，只在条件概率至少 $2^{-n(d_j+\eta)}$ 的词中寻找。由大数定律真词落在外面的概率趋零。各词独立均匀编号时，其余候选与真词同号的概率之和至多 $2^{-n\eta}$。对三步求和再固定编号即可。

记 $T=(T_1,T_2,T_3)$。按是否恢复出错分组，得 $H(X^n\mid F^n,T)=o(n)$，因为出错时至多还有固定字母表的 $n$ 次幂种可能。于是
$$
 H(T\mid F^n)\ge nd-o(n),\qquad I(T;F^n)\le6n\eta+o(n).
$$
同一证明对每一步给 $H(T_j)\ge nd_j-o(n)$。条件于 $T$ 应用 (2) 并取平均。条件平移熵仍为 $nh$，每个 $U_j^n$ 的熵至少降低 $H(T_j)$，其余读数的平均熵不增。除以 $n$，先令 $n\to\infty$ 再令 $\eta\downarrow0$ 即得 (3)。

在 [1516 式 (2)](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main) 中取 $w_0=3/4,\ w_i=13/24$（$i>0$）。于是
$$
                H(F)+\tfrac{11}{24}d+\tfrac{13}{8}h\le C_w .        \tag{4}
$$
在 (1) 的非零项上，给定 $X=x$ 均匀抽平移，给定 $f$ 按 $m(x)^{39/11}$ 比例抽 $x$，按内和的 $11/24$ 次幂比例抽 $f$。(4) 左边正好是 (1) 左边的对数。右边逐项用值数控制。$\square$

## 3　对未知最优指数的等价检验

在 [1743 式 (4)](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) 的固定权检验中，写 $w_i=x_*/3$（$i>0$），$w_0=y_*-2x_*/3$，取 $x_*,y_*\in[\beta,2]$，$3/2\le\beta\le2$。对有限支撑整数概率 $p$ 令
$$
 W(X)=\prod_i p(X_i)^{1-w_i}
          \left(\sum_v\prod_i p(X_i-v)^{w_i/\beta}\right)^\beta .
$$
可将该检验等价换为
$$
      \sum_f\left(\sum_{X:F(X)=f}W(X)^{1/r}\right)^r\le1,
                   \qquad r=1-x_*/3 .                             \tag{5}
$$
确实，原检验给 (2)。整数向量的有限取值可用同一个整数线性型保住所有区别，故可用 (3)，且 $c_3=r$。分别在 $v,X\mid f,f$ 上作熵最大化，用 $-H(L)\ge\mathbb E\log_2 p(L)$，得 (5)。反向在内层只留最大项即可。这里未改变 $\gamma_4$ 的已知数值区间。

<a id="english"></a>

## A mixed moment of all decompositions

Let $E_i,L_i$ be finite subsets of an abelian group. For $x=(a,b,c,z)\in\prod E_i$ put $F=b+c+z-a$ and $m(x)=|\bigcap_i(x_i-L_i)|$. Then (1) holds. The outer exponent $11/24$ is best possible at total exponent $13/8$. Indeed, take all eight sets equal to the first $n$ positive integers. Allow $b,c,z$ to differ from $n/2$ by at most $n/40$ and $f$ to differ from $n$ by at most $n/40$. Solving for $a$ leaves $\gg n$ translations per record. With exponents $13/(8r),r$, the left side grows at least as $n^{1+3r+13/8}$, forcing $r\le11/24$. For the stated exponents the ratio to the sum retaining just a maximizing record per output is of order $n^{11/8}$.

To prove the bound, let $(X,V)$ have finite support, $X=(A,B,C,Z)$, $Y_i=X_i-V$, $h=H(V\mid X)$ and $d=H(X\mid F)$. Suppose (2) holds for all finite laws on every finite power of the group. Order the original columns as $U_j$ by decreasing weights $c_j=1-w_i$. We prove (3). The last column is determined by the other three and $F$, so the added term is at least $c_3d$.

Write $d_j=H(U_j\mid F,U_{<j})$. On $n$ independent copies, give the $j$-th column word a label $T_j$ with at most $\lceil 2^{n(d_j+2\eta)}\rceil$ choices, for $j\le3$. We can recover all words from $F^n$ and the labels with vanishing error. At step $j$ with the true preceding words, consider candidates having conditional probability at least $2^{-n(d_j+\eta)}$. The law of large numbers puts the true word in this list with probability tending to one. For independent uniform labels the expected collision probability with other candidates is at most $2^{-n\eta}$. Sum the errors of the three stages and fix good label maps.

For $T=(T_1,T_2,T_3)$ we have $H(X^n\mid F^n,T)=o(n)$ by conditioning on success, since the alphabet is fixed. Thus $H(T\mid F^n)\ge nd-o(n)$ and $I(T;F^n)\le6n\eta+o(n)$. Stage by stage the same argument gives $H(T_j)\ge nd_j-o(n)$. Apply (2) conditionally on $T$ and average. The shift term stays $nh$. Each $U_j^n$ loses at least $H(T_j)$ in entropy and the other entropies on the right cannot increase on average. Divide by $n$, let $n$ grow and then let $\eta$ tend to zero.

Use [1516](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#english) with weights $3/4,13/24,13/24,13/24$ to get (4). Sample $f$ proportionally to its summand in (1), then $x$ proportionally to $m(x)^{39/11}$ in the fiber, and then a uniform admissible shift. The left side of (4) is the logarithm of the left side of (1). Bounding the right side by the logarithms of the set sizes proves (1).

Finally the fixed-weight test of [1743](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#english) is equivalent to (5), with $W$ as above. Indeed that test implies (2), also for finite products by an integer linear encoding injective on the finite lists involved. Here $c_3=1-x_*/3$. Apply (3) and maximize entropy successively over shifts, decompositions given the output, and outputs, using $\mathbb E\log_2 p(L)\le-H(L)$. Conversely retain just one maximizing term per output. This leaves the current numerical interval for the four-column exponent unchanged.
