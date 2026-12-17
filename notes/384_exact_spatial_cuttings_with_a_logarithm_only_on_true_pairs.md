# 384　三维零冲突切割，反 Ackermann 的对数只乘真实相交对数

2026-12-17 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md#sources) · [以往的相交对界](342_localizing_the_pair_term_to_inverse_ackermann_scales.md#main) · [双向删点](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) · [插值面的选择](383_controlling_both_interpolation_meshes_before_coarsening.md#main)

<a id="main"></a>

## 1　用真实相交对数替代平方项上的损失

三维中给 $n$ 张有标号的闭三角形，记 $I$ 为有公共点的无序对数，$m$ 为有公共点的无序三元组数。$\tau_0$ 是内点不交、覆盖全空间、每个开内部都避开全部输入的最小单形分割数。置
$$
         R=1+n^2,\qquad N=R+m,\qquad
         L_n=\log_2(2+\alpha(n+2)).
$$
这里 $\alpha$ 是反 Ackermann 函数，沿用 166 的归一化。

**定理 1。** 任意输入均有
$$
                \boxed{\displaystyle \tau_0=O(N+I L_n).}       \tag{1}
$$
在一般位置，固定任一一般方向和原边次序，令 $X$ 为 [190](190_extrema_and_the_projected_size_of_sliced_cells.md#result) 的同侧换面数，$L=\log_2(2+X/N)$。$m_\partial$ 为边界腔室闭包涉及的真三重交点数。$\beta$ 为 [337](337_the_intrinsic_surface_of_actual_triangle_intersections.md#main) 两张完整端点曲面的第一同调维数之和。还有
$$
  \boxed{\displaystyle \tau_0
       =O\left(N+\beta L+(I+m_\partial)\log(2+L)\right).}        \tag{2}
$$
式 (1) 在一般位置还可把 $L_n$ 换成 $L$。

因而只要 $I=O(N/L_n)$ 就有零冲突的目标阶，无需限制亏格。当 $m=0$ 时，容许的真实相交对数从 342 的 $O(R/((2+\alpha)(1+\log^*(2+\alpha))^2))$ 扩到 $O(R/L_n)$。当 $m\gtrsim R L_n$ 时仍包含 [309](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact) 的充分条件。若 $I=\Theta(R),m=O(R)$，(1) 仍可有无界损失。

<a id="proof"></a>

## 2　从图册回到原空间

只在一般位置证明。按 [339 §3](339_exact_spatial_cuttings_with_few_intersecting_pairs.md#assembly) 在大外框内分开各真腔室。有界且闭包不碰原边的腔室为凸体，直接取锥共 $O(m)$。边界腔室对应两图的完整分支。对其执行 383，中间体积共 $O(N)$。每张剩余图使用 382 的两种删点。记该图的参数为 $M,P,s,Y$ 和 $\beta_i$，$A=2+X/N$，则
$$
  M=O(N),\quad P=O(1+n+I+m_\partial),\quad
  s=O(n+N/A^2),\quad Y=O(NA^6).
$$
可把 382 中的 $M$ 换成一个较大的已知预算 $M_0=\Theta(N)$。为明确这一点，令 $L'=\log_2(2+Y/M)$，取 $M_0\ge M$。有
$$
   L'\le \log_2(2+Y/M_0)+\log_2(M_0/M)
      \le C L+\log_2(M_0/M).
$$
$s+\beta_i+P=O(M)$，多出的全部费用至多 $O(M\log(1+M_0/M))=O(N)$。因此 382 给该端费用
$$
             O\left(N+(n+I+m_\partial)\log(2+L)
                          +(\beta_i+n+N/A^2)L\right).          \tag{3}
$$
$X=O(R(1+\alpha(n+2)))$，由 [166](166_three_stage_cutting_with_ordered_vertical_gaps.md#zone) 和 190 的单面计数得到。故 $L=O(L_n)$，$nL=O(N)$，而 $L/A^2=O(1)$。两端相加即得 (2)。

各层体积都在原格的竖直间隙内，同一投影的一般竖线上可以按高度次序检查开区间不交。若某只满维四面体内部遇真实输入，可在该开内部取一个输入相对内点，投影避开有限条辅助边。这会把真实输入放在某只格的开间隙内，矛盾。取闭包覆盖并按 151 补外部。因此 (3) 数的是原空间中的分割。

<a id="sum"></a>

## 3　处理三重交和退化

有 $\beta\le4I$，见 337。记 $W=\log_2(2+L)$。按 [338 推论 2](338_stopping_chambers_by_actual_lower_multiplicities.md#main)，存在固定 $\eta\in(0,1)$ 使
$$
     m_\partial W
       \le C m^{1-\eta}\big((n+I)W^{1/\eta}\big)^\eta
       = O\big(m+(n+I)W^{1/\eta}\big).
$$
$m=0$ 时左端为零。因 $W^{1/\eta}=O_\eta(L)$，由 (2) 得 (1) 在一般位置的两种写法。对于退化输入，有限个空二元组和空三元组都能在一般扰动中维持为空。按 [151 §3](151_handbook47_cuttings_and_exact_subdivisions.md#general) 取极限，得到只用 $I,m,n$ 的式 (1)。$\square$

<a id="residual"></a>

## 4　还需要什么

若存在 $\tau_0/N\to\infty$ 的序列，则必有 $I L_n/N\to\infty$。一般位置下，对于**每一种**逐份选择的方向和次序还必须有
$$
        \frac{\beta L+(I+m_\partial)\log(2+L)}{N}
                     \longrightarrow\infty .
$$
这没有推出 $\beta L/N$ 自己趋于无穷。直边界的反复计费仍可能留下较小的无界项。这个结论针对零冲突分割。即使将来能把 (1) 全面压到 $O(N)$，对任意 $r$ 的冲突界仍须另作抽样论证。高维也没有由此解决。

<a id="english"></a>

## English proof

Let $I,m$ count the intersecting pairs and triples of $n$ labelled closed triangles in three dimensions. Write $R=1+n^2$, $N=R+m$, $L_n=\log_2(2+\alpha(n+2))$ and let $\tau_0$ denote the disjoint exact cutting number, with no input meeting an open simplex.

**Theorem.** For arbitrary inputs,
$$
                           \tau_0=O(N+I L_n).
$$
In general position fix any generic vertical direction and edge order. Let $X$ be the same-side switch count of 190, $L=\log_2(2+X/N)$, $m_\partial$ the number of triple points incident with boundary chambers and $\beta$ the sum of the first Betti numbers of the full endpoint surfaces of 337. Then
$$
                \tau_0=O\big(N+\beta L+(I+m_\partial)\log(2+L)\big).
$$
Also $L$ may replace $L_n$ in the first bound in general position. In particular $I=O(N/L_n)$ suffices for the target order in the exact problem, with unrestricted genus.

**Proof.** In general position, cone the bounded chambers whose closures avoid all original edges at cost $O(m)$ as in Section 3 of 339. The boundary chambers use whole components of the endpoint surfaces. Apply [383](383_controlling_both_interpolation_meshes_before_coarsening.md#main) with $A=2+X/N$. Middle volumes cost $O(N)$. For each endpoint use [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#main) with
$$
 M=O(N),\quad P=O(1+n+I+m_\partial),\quad
 s=O(n+N/A^2),\quad Y=O(NA^6).
$$
For a budget $M_0=\Theta(N)$ at least $M$,
$$
        \log_2(2+Y/M)\le C L+\log_2(M_0/M).
$$
All coefficients $P,s,\beta_i$ for this surface are $O(M)$, so the extra logarithm costs only $O(N)$. The resulting bound per endpoint is
$$
 O\left(N+(n+I+m_\partial)\log(2+L)+(\beta_i+n+N/A^2)L\right).
$$
The planar face estimate of 166 and 190 gives $X=O(R(1+\alpha(n+2)))$. Hence $L=O(L_n)$, $nL=O(N)$ and $L/A^2=O(1)$. Summation gives the second bound.

Over a generic base point all open vertical intervals are disjoint and lie in the original gaps. An input meeting an open tetrahedron would have a relative interior point there projecting off every auxiliary edge, hence inside an open gap, a contradiction. Take closures and complete the exterior as in 151.

Now $\beta\le4I$ by 337. With $W=\log_2(2+L)$, Corollary 2 of [338](338_stopping_chambers_by_actual_lower_multiplicities.md#main) gives, for a fixed $0<\eta<1$,
$$
 m_\partial W\le C m^{1-\eta}((n+I)W^{1/\eta})^\eta
              =O(m+(n+I)L).
$$
This also holds for $m=0$. It proves the first bound and its version using $L$. Preserve empty pairs and triples under generic perturbation and pass to the limit by Section 3 of 151 for the bound in $n,I,m$. $\square$

An unbounded ratio $\tau_0/N$ would force $I L_n/N\to\infty$. For generic inputs it would also force the full extra term in the second bound divided by $N$ to diverge for every sequence of directions and orders. Boundary costs may still matter. The dense-pair regime with $m=O(n^2)$, the sampling step for arbitrary $r$, and higher dimensions remain open.
