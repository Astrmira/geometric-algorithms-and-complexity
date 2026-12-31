# 2223　接近四分之一时，两侧每个中心都必须近似平分邻居

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2222](2222_a_quarter_bound_from_two_directed_triangle_tests.md) · [有限核验](../experiments/handbook_20261223/terminal_forks_two_triangles_and_weighted_quarter_bound.py)

<a id="main"></a>

<a id="s1"></a>

## 1　用哪两种颜色复原成功事件

取 [2222](2222_a_quarter_bound_from_two_directed_triangle_tests.md#s1) 的条件抽样和记号，设
$$
             0<e<1,\quad T+T^*\le e^4,\quad P\ge1/4-e .
$$

**定理。** 每个 $i$ 可选一个邻居集合 $B_i$，每个 $q$ 可选一个邻居集合 $C_q$。写
$$
 U_i(p,q)={\bf1}_{\{{\bf1}_{B_i}(p)\ne{\bf1}_{B_i}(q)\}},
 \quad U_q^*(j,i)={\bf1}_{\{{\bf1}_{C_q}(j)\ne{\bf1}_{C_q}(i)\}} .
$$
有绝对常数 $C$ 使
$$
 \begin{split}
     &\mathbb E_i|\mu_i(B_i)-1/2|
          +\mathbb E_q|\nu_q(C_q)-1/2|\\
     &\qquad +\Pr\{F(p,i,q,j)\ne U_i(p,q) U_q^*(j,i)\}
                                      \le C e^{1/16}.               \tag{1}
 \end{split}
$$
各中心可独立调换两种颜色。结论按原抽样的质量计，允许图不正则。若 $P=1/4,\ T=T^*=0$，对每个固定有限图令 $e\downarrow0$，选择数有限，得到几乎处处的精确刻画。

<a id="s2"></a>

## 2　两次选择保留阈值

设 $e$ 足够小，其余情形增大 $C$。取 [2222](2222_a_quarter_bound_from_two_directed_triangle_tests.md#s2) 中 $\lambda=\delta=e$ 的 $R_i,d_i$，另取 $\lambda=\delta=e^{1/16}=a$ 的 $\widetilde R_i,\widetilde d_i$。反向同样取两份。由该篇第三节的余量，
$$
          \mathbb E (d_i(p)-1/2)^2\lesssim e,\qquad
          \mathbb E (\widetilde d_i(p)-1/2)^2\lesssim a .            \tag{2}
$$
固定 $i,q,j$ 的起点集合 $A$、质量 $\alpha$ 和内部边量 $e_A$ 都按较低阈值的 $R_i$ 计算，即 $A$ 保留全部成功起点。由定义及前篇，
$$
    \mathbb E e_A\le e^3,\qquad
    \alpha(\alpha-1/2)\le e_A+\sum_{p\in A}\mu_i(p)|d_i(p)-1/2| .
$$
后一式是将 $d_i$ 在 $A$ 上的积分用 $\alpha(1-\alpha)+e_A$ 上界。因此 $\mathbb E(\alpha-1/2)_+=O(\sqrt e)$。

令 $R^*=R_q^*(j,i)$。由反向 (2)，$\mathbb E R^*=1/2+O(\sqrt e)$。当 $R^*=0$ 时 $\alpha<e$，故
$$
      \mathbb E[R^*(1/2-\alpha)]
           \le\tfrac12\mathbb E R^*-P+e\le C_1\sqrt e .
$$
结合正部估计，$\mathbb E[R^*|\alpha-1/2|]\lesssim\sqrt e$。

置 $\eta=a^2=e^{1/8}$。若 $R^*=1,\ |\alpha-1/2|\le\eta,\ e_A\le\eta$，称 $A$ 为好组。对每个中心 $i$，按 $q,j$ 的条件分布，记坏组上成功总概率为 $b_i$。上面的估计给出
$$
             \mathbb E_i b_i\lesssim e+\sqrt e/\eta+e^3/\eta .
$$
由 Markov 不等式和 (2)，除总质量 $O(a)$ 的中心外，同时有
$$
 b_i\le\eta,\qquad
      \sum_p\mu_i(p)|d_i(p)-1/2|\le\eta,\qquad
                \mu_i\{\widetilde d_i<1/4\}\le1/8 .                \tag{3}
$$

<a id="s3"></a>

## 3　一个好组及接近其补集的另一个好组

固定满足 (3) 的中心，省略 $i$。每个 $\widetilde d(p)\ge1/4$ 的起点，在本中心下成功的条件概率至少为 $a/4$。因 $b_i\le\eta$，存在好组，取一个记为 $B$。由 (3)，对任意好组 $A$，
$$
       \int_{p\in A}\int |R(p,q)-{\bf1}_{A^c}(q)|
                        \,d\mu(q)d\mu(p)\le4\eta .                 \tag{4}
$$
把左侧写成 $2e_A+\alpha(1-\alpha)-\int_A d(p)\,d\mu(p)$ 即知。

用 (4) 的 $B$ 版本检验从 $A\cap B$ 指向 $A\cap B^c$ 的边，得
$$
            \mu(A\cap B)\,\mu(A\cap B^c)\le e_A+4\eta\le5\eta .
$$
两项之和在 $1/2\pm\eta$ 内。故每个好组与 $B$ 或 $B^c$ 的对称差质量为 $O(\eta)$。

若所有好组都只接近 $B$，由好组的对称差上界及 $b_i\le\eta$，来自 $B^c$ 的成功概率至多 $O(\eta)$。但 (3) 给出至少 $(1/2-\eta-1/8)a/4$，矛盾。故有好组接近 $B^c$。将 (4) 用于它和 $B$，可知 $R_i$ 与跨越 $B_i=B$ 两色的指示函数相差的概率为 $O(\eta)$。这解释了较高阈值的作用。仅知道一个几乎独立的半数集合，尚不能控制补集发出的边。

<a id="s4"></a>

## 4　两侧的组合

对偶方向给出 $C_q$。为例外中心任选集合。对两侧分别平均，集合偏离一半的绝对值均值及 $R,U$ 的分歧概率都是 $O(a)$。$F=1$ 却没有同时跨过两种分割的概率至多 $2e+O(a)$。而固定中间边 $(i,q)$，两次跨色的条件概率分别距 $1/2$ 不超过该中心的失衡量，且条件独立。因此 $U_iU_q^*$ 的均值为 $1/4+O(a)$。用 $P\ge1/4-e$ 得到反向分歧同样至多 $O(a)$，即证 (1)。
