# 1771　分层补齐平移表，每层留一个连续区间写斜率

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [四条窄条件](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#main) · [分组补齐](1768_balancing_the_four_slots_in_groups_of_square_root_size.md#main) · [两码投影](1741_one_injective_sum_suffices_for_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

用自然对数和 1766 的临界参数。表的五个槽为 $a,b,c,z,t$，有两个主码
$$
                 F=b+c+z-a,\qquad I_*=F-a+t.
$$
四组普通位置为 $\{a,2a-t\},\{b\},\{c,2c-t\},\{z\}$。取整数向量的直接积，各层独立。第 $i$ 层有一组核心坐标及一个区间坐标。记本层记录数为 $S_i$，包括区间选择，层数为 $s$，$S=\prod S_i$。每条完整记录有 $M$ 个平移。所谓前缀平移，在前 $j$ 层分别选一个允许平移，余下全取零，$0\le j\le s$。

**定理。** 对每个充分大的 $n$ 可使两个主码在每层分别单射。对每个普通位置 $e$ 和每种前缀长度，$e$ 减前缀平移的值数至多 $J$，其中
$$
 \begin{gathered}
 s=\log_3 n+O(1),\qquad M\asymp n^{-13/12}\exp(nD_0),\\
 \frac{J^4}{S}\lesssim
        \exp(n\beta_G D_0)\, n^{1+3\log_3 2}.                         \tag{1}
 \end{gathered}
$$
下文给出表的具体大小。第一层的尺寸可取足够大的常数，末层以外的平移个数只由区间给出。

## 1　给各层分配尺寸

取固定大常数 $A$，令 $g$ 为使 $A(3^g-1)/2+g\le0.11n$ 的最大整数，$s=g+1$。选 $A'\in[A,4A]$ 使
$$
          x_i=A'3^{i-1}+1\quad(1\le i<s),\qquad
                     \sum_{i<s} x_i=0.11n .
$$
末层取
$$
     x_s=(P_0/3-0.11)n+\tfrac1{12}\ln n,\qquad
     m_i=\lceil e^{x_i}\rceil,\quad
     T_i=m_i^2\ (i<s),\qquad
     T_s=\left\lceil e^{(V_0-0.22)n}n^{1/6}\right\rceil .
$$
全部 $i$ 上都用上述 $m_i$ 公式，另置 $R_i=(i+1)^2T_i$。由 $0.81<P_0<0.83$ 和 $V_0>0.39$，有
$$
 \begin{gathered}
        0.16n<x_s<0.167n,\qquad T_s\ge e^{0.17n},\\
     3\sum_i\ln m_i=nP_0+\tfrac14\ln n+O(1),\qquad
     \sum_i\ln T_i=nV_0+\tfrac16\ln n+O(1).
 \end{gathered}                                                       \tag{2}
$$
取整误差的和有界。

## 2　每层的记录

每层都用三个独立块，三个正号槽轮流特殊。块中取 $1\le h\le m_i,\ w\in\{0,1,2,3\}^{m_i}$ 且 $w_h\ge2$，置 $x=2\mathbf e_h$。特殊槽为 $w$，其余槽含 $t$ 以及本块唯一平移均为 $x$。两码都是 $w+x$，由唯一至少为四的坐标恢复记录。若 $c$ 特殊，$2c-t=2(w-\mathbf e_h)$，移后为 $2(w-2\mathbf e_h)$，各至多 $4^{m_i}$ 种。否则 $2c-t=c=x$。

区间坐标取 $a=-j$，其余四槽为零，$0\le j<R_i$。每条用 $2k$ 作此坐标的平移，$0\le k<T_i$。两码为 $j,2j$。平移取偶数，故 $2a-t$ 移后仍只取偶数。

末层再加入 1770 的记录和独立 $D\in\{0,1\}^n$。在这些坐标上
$$
             a=t=0,\qquad b=2B,\quad z=2C,\quad c=2Z+D,\qquad v=2U.
$$
两码都是 $2(B+C+Z)+D$，故单射。平方位置 $2c-t$ 的移后计数由 1770 式 (3) 保证。令三个正号槽在这部分的原位预算为
$$
 E_b=E_z=n^{1/4}(K/L)^n,\qquad E_c=2^n n^{-1/2}K^n .
$$
移后预算各乘 $y^{n/2}$，负号槽的移后预算为 $n^{1/4}e^{nP_0}$。仅此末层部分容许一个固定常数倍。

## 3　同时覆盖所有前缀

写 $m=\prod m_i,\ T=\prod T_i,\ R_*=\prod R_i,\ W=4^{\sum m_i}$。原位上界可取固定常数乘
$$
                       m^3 R_*,\qquad Wm^2 E_j\quad(j=b,c,z).         \tag{3}
$$
对于任意未到末层的前缀，每个已平移层把负号组的 $m_i^3 R_i$ 改为至多 $R_i+2T_i$，把正号组的 $4^{m_i}m_i^2$ 改为至多 $4^{m_i}T_i$，都没有增加。全部平移时，负号组至多为常数乘
$$
       n^{1/4} e^{nP_0}\prod_i(R_i+2T_i)\lesssim m^3 R_*,
$$
因为 $\sum T_i/R_i$ 有界。正号组至多为常数乘 $W T E_j y^{n/2}$，由 $V_0=2P_0/3-(\ln y)/2$ 和 (2) 得 $Ty^{n/2}\asymp m^2$。所以 (3) 计入常数后同时适用。

各组向上取整为 $J_i'$，令 $J=\max_i J_i'$。在末层的核心中，给每个原槽各用一个私有坐标，取从零开始的 $\lfloor J/J_i'\rfloor$ 种连续整数，$t$ 和所有平移在此处为零。两个主码各自仍读出全部私有坐标，负号槽在第二码中只是乘了 $-2$。此选择不会把负号私有量带到 $2c-t$ 中。

## 4　费用

有 $M=M_* T$，给出 (1) 的平移数。末层加私有坐标前的总记录数为
$$
             2^n S_*\,R_*\,m^3 W^3\,2^{-3s}.
$$
增加私有坐标后记录数至少再乘 $J^4/(16\prod J_i')$。由此
$$
 \frac{J^4}{S}\lesssim
 2^{3s}m^6\,\frac{E_bE_cE_z}{2^n S_*}
 \lesssim 2^{3s} n\,\left(\frac{e^{2P_0}}{\sqrt{f_0w_0}}\right)^n .
$$
用 1766 式 (6) 得 (1)。前 $s-1$ 层分别有 $S_i=R_i(m_i4^{m_i}/2)^3$，末层还有 $2^nS_*$ 和私有因子。前面最大的 $x_i$ 至多 $0.11n$，末层 $x_s>0.16n$，故
$$
 \ln S_i\asymp m_i\quad(1\le i\le s),\qquad
 \ln S=O(e^{0.167n}),\qquad S\ge M^2 .
$$
末层上界用 $\ln J=O(\sum m_i+n\ln n)$ 即可。各层核心向量的坐标绝对值都小于 $S_i$，私有选择数也显然不超过末层记录数。$\square$

<a id="english"></a>

## A multilevel table with free intervals for the slope digits

[中文证明](#main) · [Four thin conditions](1770_four_thin_gram_conditions_and_the_exact_polynomial_cost_of_the_projection.md#english)

Use five slots $a,b,c,z,t$, codes $F=b+c+z-a,\ I_*=F-a+t$, and four groups of ordinary positions $\{a,2a-t\},\{b\},\{c,2c-t\},\{z\}$. Each level has a core and one interval coordinate. With $S_i$ records on level $i$, write $S=\prod S_i$. A prefix translation uses any admissible choice on the first $j$ levels and zero thereafter. For all sufficiently large $n$ the parameters in (1) are attainable. Both codes are injective separately on every level. Every ordinary position minus a prefix translation takes at most $J$ values for each fixed length, including zero.

**Proof.** Choose $g=s-1,A',x_i,m_i,T_i$ as in Section 1 and $R_i=(i+1)^2T_i$. Rounding incurs bounded total logarithmic error, giving (2). On every level take three independent blocks in turn distinguishing the three positive slots. Choose $h\in[1,m_i]$ and $w\in\{0,1,2,3\}^{m_i}$ with $w_h\ge2$. Use $w$ in the distinguished slot and $x=2\mathbf e_h$ in all other slots, including $t$, and as the unique core translation of this block. Both codes equal $w+x$ and recover the choices. If $c$ is distinguished, its extra readings $2(w-\mathbf e_h),2(w-2\mathbf e_h)$ each have at most $4^{m_i}$ values. Otherwise $2c-t=c$.

On the interval coordinate use $a=-j$ for $0\le j<R_i$, other slots zero and translations $2k$ for $0\le k<T_i$. The codes are $j,2j$. On the last level also use the records of 1770, placing $(a,b,c,z,t)=(0,2B,2Z+D,2C,0)$ with a separate $D\in\{0,1\}^n$ and translation $2U$. Both codes are $2(B+C+Z)+D$. The extra shifted position of $c$ is covered by (3) of 1770.

Use the budgets $E_b,E_c,E_z$ of Section 2 and the product notation of Section 3. The initial budgets are (3) up to fixed constants. For each shifted level before the last, the negative budget changes from $m_i^3 R_i$ to at most $R_i+2T_i$ and the positive ones from $4^{m_i}m_i^2$ to $4^{m_i}T_i$. Even translations keep $2a-t$ even. On a full translation the negative budget is $O(n^{1/4}e^{nP_0}\prod(R_i+2T_i))=O(m^3 R_*)$ because $\sum T_i/R_i$ is bounded. Each positive budget is $O(W T E_j y^{n/2})=O(Wm^2E_j)$. Thus the same upper bounds work for all prefix lengths.

Round these four bounds up to $J_i'$ and let $J=\max J_i'$. Add a private coordinate of size $\lfloor J/J_i'\rfloor$ for each original slot in the last core, using zero $t$ and translation there. Both codes recover every private coordinate. The negative private coordinate does not affect $2c-t$. We have $M=M_*T$. Before the private additions there are $2^nS_*R_*m^3W^3 2^{-3s}$ records. Afterwards this is multiplied by at least $J^4/(16\prod J_i')$. Thus
$$
 J^4/S\lesssim 2^{3s}m^6 E_bE_cE_z/(2^nS_*)
 \lesssim 2^{3s}n(e^{2P_0}/\sqrt{f_0w_0})^n ,
$$
which proves (1). For $i<s$, $S_i=R_i(m_i4^{m_i}/2)^3$. Since $x_s>0.16n$ dominates the earlier exponents, even including the last private coordinates we have $\ln S_i\asymp m_i$ on all levels and $\ln S=O(e^{0.167n})$. Core coordinates have magnitude less than $S_i$. $\square$
