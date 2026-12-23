# 1122　在粗父体中改用更细的配额，只把逆 Ackermann 因子留在入边平方上

2026-12-23 UTC · [分组切片](167_colored_slice_criterion_and_local_sums.md#plane) · [父格截面](188_unbroken_traces_across_convex_cells.md#frame) · [可变面数](592_absorbing_full_and_short_slice_costs_by_the_growth_of_a_fixed_partition.md#local) · [三维一般切割](1074_a_single_logarithm_of_inverse_ackermann_for_three_dimensional_cuttings.md#main) · [父体参数](1118_a_parent_partition_with_no_logarithm_in_the_rim_terms.md#main) · [English proof](#english)

<a id="local"></a>

## 1　粗细配额的记号

这一篇把粗参数写为 $u$，$q=u/n$，目标参数 $r=su\le n$，$s\ge1$，目标抽样率 $p=sq$。所有父体统计量先用 $q$ 计。对开内部两两不交的满维紧凸多胞体 $C$，用 $f_C$ 计面数，$a_C$ 计进入开部的原片数乘 $q$，$v_C$ 计各实际片在该体的截面顶点总数乘 $q$，$I_C$ 计开部内实际相交的无序原片对数乘 $q^2$，$x_C$ 计有原边进入开部的原片数乘 $q$。$v_C$ 可用 1118 的稳定上界。令
$$
     \mathcal A(t)=1+\alpha(\lceil t\rceil+2),\qquad
           L(t)=1+\log(2+\mathcal A(t)).
$$

**引理 1。** 在所有父体内部改作精配额 $n/r$ 的切割，所需四面体数为
$$
 \boxed{\displaystyle
 O\left(r^2+mp^3+\sum_C
    \left[f_C+s(v_C+x_C f_C)
       +s^2\big(I_C+x_C a_C+x_C^2\mathcal A(2+s x_C)\big)\right]\right).} \tag{1}
$$
这里用实际原输入，不要求将未作真面的标记全部排除。若来自 1118，只须以上界代替各项，因为原样本的真面不进入开部，非真权至少为 $q$，而入边的标签不在标记表。

<a id="slice"></a>

## 2　何处真的需要短段

依 592 第 2 节和 188 的开格局部核算，父体本身及实际相交的第一笔价是
$$
           C_0\left[r^2+mp^3+\sum_C(f_C+s v_C+s^2 I_C)\right].
$$
一般位置每一真实三重交只在一个开部内。其余逐条原边 $e$ 进入一只 $C^\circ$ 的到访计。只用原三角形的原边，不为裁剪产生的边重新起墙。令 $b_{eC}$ 为 $P_e$ 中、开缝前在 $C$ 内有相对内部端点的其他真实截段数。每条这类短段的标签有原边进入 $C^\circ$，故 $q b_{eC}\le x_C$。整个截面中其他实际截段数不超过 $a_C/q$。

把完整弦单列为一直线组，按 592 式 (3) 的证明，另对短段采用 167 引理 1 的取小项。每次到访的额外费用至多
$$
              C_1 p\big[f_C+s a_C+
                      p b_{eC}\mathcal A(2+p b_{eC})\big].
$$
这里是开缝以前的短段计数。完整弦沿其直线延长，旧凸框的真角及实截点照计；不能把整张截面上的完整弦都乘上 $\mathcal A$。这里按 188 式 (3) 保留一次 $O(r^2)$，包括异标签两竖墙近空隙和内部的双标签支撑。方向在一批父体中共用，按实际边点及空间点只计一次。这避免依赖 592 式 (3) 展示式中已略去的全局二次项。每只父体至多 $3x_C/q$ 次到访，得到 (1)。

对非简单父体可先取严格内缩，微动支撑得到不增面数的一般简单凸框，再作足够小的全体共同方向扰动。只计原开部已有的标签、原边及真实交点。稳定的截面顶点上界包括这些缩框。对 1116 的上部，若用简单化扰动，固定每个原有面的顶平面约束和其接触区。原来不与某张闭片相交的整个闭面，在足够小的扰动后仍不相交；先内缩且仅进一步限制于原开部即可。一个支撑在一个凸截面上仍只给一条边。公共交点按原开部计，极限时用有限覆盖恢复闭父体。$\square$

<a id="thin"></a>

## 3　已有粗四面体时的另一种改法

若另有开部不交的有界粗四面体 $T$，每只至多遇到 $1/q$ 张实际原片。若下述裁剪后每格的局部密度参数 $a_T$ 有统一常数界，全部细分只须
$$
                  O\big(s^2 L(s)\#\{T\}+m p^3\big).              \tag{2}
$$
事实上在各只严格内缩的粗四面体中，只保留真实相交部分，每张片裁出常数边的凸多边形，分为常数张小三角形。对各小片向其相对内点略缩，同源片相互分开。内缩的作用是让真实三重交只为一个开格服务。微扰不增加空交，见 1005 第 1 节的极限论证。对 $n_T$ 张片取参数 $p n_T=O(s)$，不足一时整格已经合格。用 1074 式 (1)，$a_T$ 有界时第二项是 $O(s^2 L(s))$，真三重交合计另付 $O(m p^3)$，得到 (2)。一般情形不能把稠密项直接并到这个常数里。

<a id="dense"></a>

## 4　精配额下稠密余量的准确幂

无条件地，1074 给出的精确可用版本是
$$
                  O_\kappa\big(s^2 L(s)^\kappa\#\{T\}+m p^3\big),
                 \qquad \kappa>1/\eta,                         \tag{3}
$$
其中 $\eta$ 为 1074 中的绝对常数。具体取 $\eta'\in(1/\kappa,\eta)$，局部 $t=p n_T$。对 $a_T=m_T p^3/t^2$ 用
$$
 t^2(1+a_T)^{1-\eta'}L(t)
     \le C_{\eta'} t^2 L(t)^{1/\eta'}+C_{\eta'} m_T p^3.
$$
$t=O(s)$，各片总三重交受 $O(m)$ 控制，得 (3)。切回原四面体和取极限都只增加常数因子。

还可保留总体积中真正出现的三重交数。置 $D=s^2\#\{T\}$，$M=m p^3$，对 $0<\eta'<\eta$ 有
$$
                 O_{\eta'}\left(M+
              L(s)D^{\eta'}(D+M)^{1-\eta'}\right).              \tag{4}
$$
这是在 $t^2(1+a_T)^{1-\eta'}=(t^2)^{\eta'}(t^2+m_T p^3)^{1-\eta'}$ 上用 Hölder。原本合格的格也可按每格一份收费。若 $D$ 随抽样变化，右端可把 $D$ 换为其均值，仍由 Hölder。

<a id="english"></a>

## English proof

Use the local convex parent bound of Note 592 with the short-segment minimum from Note 167, at the finer probability $p=sq$. Each visiting original edge costs $O(p)$ times the number of parent facets plus the scaled count of entering faces and the short-segment term. Each short segment has an original endpoint inside the parent. There are at most three visiting edges per rim owner. This proves (1), with true triples charged to their unique open parents.

For a tetrahedron already satisfying the coarse quota, clip the actual triangles in a strict inner frame and triangulate them at constant cost. In the bound of Note 1074 the local parameter is $O(s)$. Use Young's inequality to absorb the dense term at the price of the fixed power of $L(s)$ in (3). The first power in (2) is available with bounded local density. No inverse Ackermann factor multiplies all through pairs in (1).
