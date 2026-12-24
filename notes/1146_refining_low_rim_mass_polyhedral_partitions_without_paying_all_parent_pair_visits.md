# 1146　中段原边总量小时，改配额不必支付全部原格内的交对

2026-12-24 UTC · [凸体内的精切割](1122_local_refinement_at_a_finer_quota_charges_the_inverse_ackermann_factor_only_on_rims.md#local) · [合并](1142_erasing_a_common_polygon_inside_two_unmatched_facets_preserves_convexity.md#main) · [区域费用](1143_a_zone_estimate_for_actual_pairs_across_the_unmerged_part_of_a_facet.md#main) · [断树](1144_pruning_the_merger_forest_by_rim_mass_and_counting_line_visits_to_all_components.md#main) · [固定格后再扰动](1145_closed_contacts_delta_and_second_perturbation_relative_to_a_fixed_polyhedral_partition.md#second) · [English proof](#english)

<a id="main"></a>

## 1　只要求一次量的矩，不要求旧交对预算

三维，$1\le u\le r\le n$，$q=u/n$，$s=r/u$，$p=sq$，$N=u^2+m q^3$，$M=mp^3$。取实数 $T\ge2$，本篇为便于核算固定
$$
        s=T^{4096},\qquad b=T^5,\qquad \delta=T^{-60}.             \tag{1}
$$
这些次数没有优化。固定常数倍的多项式损失下文全写出。取代数独立输入。设有一份随机粗划分，划分大框，原格为常面数凸多胞体。外部 $\mathcal O$ 由粗四面体组成，每只的原开冲突数至多 $1/q$。中段 $\mathcal P$ 用 1145 的原开接触量。假定有
$$
 \begin{aligned}
    \mathbb E|\mathcal O|&\le G,\\
    \mathbb E\sum_{\mathcal P}(1+a^\circ_P)^j&\le C_j N T^{j+1}
                                           &&(0\le j\le 8,\ j\text{ 整数}),\\
    \mathbb E\sum_{\mathcal P} x^\circ_P&\le C N T^{-500}.          \tag{2}
 \end{aligned}
$$

**定理 1。** 保持外部粗四面体不动，中段可以重新划分，使开冲突数至多 $1/p$，期望四面体数为
$$
                     \boxed{O(r^2+M+s^2 G).}                      \tag{3}
$$
这里也可只要求原输入上的中段最小数的期望上界。常数只依赖 (2) 的常数、原格面数界和 1122 的绝对常数。没有假设 $\sum_{\mathcal P} I_P=O(N)$。在中段内部允许越过旧界，不能拿 (3) 逐格独立套用。

<a id="thin"></a>

## 2　补抽和断树的成本

固定旧划分后按 1145 再作任意充分小的一般位置扰动。用测试输入的闭量 $a_P,x_P$。因为 $q\le1/s$，(2) 对这两个量仍成立，改变常数即可。外部闭量 $a_P\le C$。以下先按给定度数的矩逐项估计，最后对旧划分求均值。所有界对测试输入统一。

以 $bq\le1$ 独立补抽，按 1144 产生 $\mathcal B,\mathcal Z,\mathcal Q$。记 $h_P$ 为补抽片碰闭原格的数，给定测试输入及原格时
$$
             \mathbb E_S(1+h_P)^j\le C_j b^j(1+a_P)^j,
$$
由二项阶乘矩直接展开。对 $0\le j\le3$，用 $x_P\le a_P$ 和两次求和上的 Cauchy 不等式，
$$
 \mathbb E\sum_{\mathcal P} x_P(1+a_P)^j
 \le \left(\mathbb E\sum x_P\right)^{1/2}
     \left(\mathbb E\sum(1+a_P)^{2j+1}\right)^{1/2}
 \le C_j N T^{-250+j+1}.                                         \tag{4}
$$
特别地
$$
  \mathbb E X'\le C b^3 N T^{-246}=C N T^{-231},\qquad
  \mathbb E|\mathcal B|\le (\delta^{-1}+b)\mathbb E\sum x_P .
$$
后式来自阈值和一张原边被抽中的并界。故 $\mathbb E(|\mathcal B|+|\mathcal Z|)\le C N T^{-171}$。这些格即使按最坏的事后选择计，也有
$$
          \mathbb E\sum_{\mathcal B\cup\mathcal Z}a_P^2
             \le C (N T^{-171}\cdot N T^5)^{1/2}\le C N.         \tag{5}
$$
从头到尾都未把抽样前的矩条件用作事后独立性。

<a id="pairs"></a>

## 3　只统计新凸体的交对

在全部原格面上合计 1143 式 (1)，用 (2)、(4)，得到
$$
 q^2\mathbb E\sum_{P\in\mathcal P}\sum_{F\subset P}J_F
        \le C N(T/b^2+T^2/b+T^{-248})=O(N).
$$
外部用 $\mathbb E\sum_{\mathcal O}a_P^2=O(G)$，测试输入真实三重交中至少一片被抽到的期望数至多 $3bqm$。于是 1144、(5) 及禁用格的 $I_P\le a_P^2$ 给出
$$
       \boxed{\displaystyle
       \mathbb E\sum_{C\in\mathcal Q\cup\mathcal B}I_C
                    \le C_0(N+G+b m q^3).}                       \tag{6}
$$
这一步把沿同一实交段经过许多旧格的费用改为到达新凸体时的费用。$s^2 b m q^3=(b/s)M$，不过度使用三重交。

<a id="first"></a>

## 4　合并以后的面数、裁剪及原边项

在 $\mathcal Q\cup\mathcal B$ 上用 1122 的符号 $f_C,v_C$。补抽前后一律只用原三角形计权。一个原格最多产生 $O((1+h_P)^3)$ 只小格，每只至多有 $d_0+h_P$ 个面。合并不增加面数总和，每个新面由旧面片组成。因此
$$
 \mathbb E\sum_C (f_C+a_C+v_C)
      \le C\mathbb E\sum_{P\in\mathcal P}(1+a_P)(1+h_P)^4
      \le C b^4 N T^6=C N T^{26}.                               \tag{7}
$$
具体地，一张输入片碰到闭合并体就碰到至少一只原格。其凸截面除三条原边外，每个被碰到的支撑面至多给一条边。若该面是若干小面片合成，命中至少一个闭面片。故用原格闭量逐面重复即可。对内缩后的稳定截面界也成立。旧闭面与某张片有正距离时，足够小的内缩和支撑微扰不会使之相交，每个原有支撑至多给一个面。

在 $\mathcal Q$ 上，$x_C\le\delta$，故对 1122 的二次项有
$$
 \mathbb E\sum_{\mathcal Q}(x_C a_C+x_C^2\mathcal A(2+s x_C))
        \le C N T^{26}(\delta+\delta^2\mathcal A(2+s))=O(N).     \tag{8}
$$
用的是 $\mathcal A(2+s)=O(1+\log\log(3+s))=O(T)$。在 $\mathcal B$ 上用
$\mathcal A(2+s x)\le C(\mathcal A(2+s)+x)$，由 (4) 的 $j=1,2$ 得同样的界。一次项 $x_C f_C$ 在 $\mathcal Q$ 中至多 $\delta f_C$，在 $\mathcal B$ 中按常面数即可。

<a id="finish"></a>

## 5　回到原输入

对 $\mathcal Q\cup\mathcal B$ 共同使用 1122 式 (1)。由 (6)–(8)，期望费用至多
$$
        C\big[r^2+M+s N T^{26}+s^2(N+G+b m q^3)\big].
$$
因 $s^2N=r^2+M/s$，这就是 (3)。只用了体积原来开部不交，没有要求中段连通。外部仍是原来的粗四面体。

为明确期望和极限的次序，可对每份固定的旧划分，先用 (1) 的补抽条件均值选一份测试切割。所有估计在对旧划分平均以前，均能用固定原格的 $a^\circ_P+Cq,x^\circ_P+Cq$ 及 $\#\mathcal O$ 给出上界。具体在 (5) 取条件期望和对应的两因子，(4) 保留原格求和，(7) 用条件二项矩。该上界与测试输入序号无关。逐份旧划分取 1145 极限，保持外部，最后对旧划分平均，正得上述计算。$\square$

<a id="english"></a>

## English proof

Freeze the old partition and perturb the test triangles as in Note 1145. The additive $O(q)$ per parent is absorbed in (2). Sample globally at rate $bq$. The number of planes hitting each parent has the stated binomial moments. Interpolating the total rim mass with the seventh input moment proves (4). The expected replicated mass is $O(N T^{-231})$. The number of forbidden parents and parents containing selected forest vertices has expectation $O(N T^{-171})$. Cauchy pays their entire squared mass by (5).

Apply the facet zone estimate and follow the actual pair segments through the regrouped bodies. Crossings of other sampled planes are charged to actual triples. The weighted pair count is (6). Count at most cubically many small cells per old parent and linearly many facets on each. A section edge on a merged facet still hits some original closed facet piece. This gives (7) even under sufficiently small inward perturbations. Each merged body has rim mass at most the pruning threshold. Use (4) on the unchanged forbidden parents and (8) elsewhere. The local refinement estimate of Note 1122 proves (3). For each frozen partition the conditional bounds can be taken uniformly in the test perturbation. Pass to the original partition before averaging.
