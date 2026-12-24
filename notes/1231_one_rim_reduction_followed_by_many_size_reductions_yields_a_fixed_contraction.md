# 1231　先压一次边界，再反复压总数，组成一个固定的收缩步骤

2026-12-24 UTC · [边界量的节省](1228_a_polynomial_cost_step_that_contracts_the_entire_physical_rim_measure.md#main) · [总数的节省](1229_restore_old_simplex_walls_only_inside_complex_chambers_of_the_merged_partition.md#main) · [无旧格项](1230_the_rim_bound_after_restoration_has_only_logarithmic_growth_and_no_parent_term.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许第一种放大很昂贵

设 $F,Y\ge0$，令 $U(p)=(np)^{d-1}+mp^d$。把一次放大 $h$ 的两项输出除以 $h^{d-1}$ 后，使用以下两种条件期望界。常数 $B_h$ 可依赖已选定的固定参数。

* 第一种，放大 $t$ 倍。有固定 $C,\alpha>0$ 使
$$
  t^{1-d}\mathbb E F_{\rm out}\le t^C F,\qquad
  t^{1-d}\mathbb E Y_{\rm out}\le t^{-\alpha}F+B_tU(p).                    \tag{1}
$$
* 第二种，放大 $s$ 倍。存在固定 $\beta_0>0$。任给 $\epsilon>0$，对充分大固定 $s$，
$$
 \begin{aligned}
    s^{1-d}\mathbb E F_{\rm out}&\le s^{-\beta_0}F+B_sY+B_s U(p),\\
    s^{1-d}\mathbb E Y_{\rm out}&\le s^\epsilon Y+B_s U(p).
 \end{aligned}                                                    \tag{2}
$$
这里 $p$ 是每次放大后的配额倒数。只要求在 $p$ 足够小时成立。每次输出都允许作为下一次的合法输入。

**定理 1。** 有固定 $t,s$ 和正整数 $k$，令 $H=t s^k$。先做一次 (1)，再做 $k$ 次 (2)。给定任一合法起点，总有一份确定的结果，使
$$
                 F_{\rm end}\le
          \tfrac12 H^{d-1} F_{\rm start}+C_H U(p_{\rm end}).     \tag{3}
$$
不再需要对 $Y_{\rm end}$ 作额外要求，只要下一轮的输入条件满足。

<a id="proof"></a>

## 2　大常数不被连乘

先取
$$
             0<\epsilon<\frac{\alpha\beta_0}{4(C+1)}
$$
并选定一个适用 (2) 的大 $s$，记 $a=s^{-\beta_0}<1$，$l=s^\epsilon>1$，固定全部 $B_s$。对 (2) 的非外部部分，有
$$
 \begin{pmatrix}a&B_s\\0&l\end{pmatrix}^{k}
   =\begin{pmatrix}a^k&B_s\sum_{i=0}^{k-1}a^{k-1-i}l^i\\0&l^k\end{pmatrix}.
$$
右上角至多为 $B_s l^k/(l-a)$。这正是 1230 中不允许出现任何 $F$ 项的原因。不能在这里付 $B_s^k$。

再取任意足够大的 $t$，令
$$
             k=\left\lceil\frac{(C+1)\log t}{\beta_0\log s}
                        \right\rceil.
$$
按各步的总放大率归一化，顺次取条件期望。最终第一行中 $F_{\rm start}$ 的系数至多
$$
    a^k t^C+\frac{B_s}{l-a}l^k t^{-\alpha}
             \le t^{-1}+\frac{B_s l}{l-a}t^{-3\alpha/4}.         \tag{4}
$$
因 $s$ 及该处的全部系数先已固定，选 $t$ 大到右边不超过 $1/2$，随后固定 $k,H$。选择 $t$ 时没有把 $B_t$ 看成已固定；它只乘外部项。

若某一步配额倒数为 $p_i$，到末步还要放大 $h_i$ 倍，则
$$
         h_i^{d-1}U(p_i)
             =(np_{\rm end})^{d-1}+mp_{\rm end}^d/h_i
             \le U(p_{\rm end}).
$$
全部外部项只传递固定次，故合为 $C_H U(p_{\rm end})$。在有界的有限分支树上按条件期望求和即可，不需要每一步分别达到两个期望界。取最终总数不超过均值的一条路径，得 (3)。$\square$

<a id="boundary"></a>

## 3　归纳状态

这里只使用 $Y$ 是开配额下真实边界面的到访质量，$0\le Y\le dF$。每次放大后使用的新输入相对新划分一般，且满足开配额。$m$ 可一直取目标输入的真实交数。每个常数在固定 $d$ 后选择，因此 $k$ 再大也不随 $n,r$ 增长。固定放大率和固定步数都只服务于存在性，不给出实用常数。

<a id="english"></a>

## English proof

Normalize costs at each step by the growth factor to the power $d-1$. Fix $\epsilon<\alpha\beta_0/(4(C+1))$ and then a sufficiently large $s$. The second transition is upper triangular, so its $k$-fold product has off-diagonal entry at most $B_s l^k/(l-a)$. Choose $k$ as in Section 2. After a single first transition, the coefficient on the initial size is at most (4), smaller than $1/2$ for sufficiently large $t$ selected after $s$. The possibly large $B_t$ occurs only on external terms. Each external term scales by at most the terminal $U$ after restoring the growth factors. Taking conditional expectations on the finite decision tree and keeping a path below the final average gives (3).
