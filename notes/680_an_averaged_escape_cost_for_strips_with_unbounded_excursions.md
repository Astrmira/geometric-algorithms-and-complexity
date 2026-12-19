# 680　突起高度可以无界，代价按每一步实际需要退回的行数计算

2026-12-19 · [English proof](#english) · [分组](673_weighted_records_for_boundaries_with_contained_columns.md#main) · [超出实测量的部分](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#cost) · [操作次序](675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule) · [占满整组与短行段](678_sharp_cuttings_with_arbitrarily_many_shallow_reversals_on_each_row.md#payment) · [任意距离](679_one_exponential_remainder_for_all_distances_from_a_selected_fold.md#chord)

<a id="main"></a>

## 1　只用整数行区间就能计算的费用

取 673 的路径分支，允许一次有固定上限的自选截短。不要求 677 的条件。各组 $f$ 的分布可在给定大样本及分组后另选，只需在公共内部折线上，单点概率至多 $C/H$。675 的证明只用此上界。

照 678 给每份旧图计费。设它在从 $l$ 到 $r$ 各块上用 $[s,t)$。若下端没有用本处记录付费，记 $\rho$ 为首行所在的实际极大行，它从第 $L$ 至第 $R$ 块。定义
$$
       e^-=\left(t-\max\{\min_{L\le i\le r} b_i,\
                                    \min_{l\le i\le R} b_i\}\right)_+ .
$$
也就是说向较有利的一头延长，另一端至少要退回 $e^-$ 行。此数至多 $t-s-1$。上端没有用本处记录付费时，以末行的 $[L,R]$ 计算
$$
       e^+=\left(\min\{\max_{L\le i\le r} a_i,\
                                   \max_{l\le i\le R} a_i\}-s\right)_+ .
$$
有本处记录的一端取零。令 $e_X$ 为一步中这些数的最大值，空时取零。新添的真行本身只用本处记录或行图，不需要延长。

再给每步列一个极大行的多重集 $\mathcal R_X$。

* 未用本处记录支付的蓝端，各列紧邻内行；整组宽度上添加的真行也列本行。
* 对一次正端截短，若正端在本处有记录，仍不加行。否则把截去的每条行在原矩形中的实际极大行加入。

只有在占满整组的添行中才需第二项的加行。总有 $|\mathcal R_X|\le C(1+e_X)$。给定大样本，对分组等辅助选择取期望，令
$$
       \lambda_\rho=\mathbb E_\xi\sum_X
                 |\mathcal R_X|^2\,\mathrm{mult}_\rho(\mathcal R_X).
$$

**定理 1。** 所取分支余层和中间部分有 678 所述冲突条件的切割，期望大小为
$$
 O\left(N+\mathbb E\left[
      \sum_X e_X^3+
        \sum_\rho \lambda_\rho\log^3(2+\lambda_\rho)\right]\right).     \tag{1}
$$
$N=r^2+mp^3$。附加费用没有未知的三角形接触数。它们可由列带和所选辅助分布确定。以上 $L,R$ 仅指块号。

<a id="proof"></a>

## 2　按一份记录和一串行分别计费

用 676 的价格，只须固定邻域半径二，另对每个实际指定的 $q$ 加 679 的 $Z_q$。合记为 $C'_q$，有可求和的指数矩。取一步中按 678 指定的至多常数份记录为 $Q_X$。则
$$
       g_X\le C\left(1+e_X+\sum_{q\in Q_X} C'_q+
                                      \sum_{\rho\in\mathcal R_X}B_\rho\right).
                                                                    \tag{2}
$$
确实未由本处记录支付的负号端，用所算方向和最短截短延长到行端。若正端有记录，按 679 式 (3) 只须步数加价格，记录到正端的距离至多一。否则被截掉的各行及新蓝整段可用第二类行价，按 676 第 3 节的逐弦论证，无须把步数视为常数。未截短的情形直接延长。原蓝整段和本处有记录的负号端仍按 678。

每个 $q$ 只用常数次。对最后一和取三次方，至多为 $|\mathcal R_X|^2\sum_{\rho\in\mathcal R_X} B_\rho^3$。对 $\xi$ 先平均，给出 $\sum_\rho\lambda_\rho B_\rho^3$。用
$$
          \lambda b^3\le C_c\big(\lambda\log^3(2+\lambda)+e^{cb}\big)
                     \qquad(\lambda,b\ge0)
$$
即可，按 $cb\le2\log(2+\lambda)$ 与否分开验证。结合 675 式 (2) 得 (1)。$\square$

<a id="row"></a>

## 3　一个较粗但不用枚举分组的条件

对每条极大行 $\rho$，$\Delta_\rho$ 为在它通过的整段上 677 式 (1) 成立所需的最小非负整数，只在这段内取三点。用当前路径定义 677 的 $A_\rho$，不要求已作贪心压缩。以下量可以代替 (1) 的两项附加费用的**期望**，另加 $O(N)$，
$$
 C\,\mathbb E\sum_\rho
    \left[(1+A_\rho)^2+
      (1+A_\rho)(1+\Delta_\rho)^3\log^3(2+\Delta_\rho)\right].    \tag{3}
$$

**证明。** 直接对 (2) 求和。每次退回的长度至多是保留端所用行的 $\Delta_\rho$，见 677 引理 1。给定分组，一条指定行在每组作为保留端的期望次数为常数。分界附近用 $O(H)$ 乘 $O(1/H)$；其余只涉及占满整组的添行，按相邻行号计。组数期望至多 $1+C A_\rho$，这部分只用间隙概率。因此 $(1+e_X)^3\log^3(2+e_X)$ 的总和期望已由 (3) 和步数支付。

为处理行价，置 $v=1+e_X$。将行价分为 $B_\rho\le C_0\log(2+v)$ 和更大者，$C_0$ 足够大，$\gamma$ 为 676 式 (1) 可用指数的一半。第一部分的和的三次方至多 $C v^3\log^3(2+v)$。第二部分的和的三次方至多
$$
          C v^2\sum_{\text{大项}}B_\rho^3
                 \le C\sum_{\rho\in\mathcal R_X}
                                  v^{-2}e^{\gamma B_\rho}.
$$
把每次列行按它距相应分界行或新行的整数偏移 $h$ 分类，$|h|\le v+2$，所以 $v^{-2}\le C(1+|h|)^{-2}$。固定偏移，一条行在一组的期望使用次数仍有绝对常数界。对分界取线只需指定有界多个可能的 $f$，对新行则只涉及整组宽度的添行。偏移权可求和，故给每条行的总系数至多 $C(1+A_\rho)$。用柯西不等式和 $2\gamma$ 的指数矩得 (3)。$\square$

式 (3) 允许少数行有无界突起，式 (1) 还允许很高的突起在实际操作中不需要退回。若某步向右可完整延长，就不为向左遇到的所有缺口收费。一般路径上的两项还没有统一线性界。

<a id="check"></a>

## 4　有限复算

[整数与有理数程序](../experiments/verify_reversing_strips_and_chord_escape.py)用 5,335 条路径检查贪心段、按原列三元组求得的突起和截后通行，逐格核对 45,855 次双向推进。在 685,658 个方向检查中，有 10,304 次须退回正长度，另用短一格的方案排除多退。4,090 份小表给出 201,720 个带权候选，其中 105,445 个严格落在另一条列内部。对有理数截面逐个试退回位置，9,175 次近端继续、15,941 次远端换弦和 200 次恰好等高，接点都在原实际段内。有限复算不检验三维抽样保留概率，也没有给任意路径上的 (1) 补上线性估计。

<a id="english"></a>

## English proof

Use any paths as in Note 673, allowing a preliminary bounded trim. Given the large sample and partition, the distribution of the common strictly interior fold may be chosen freely subject to point probabilities at most $C/H$, the only constraint needed by Note 675.

For an old graph on blocks $[l,r]$ and rows $[s,t)$, if the lower end is unpaid by a local record of Note 678, let $[L,R]$ be the span of its first actual row. Set
$$
       e^-=\left(t-\max\{\min_{L\le i\le r} b_i,\
                                     \min_{l\le i\le R} b_i\}\right)_+ .
$$
This is the least loss of rows at the other end to reach one end of this first row. It is at most $t-s-1$. For an unpaid upper end use the span $[L,R]$ of its last row and
$$
       e^+=\left(\min\{\max_{L\le i\le r} a_i,\
                                    \max_{l\le i\le R} a_i\}-s\right)_+ .
$$
Set paid losses to zero. Let $e_X$ be the maximum over one operation, zero for an empty list. The newly added true row needs no extension.

Form a multiset $\mathcal R_X$ of actual maximal rows. Include the inner adjacent row of each endpoint with no local payment and each new true row spanning the whole group. For a truncation lacking a local record at the positive end also include the discarded rows as actual rows in the original rectangle. This last case occurs only at full-width additions. Thus $|\mathcal R_X|\le C(1+e_X)$. Given the large sample put
$$
            \lambda_\rho=\mathbb E_\xi\sum_X
                   |\mathcal R_X|^2\,\mathrm{mult}_\rho(\mathcal R_X).
$$

**Theorem.** The cutting of Note 678 on these components, including the middle, costs in expectation
$$
  O\left(N+\mathbb E\left[
       \sum_X e_X^3+\sum_\rho\lambda_\rho\log^3(2+\lambda_\rho)\right]\right).
$$
All extra terms are determined by the integer strips and the auxiliary law.

Use fixed-radius prices of Note 676 and add the remainder of Note 679 to each designated record price, writing $C'_q$ for the result. Then
$$
 g_X\le C\left(1+e_X+\sum_{q\ {\rm designated}} C'_q+
                                   \sum_{\rho\in\mathcal R_X}B_\rho\right).
$$
For an unpaid negative endpoint use the best extension above. With a record near the positive end, Note 679 charges the loss plus its price. Otherwise use the discarded rows and the new run as in Note 676. This works at any length since the actual intervening rows are included. All original runs and local negative endpoints are covered as in Note 678. The designated records have bounded reuse. Cubing the row sum costs at most $|\mathcal R_X|^2\sum_{\rho\in\mathcal R_X} B_\rho^3$. Average first over $\xi$ and apply $\lambda b^3\le C_c(\lambda\log^3(2+\lambda)+e^{cb})$, splitting at $cb=2\log(2+\lambda)$. Note 675 gives the claim.

**A bound without enumerating groups.** Let $\Delta_\rho$ be the least nonnegative integer satisfying the two inequalities of Note 677 on the span of $\rho$, and $A_\rho$ the density there defined on the present paths. No compression is required. A sufficient substitute for the additional expected costs, up to $O(N)$, is
$$
   C\,\mathbb E\sum_\rho\left[(1+A_\rho)^2+
        (1+A_\rho)(1+\Delta_\rho)^3\log^3(2+\Delta_\rho)\right].
$$
Work directly with the displayed bound on $g_X$. Each loss is at most $\Delta_\rho$ for the retained row. Conditional on the groups this row is a retained end an expected bounded number of times per group, using $O(H)$ times $O(1/H)$ near the common fold and the integer index at full-width additions otherwise. Its expected number of groups is at most $1+C A_\rho$. Thus the total expected charge of $(1+e_X)^3\log^3(2+e_X)$ is covered.

Let $v=1+e_X$. Row prices below $C_0\log(2+v)$ contribute at most $O(v^3\log^3(2+v))$ after cubing the sum. For larger prices and sufficiently large $C_0$ their cubed sum is at most
$$
           C v^2\sum_{\rm large}B_\rho^3
               \le C\sum_{\rho\in\mathcal R_X} v^{-2}e^{\gamma B_\rho},
$$
where $2\gamma$ is an available exponent in Note 676. Sort each use by signed offset $h$ from the common fold or new row. Since $|h|\le v+2$, use $v^{-2}\le C(1+|h|)^{-2}$. At any fixed offset the same bounded expected multiplicity per group holds, by specifying boundedly many fold choices or counting full-width additions. Sum the offset weights to obtain coefficient $C(1+A_\rho)$ per row. Apply Cauchy–Schwarz and the exponential estimate at $2\gamma$. This proves the substitute bound. The general linear bound for arbitrary paths remains open.

The [finite checks](../experiments/verify_reversing_strips_and_chord_escape.py) use 5,335 paths and 45,855 two-sided sweeps. Among 685,658 directional checks, 10,304 require positive loss. There are 201,720 weighted candidates in 4,090 small tables, including 105,445 strictly contained intervals. Rational chord tests give 9,175 continuations on the near side, 15,941 crossings on the far side and 200 exact equalities. They do not test the general spatial sampling estimates.
