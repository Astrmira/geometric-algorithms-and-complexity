# 999　用未配对的点表支付完整截面，部分截面只留边界费

2026-12-23 UTC · [单名距离](998_one_price_per_prediction_instead_of_one_price_per_pair.md#main) · [重心例外](993_centers_cost_less_than_the_boundary_in_every_fixed_dimension.md#boundary) · [可选的代表列](983_synchronizing_both_roof_atlases_without_losing_the_column_moment.md#main) · [English proof](#english)

<a id="main"></a>

## 1　给每个角找一只代表点

在固定维 $d\ge2$ 用非退化闭 $(d-1)$ 维输入单形 $T_i$，支撑 $H_i$。一般位置只要求每个点属于至多 $d$ 张支撑。允许额外输入是完整超平面，其相对边界按空集计。

满维闭单形 $\sigma=[v_0,\ldots,v_d]$ 的开部避开 $R$。可把每个 $v_j$ 换成一个代表 $p_j$，另取一个参考点 $s$。坐标和配对都可事后选。写
$$
 \begin{aligned}
     P&=\operatorname{conv}(\sigma\cup\{s,p_0,\ldots,p_d\}),\\
     B(P)&=\{i:\partial_{\rm rel} T_i\cap P\ne\varnothing\},\\
     J_j&=\{i:T_i\cap[v_j,p_j]\ne\varnothing\},\\
     w(I)&=\sum_{i\in I}\mu_i,\qquad
     f_{s,p_j}(i)={\bf1}_{[s,p_j]\cap T_i\ne\varnothing}.
 \end{aligned}
$$
点就取原顶点时 $J_j$ 费用有界。$s$ 可随使用改变。点表的一个名字给 $(s,p_j)$，若一片共用同一个已知的 $s$ 则只需给 $p_j$。

**定理 1。** 在 998 的同一对大小资料中，对所有这些选择同时有
$$
  \boxed{\displaystyle
    w(\{i:T_i\cap\sigma^\circ\ne\varnothing\})
       \le C_d\left(1+w(B(P))+
               \sum_j\big(w(J_j)+D(f_{s,p_j})\big)\right).}        \tag{1}
$$
$D$ 对每个由小资料给定的单名有一致指数矩。于是对大表取用的单形，若所用代表名可按 998 §4 同时找回，重数至多 $b$、概率至少 $\delta$、小表期望长 $K$，则对固定 $t\ge1$，
$$
  \mathbb E\sum_\sigma(1+w(\sigma))^t
       \le C_{d,t}\left[\frac{bK}\delta+
        \mathbb E\sum_\sigma\left(w(B(P))^t+\sum_j w(J_j)^t\right)
                                                        \right].    \tag{2}
$$
式中 $w(\sigma)$ 只按开冲突计。单名不需要列出与它搭配的任何其他角。尤其对完整超平面、不换顶点、固定 $s$ 时，只剩第一项。不同单形可以任意选择哪些点拼在一起，仍需计每点使用次数。

<a id="proof"></a>

## 2　证明

所有线段命中标签的二值向量构成一个 VC 维仅依赖 $d$ 的类。可直接在两端坐标中判断支撑高度的符号和交点是否在输入各半空间内。异号时消去交点参数只用有界个有界次多项式的符号。整段共面时对线段参数的线性不等式比较上下端，仍只用这类符号。将全部固定次数的单项式列成坐标后，$m$ 个输入给 $O_d(m)$ 张超平面，故包括低维面在内只产生 $m^{O_d(1)}$ 份符号表。这里的多项式界可由按面所在的独立等式组分层、再用 993 的分室计数得到。

除去 $B(P)$、所有 $J_j$ 及支撑经过 $s,v_j,p_j$ 任一点的标签。末项的标签总数 $O_d(1)$。任一剩余输入若遇 $P$，便在 $P$ 内给出完整支撑截面。确实 $T_i\cap P$ 在凸集 $H_i\cap P$ 内既开又闭，开性来自没有相对边界点。于是若它进入 $\sigma^\circ$，$H_i$ 在顶点上必有两个严格符号。每个代表与原顶点同号，故 $f_{s,p_j}$ 的这些位不全相同。反过来，位不全相同意味着有实际命中 $P$，再用完整截面和同号关系得到 $T_i\cap\sigma^\circ\ne\varnothing$。

只比较 $f_{s,p_0}$ 与其他 $d$ 个函数即可。非例外位中每个开冲突至少贡献一份差异，所有真位差异都在例外表内。每个真位 $\mu_i\ge1$。按 998 定理 1 支付这些距离，得 (1)。在成功找回时对单形求和，单名费用用条件指数矩。边界项和列项原在大表上确定，除以成功概率前可先移到左边取正部，如 998 式 (3)。这给 (2)。$\square$

<a id="groups"></a>

## 3　局部支撑与同一批代表之间可变的组合

若一组要处理的输入在一只公共凸区 $U$ 内都给完整截面或与之不交，区域内的 $s$ 可以省略。对该组用
$$
                  f_x(i)={\bf1}_{H_i(x)>0}
$$
并在其他标签上置零。需要完整截面那批支撑是小表可读的标签组，且每张都真正遇到区域，或能另计其虚分隔费用。若使用线段版本，整个区域内不相交的标签自动没有命中，区域本身也无需被小表恢复，只需同一批配对所用的 $s$。若 $U$ 不是凸的，不能从 $s$ 和几个角都在 $U$ 推出 $P\subseteq U$。

例如在三维，若能把抬升层的单形分组，各组只需共享一张简单的参考点表，使 $\mathbb E\sum_\sigma w(B(P))^3=O(N)$，再用 983 的代表列支付角高变化，剩下的是未配对点名及各自的取用次数。沿一段原边外推的整个支撑墙可能很长。这里只数实际相对边界进 $P$ 的输入，不数单纯的支撑分隔。尚未给出任意层都有这种分组的证明。

<a id="english"></a>

## English proof

For each vertex choose a representative and use the same reference point for all representatives of one simplex. Let $P$ be their hull with the simplex. Test a label by intersection with the segment from the reference point to a representative. The class of segment tests has bounded VC dimension, by polynomial sign tests in the two endpoints, including a one-variable interval feasibility test in the coplanar case. Lifting bounded-degree monomials reduces the count to the faces of an arrangement of $O_d(m)$ hyperplanes in fixed dimension.

Discard the labels with relative boundary in $P$, those on the short segments to the representatives, and the bounded number of supports through a designated point. Any remaining input that meets $P$ gives the entire plane section, since its intersection is both open and closed relative to that convex section. The representative and its vertex have the same strict sign. A hit in the open simplex is therefore equivalent to disagreement of the reference segment tests, comparing all to the first. All real disagreements are exceptional. The simultaneous bound of Note 998 proves (1). On successful recovery sum the positive excess over the boundary and short-segment terms and use the conditional point moments. This proves (2).

With full hyperplanes and the actual vertices the only cost is the unpaired point table with multiplicities. Inside any common convex region, disjoint inputs automatically give zero in the segment test. A support-sign version needs a known group of labels actually giving full plane sections or an extra charge for false separators. Controlling the relative boundaries in the enlarged hulls is a separate geometric requirement for partial inputs.
