# 1922　行各自截止时，怎样一起读出前缀的全部斜率

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [共同投影](1921_recovering_the_velocities_of_neighboring_lines_from_common_projections.md#main) · [秩分段](438_rank_thresholds_and_shared_histories_on_long_rows.md#main) · [隐函数](439_simultaneous_slope_and_curvature_from_one_equation.md#main) · [递推使用](1923_feeding_slopes_back_to_the_sites_over_many_rounds.md#main) · [有限核验](../experiments/handbook_20261223/projected_velocities_and_slopes_on_stopped_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　斜率可以成为下一轮的输入

给点 $p$ 与行 $i$ 的 $I>0$ 面旗，共 $J$ 行。每面旗 $f=(p,i)$ 给实向量
$$
          A_f,\qquad F_f=(x_f,z_1(f),\ldots,z_L(f)).
$$
每行的 $x_f$ 互异，行有自己的截止长度 $0\le l_i\le L$。只要求
$$
                   z_j(f)=b_{ij}+w_{ij}x_f
                           \qquad(1\le j\le l_i).                    \tag{1}
$$
$A_f$ 为任意附带数据，不要求同行仿射。希望在每面旗给一份 $W_f\in\mathbb R^L$，前 $l_i$ 项为该行规定的斜率 $w_{ij}$，后面的可以独立补全。记
$$
   R_p(Y,k)=\operatorname{rank}\big(Y_f^\alpha\big)_
                    {f\text{ 位于 }p,\ |\alpha|\le k},
          \qquad R(Y,k)=\sum_p R_p(Y,k).
$$

**定理。** 设 $Z=\lceil\log_2(4I)\rceil$，$h\ge1$ 为整数，$V>1$，$V^h\ge2I$。存在一种补法，对所有正整数 $k$ 同时有
$$
 \boxed{\quad
 R((A,F,W),k)\le C J V^2 (hZ)^{10}
        + C Z\binom{k+h}{h}\,R((A,F),\lceil C k V (hZ)^6\rceil).
 \quad}                                                            \tag{2}
$$
常数 $C$ 绝对。特别地，给定 $1\le k\le I$，可使
$$
   R((A,F,W),k)\le K[J+R((A,F),\lceil K\rceil)],\qquad
   K=\exp(C'\sqrt{\log(2I)\log(k+2)}).                              \tag{3}
$$
取 $h=\lceil\sqrt{\log(2I)/\log(k+2)}\rceil,\ V=(2I)^{1/h}$，并用 $\binom{k+h}h\le(k+1)^h$ 即得。

例如在 [1921](1921_recovering_the_velocities_of_neighboring_lines_from_common_projections.md#main) 的实数等式中，每行只要求开头任意长一段成立。取 $F=(x_p,V_p-s_i U_p)$ 及 $A=s_i$，在每个点 $(A,F)$ 是 $s_i$ 的仿射函数。于是对 $k=I^{o(1)}$，可在各点独立补齐相邻行的斜率速度，秩和至多 $(|P|+J)I^{o(1)}$。这里同点甚至允许 $s_i$ 重复。

<a id="prefix"></a>

## 2　不同的截止长度共用一套分段

先略去单项行，其秩代价至多 $J$。按顺序从 $z_j$ 中只留在所有余旗上与 $1,x$ 及此前保留列线性无关的列，至多 $I$ 列。每个删去的坐标是 $1,x$ 与更早保留坐标的固定线性组合。在它未截止的每行至少有两个不同的 $x$，故其斜率是相同组合下的读数，常数给零，$x$ 给一。因此在压缩后的表上补全再仿射还原即可，不增加求值次数。以后把截止长度改成所保留的前缀长度。空列情形直接成立。

对一批当前的旗，用其均匀概率 $\mu$。补齐一棵以各列为叶的平衡二叉树，层数 $H\le Z$。取
$$
       t=\lceil 8hHV\rceil,\quad d_j=(j+1)t,\quad
       \lambda_j=V^j/2\quad(0\le j\le h),\qquad d=d_h .
$$
对前缀 $Y_u=(x,z_1,\ldots,z_u)$ 取次数 $d_j$ 的求值秩减去 $\lambda_j\mu$ 的最大极小化集 $T_u^j$。这里求值秩在所选的整批子集上计算，未按位置分开。由 [438 第 1 节](438_rank_thresholds_and_shared_histories_on_long_rows.md#main)，各集合随 $u$ 缩小，并且包含所有求值行已在其行空间中的旗。当前 $\lambda_0<1$，$\lambda_h\ge I$，故 $T_u^0$ 为空，$T_u^h$ 为全集。等级 $j_u(f)=\min\{j:f\in T_u^j\}$ 非降。

对每旗把所有等级未跳变的步分为极大树区间 $[a,b]$，即 $j_{a-1}=\cdots=j_b=j$。每旗至多有 $2hH$ 段。在给定行上，先为每个 $j$ 删掉至多 $d_j$ 面旗，就能使等级历史直到 $l_i$ 一致。确实，每个 $u\le l_i$ 上沿行作一元插值，$T_u^j$ 与行相交超过 $d_j$ 项就含全行，第一次不足时去掉相交部分即可。因此该行所有起点 $a\le l_i$ 的段及相应等级合计至多 $2hH$ 种，非根段的父节点含一个公共跳变或含 $l_i+1$。

对每个区间及等级，引入独立参数 $c_a,\ldots,c_b$。选一条在 $T_b^j$ 上代入 $W=\sum_{r=a}^b c_r z_r$ 后消失的关系
$$
       P(Y_{a-1},W)=P_0(Y_{a-1})+\sum_{q=1}^t W^qP_q(Y_{a-1}),
       \qquad \deg P_0\le d_j,\quad\deg P_q\le d_{j-1}\ (q>0).       \tag{4}
$$
系数在 $\mathbb R(c)$ 内。在 $T_b^j\setminus T_{a-1}^{j-1}$ 中，固定本旗前缀后对所有关系都得到零多项式的旗称为无效。由 [438 第 3 节](438_rank_thresholds_and_shared_histories_on_long_rows.md#fibres)，无效旗的并的质量至多 $hHV/t\le1/8$。该证明只用相邻 $\lambda$ 的比值。具体地，一段的无效集 $B$ 使极小值的增量至少为 $t\lambda_{j-1}\mu(B)$，固定树深和 $j$ 时增量和至多 $\lambda_j$。取一般关系使所有有效旗都得到非零多项式。将无效旗留待下一轮，其余操作中所有方程和集合保持不动。

<a id="slope"></a>

## 3　每个跳变只增加一个标量

在有效旗处，令 $e$ 为 (4) 的实际根重数，$Q=\partial_W^{e-1}P$。按 [439 第 1、2 节](439_simultaneous_slope_and_curvature_from_one_equation.md#branch) 选共同实参数，并在经过该旗的隐函数分支 $Q=0$ 上使用
$$
                     g_r=-Q_{c_r}/Q_W\qquad(a\le r\le b).
$$
沿行的 $Y_{a-1}(x)$，对每个所用段只需除去 $O(d^2)$ 面旗，就能使段内所有未截止的 $g_r$ 在旗附近等于规定的仿射函数。为说明段跨过截止处时的代价，把 (4) 限制到 $(Y_{a-1}(x),W)$ 的平面，仍让 $W$ 自由。去掉相异因子的交点和各非竖直因子对 $W$ 的偏导为零处，计 $O(d^2)$。竖直因子上的点无效。余下每个因子 $G$ 上根重数固定。若有一个规定的仿射函数与 $-Q_{c_r}/Q_W$ 不恒相等，清分母后由 Bézout 至多留下 $d\deg G$ 个候选点，全部去掉即可。只取一个失败的坐标，无需乘上段长。没有用到截止后的弯曲。

在固定旗处，从 $x$ 的斜率一开始递推。每次跳变给一个自由斜率，若该步未截止就填真实值，已截止则可填零。对每个所用段，把先前的斜率向量乘以各 $g_r$ 的梯度。段内各项同时读出。对全部段一律走到底，由链式法则，直到 $l_i$ 的读数全都正确。这给出 $W_f$，即使段落跨过截止处也无妨。

固定位置、全套集合进出记录和所用段的重数。因为在原旗数据上取梯度，每段的梯度是 $F$ 的有理函数，共用分母 $Q_W^3$，分子分母次数至多 $3d$。把每个段的分母乘一次，全部输出都是至多 $h$ 个自由斜率的仿射函数，系数是 $F$ 的有理函数，公共分母及各分子次数至多 $6dhH$。因此在这一类 $E$ 上，逐旗乘公共分母的 $k$ 次幂就有
$$
       R_E((A,F,W),k)\le
           \binom{k+h}{h}R_E((A,F),k(1+6dhH)).                     \tag{5}
$$
这里 $R_E$ 指只在这一类上求值。矩阵相乘只增加次数之和，因为每个梯度都在给定的旗上直接计算。

## 4　按记录合并

在同一位置先按每个 $j$ 首次退出 $T_u^j$ 的步数组成的元组作字典升序，未退出记末步加一。再按各段根重数组成的元组升序。对每一类有一个次数至多 $hd+2hHd$ 的 $F$ 多项式在本类处处非零，在后类全为零。对每个有限退出时刻，取一条在该集上消失而在本类处处非零的消失式，存在性由求值闭包和避开有限多个真子空间得出。再乘各段的 $\partial_W^e P$，代回实际 $W$ 值。首个不同的记录或重数就消掉后类。把各类的求值基乘以各自的分离式后逐类限制，得到
$$
         \sum_E R_E((A,F),u)\le R_p((A,F),u+hd+2hHd).
$$

本轮按行除去的例外一共 $O(JhHd^2)$ 面旗，任意补齐，按数目计秩。只把无效旗放入下一轮，至多 $Z$ 轮就结束。各轮使用同一组压缩列，即使后来一行只剩一项，原表的斜率线性关系仍在。用行分块的秩次可加性、(5) 和 $d=O(h^2HV)$ 就得 (2)。$\square$

---

<a id="english"></a>

# 1922　Reading all prefix slopes with a different stopping time on each row

Give each of $I>0$ flags $f=(p,i)$ arbitrary auxiliary data $A_f$ and a vector $F_f=(x_f,z_1(f),\ldots,z_L(f))$ over the reals. There are $J$ rows. Within row $i$ the $x_f$ are distinct, and for some $0\le l_i\le L$ we have
$$
                   z_j(f)=b_{ij}+w_{ij}x_f\qquad(1\le j\le l_i).
$$
Complete these slopes to a vector $W_f$ of length $L$ separately at each flag. Write $R_p(Y,k)$ for the rank of evaluations of polynomials of degree at most $k$ on the $Y_f$ at $p$, and $R(Y,k)=\sum_p R_p(Y,k)$.

**Theorem.** Put $Z=\lceil\log_2(4I)\rceil$. For any integer $h\ge1$ and $V>1$ with $V^h\ge2I$ there is a completion satisfying, simultaneously for all integers $k\ge1$,
$$
 R((A,F,W),k)\le C J V^2(hZ)^{10}
             + C Z\binom{k+h}{h}R((A,F),\lceil CkV(hZ)^6\rceil).
$$
In particular, for given $1\le k\le I$ take $h=\lceil\sqrt{\log(2I)/\log(k+2)}\rceil$ and $V=(2I)^{1/h}$. Then the bound is at most $K[J+R((A,F),\lceil K\rceil)]$ with $K=\exp(C'\sqrt{\log(2I)\log(k+2)})$.

For the real equations in [1921](1921_recovering_the_velocities_of_neighboring_lines_from_common_projections.md#english), now imposed only up to a separate cutoff on each row, take $F=(x_p,V_p-s_iU_p)$ and $A=s_i$. At each point these are affine in $s_i$, so the slope velocities can be completed with total rank at most $(|P|+J)I^{o(1)}$ for $k=I^{o(1)}$. Repeated $s_i$ at a point are allowed.

**Proof.** Pay $J$ for singleton rows. Keep a greedy column basis of the $z_j$ in order, modulo $1,x$, on all remaining flags. This leaves at most $I$ columns. Each omitted column is a fixed linear combination of $1,x$ and earlier retained columns. On rows where that column is prescribed there are at least two distinct abscissae, so the slopes satisfy the same combination with $1,x$ contributing zero and one respectively. Completions therefore extend by affine maps. Adjust each cutoff to count retained columns. The case of no columns is immediate.

On a current batch of flags use uniform probability $\mu$ and a balanced binary tree on the retained indices with $H\le Z$ levels. Set
$$
 t=\lceil8hHV\rceil,\qquad d_j=(j+1)t,\qquad
 \lambda_j=V^j/2\quad(0\le j\le h),\qquad d=d_h .
$$
Let $T_u^j$ be the largest minimizer of the degree $d_j$ evaluation rank on the prefix $Y_u=(x,z_1,\ldots,z_u)$ minus $\lambda_j$ times mass, taking the rank on the whole candidate subset. By [438](438_rank_thresholds_and_shared_histories_on_long_rows.md#english), these sets shrink in $u$ and contain all flags whose evaluation rows lie in their span. Since $\lambda_0<1$ and $\lambda_h\ge I$, the two extreme sets are empty and full. The level $j_u(f)=\min\{j:f\in T_u^j\}$ is nondecreasing.

For each flag take maximal tree intervals $[a,b]$ on which $j_{a-1}=\cdots=j_b=j$. They partition the steps without a jump and number at most $2hH$. On each row discard at most $d_j$ flags per $j$ to obtain a common history through $l_i$. Indeed, up to that point an intersection of $T_u^j$ with the row in more than $d_j$ flags implies containment by univariate interpolation. Discard the intersection at the first failure. The intervals with $a\le l_i$ and their levels then have at most $2hH$ possibilities on this row, since a parent must contain a common jump or $l_i+1$.

For each interval and level take indeterminates $c_a,\ldots,c_b$ and relations over $\mathbb R(c)$ vanishing on $T_b^j$ after substitution of $W=\sum_{r=a}^b c_r z_r$,
$$
 P(Y_{a-1},W)=P_0(Y_{a-1})+\sum_{q=1}^t W^q P_q(Y_{a-1}),\qquad
 \deg P_0\le d_j,\quad\deg P_q\le d_{j-1}\ (q>0).
$$
A flag in $T_b^j\setminus T_{a-1}^{j-1}$ is ineffective if every relation becomes identically zero in $W$ after fixing its prefix. By [438, Section 3](438_rank_thresholds_and_shared_histories_on_long_rows.md#english), the union of ineffective sets has mass at most $hHV/t\le1/8$. Indeed, an ineffective set $B$ forces the minimum to increase by at least $t\lambda_{j-1}\mu(B)$, while at fixed depth and level the total increase is at most $\lambda_j$. Choose a generic relation effective at all possible flags. Set ineffective flags aside for the next batch without changing the sets or equations.

At an effective flag let $e$ be the actual root multiplicity, $Q=\partial_W^{e-1}P$. As in [439](439_simultaneous_slope_and_curvature_from_one_equation.md#english), specialize parameters simultaneously and use $g_r=-Q_{c_r}/Q_W$ on the local branch $Q=0$. Along the affine row prefix $Y_{a-1}(x)$, discarding $O(d^2)$ flags per interval suffices to recover every prescribed affine function in this interval as a germ. For clarity, restrict $P$ to the plane $(x,W)$ with $W$ still free. Remove intersections of distinct factors and points where a nonvertical factor has zero $W$ derivative. This costs $O(d^2)$ by Bézout. Vertical factors give ineffective points. On each remaining factor $G$ the multiplicity is fixed. If any one prescribed affine function fails to equal $-Q_{c_r}/Q_W$ identically on $G$, all candidates on that factor satisfy a single additional equation of degree at most $d$. Remove at most $d\deg G$ points. This works even when the cutoff is inside the interval and incurs no factor for its length.

Start with slope one for $x$. At each jump supply one free slope, taking its prescribed value if required and zero otherwise. At each interval multiply the earlier slope vector by the gradients of all its $g_r$ at the given flag. Do this through the very end. The chain rule gives all prescribed slopes up to the cutoff. For a fixed site, history of set memberships and list of root multiplicities, each interval uses rational gradients in the original $F$ with common denominator $Q_W^3$ and degrees at most $3d$. Multiplying denominators once per interval, the output is affine in at most $h$ free slopes, with rational coefficients of degrees at most $6dhH$ and common denominator. The degrees add because gradients are evaluated directly on the flag data. On a class $E$ with these records we obtain
$$
 R_E((A,F,W),k)\le \binom{k+h}h R_E((A,F),k(1+6dhH)),
$$
where $R_E$ takes the rank on this class only.

At a site order classes lexicographically by first exit times from each $T_u^j$ and then by multiplicities. Each class has a separator of degree at most $hd+2hHd$ in $F$, nonzero throughout the class and zero on all later classes. At each finite exit take a polynomial vanishing on the set and nonzero on the entire class, using closure of the evaluation span and avoidance of finitely many proper subspaces. Multiply these by the $\partial_W^e P$ for the intervals with the actual $W$ substituted. The first differing record kills each later class. Multiplying bases by the separators and restricting in order gives
$$
           \sum_E R_E((A,F),u)\le R_p((A,F),u+hd+2hHd).
$$

Pay for the $O(JhHd^2)$ row exceptions by their number, with arbitrary completions. Only the ineffective flags enter the next batch, so there are at most $Z$ batches. The initial column compression remains valid even if later batches leave only one flag on a row. Sum the rank bounds over batches and use $d=O(h^2HV)$ to finish. $\square$
