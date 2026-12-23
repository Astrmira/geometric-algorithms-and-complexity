# 958　完整匹配面若不能降价，必有对岸原边界承担费用

2026-12-23 · [完整交点](955_full_crossings_charged_to_interfaces_with_an_unmatched_corner.md#main) · [三类费用](957_three_weighted_defects_without_a_rim_quota_or_signed_displacements.md#main) · [切开完整旗](930_cuttings_from_rim_budgets_and_actual_section_flags.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一条不含预设标记的估计

固定 $d\ge2$，取 957 的简单支撑表、凸分割和所有输入。原块 $C$ 上只列实际开访客 $\mathcal A_C$，记
$$
 u_C=\#\{i:\operatorname{relbd}T_i\cap C^\circ\ne\varnothing\},
 \qquad f_C=\#\{\text{原块 }C\text{ 的侧面}\},\qquad
 v_C=|\operatorname{vert}C|.
$$
取 $a=p/2=r/(2n)$。用同一个独立入样率 $a$ 的标签样本，在每块内补入本块入样访客的整支撑。$z_C$ 是块内所得凸室按室计重的期望顶点数，$Z=\sum_C z_C=\Phi_a$。由 946 及各项次数至多 $d$，
$$
               \tau=O_d(Z),\qquad f_C\le v_C\le z_C.              \tag{1}
$$
第一式使用 $\Phi_p\le 2^d\Phi_a$。第二式用简单性、每面至少 $d$ 个点及完整切面不降低总顶点数。

称分割在合并下局部最小，若沿一张完整共同侧面把两块合为一块、重取实际访客，均不能严格减小 $Z$。这里没有标记保护或原边界配额。用 955 §4，每次这样的合并合法。在给定支撑表上，从任何初始分割出发只作严格降价的合并，块数递减，有限步到达局部最小。没有声称不同次序会给出相同的剩余分割。

对共享完整侧面 $F$ 的块对 $C,D$，令 $w_F$ 为在 $F$ 内只补入两块**共同**的入样访客支撑时，该面上各小室按室计重的期望顶点数。以 $u_C^*$ 记 $u_C$ 的闭触版，即用 $C$ 代替 $C^\circ$。记 $b_0$ 为 955 中**原分割**的内部失配角点数，$h$ 为内部支撑表大小。

**定理 1。** 在合并下局部最小的任意分割上，
$$
  \boxed{\displaystyle
        \sum_{F=C|D}\frac{w_F}{z_C z_D}
                 =O_d\left(a\sum_C u_C^*\right)
                 =O_d\left(r(1+h)^{d-2}\right).}                 \tag{2}
$$
求和对完整共同面，每对一次。特别对任何 $K,T\ge1$，
$$
 \boxed{\displaystyle
  \tau=O_d\left(
     T\left[(1+h)^{d-1}+b_0+K^2r(1+h)^{d-2}
                         +\sum_{z_C>K} f_C\right]
                        +\sum_{z_C>T v_C} z_C \right).}          \tag{3}
$$
若 $h=O_d(r)$，取固定 $K,T$ 时，只需另控原分割的 $b_0$、高价块的**侧面总数**及补入费用远大于原顶点数的块的**实际补入总价**。推导中没有对同时跨过很多原面的一张原片反复收取整片价格。式 (3) 尚未在所有输入上给出手册预算。

<a id="merge"></a>

## 2　两岸重新定价

设 $E=C\cup D$，$\operatorname{aff} F=H$。令
$$
  W_{D\to C}=\{i\in\mathcal A_D\setminus\mathcal A_C:
                                      H_i\cap C^\circ\ne\varnothing\},
             \qquad \lambda_{D\to C}=a|W_{D\to C}|.
$$
$W_{C\to D}$ 同理。在下述一般位置条件下，
$$
                       |W_{D\to C}|\le u_D.                       \tag{4}
$$
若某个这样的 $T_i$ 不碰 $D^\circ$ 内的原相对边界，它就填满 $H_i\cap D^\circ$。取 $H_i$ 在两块各自开部的点，连线在 $E^\circ$ 内穿过 $F$ 的相对内部。横截位置是 $T_i$ 的点，又不能是 $T_i$ 的相对内点，否则会进入 $C^\circ$。要排除恰好在那里终止的情形，须用以下一般位置条件。

**约定。** 对每个 $i$ 和每个不同于 $H_i$ 的内部支撑 $H$，要求 $H\cap H_i$ 不包含 $T_i$ 的一整道相对侧面。可在指定框及有限支撑表上先检查此条件。若用了恰好通过原边界的辅助面，则改用下段的闭触计数。满足条件时，$H_i\cap\operatorname{relint}F$ 有相对开片，不能全在 $T_i$ 的相对边界上。故 (4) 成立。

允许支撑经过原边界时，定义闭接触数
$$
              u_C^*=\#\{i:\operatorname{relbd}T_i\cap C\ne\varnothing\}
$$
此时 (4) 改为 $|W_{D\to C}|\le u_D^*$。式 (2) 采用这个版本。每条 $(d-2)$ 维相对侧面被 $h$ 张支撑在其仿射包内切成至多 $O_d((1+h)^{d-2})$ 个各维原面。包含整个仿射包的约束略去。每个相对开面上，原块的闭接触集合不变，数目至多 $2^d$，因为整体排列简单。在相对侧面自身的边界处也可按照相同方法限制。故总有
$$
                   \sum_C u_C\le\sum_C u_C^*
                           =O_d(n(1+h)^{d-2}).                  \tag{5}
$$

**引理 2。** 在一对不能降价的完整共同面两侧，有
$$
          w_F\le O_d\big(\lambda_{D\to C}z_C+
                                     \lambda_{C\to D}z_D\big).    \tag{6}
$$

**证明。** 将重新定价分成两步。先保留 $F$，在两块分别补入所有从对岸新增的入样访客支撑。随后若 $H$ 自身没有作为新开访客入样，就撤掉 $F$。只有 $H$ 自己的输入可能在合并后第一次进开块且原来不进任一开块。任何其他支撑上的片在 $E^\circ$ 中都有相对开片。故所得确实是合并后按新访客表作的完整排列。

先看第一步。若 $\lambda_{D\to C}\le1$，新标签与原块的旧入样独立。固定旧排列，对其中任一简单凸室 $P$，给出 $l$ 张入样新平面。多付的顶点数至多
$$
                O_d(v(P))\sum_{j=1}^d\binom lj .                \tag{7}
$$
事实上用到 $j\ge1$ 张新平面的每枚新顶点，还用一张 $j$ 维旧面，每个指定组合至多一点，按新室计重至多 $2^d$。简单多胞体各维面总数为 $O_d(v(P))$。原顶点不会被新平面经过。对二项抽样中的 $l$ 取期望，再对旧排列求期望，第一步在 $C$ 上增加至多 $O_d(\lambda_{D\to C}z_C)$。对岸同理。

第一步之后，$F$ 上两侧有相同的完整排列。确实凡进入 $F$ 相对内部的整支撑在两块都进开部。该面上总顶点数至少等于只用共同标签时的总顶点数。若撤面，每个面内小室的每个顶点在两侧各消去一次。这里的顶点包括小室落在 $F$ 边界的顶点，因为简单性保证去掉 $H$ 后仍有一个自由方向。也可以把合并后的每个室重新沿 $H$ 整切来计。$H$ 自己的标签若有，是独立的一次试验。故第二步期望至少省 $2(1-a)w_F\ge w_F$。局部最小性给出 (6)。

若任一个 $\lambda$ 大于一，不用展开 (7)。只补共同标签得到的 $F$ 上顶点数按一侧凸室的关联计，至多该侧完整排列顶点总数。故 $w_F\le\min(z_C,z_D)$，直接得到 (6)。$\square$

<a id="sum"></a>

## 3　跨面相加与范围

由 (6) 两侧除以 $z_Cz_D$。从 $D$ 转给各邻居的项合计至多
$$
                  O_d(a u_D^* f_D/z_D)\le O_d(a u_D^*).
$$
整面相邻只用每侧面一次。用 (5) 得 (2)，在 (4) 的一般位置条件下可用开触版本。

沿每条 $z_C,z_D\le K$ 的完整共同面，$w_F\ge1$，故其总数为 $O_d(K^2 r(1+h)^{d-2})$。余下完整共同面不超过 $\sum_{z_C>K} f_C$。现在对原分割在 955 中取全部标记为空，得
$$
    \sum_C v_C=O_d\left((1+h)^{d-1}+b_0+
               K^2 r(1+h)^{d-2}+\sum_{z_C>K} f_C\right).
$$
按 $z_C\le T v_C$ 与其反面拆分 $Z$，用 (1) 即得 (3)。$\square$

当辅助支撑通过原边界，闭触修正不能当成原来的开触。即使只有一张在跨面处终止的访客，一侧补平面、另一侧不补的现象也会出现。式 (3) 与 (2) 最右侧的统一估计不需要避开这一情形。

<a id="english"></a>

## English proof

Use actual visitors and activation probability $a=p/2$. Let $z_C$ be the expected vertex count in block $C$ after insertion, counting incidences with all new cells. Consider a partition locally minimal under merging a whole matching facet. Merging imports into $C$ only the private visitors from $D$ whose supports enter $C$. Every import meets $D$ with its original rim, allowing closed contact. The total number of such rim incidences over the whole partition is $O_d(n(1+h)^{d-2})$ by restricting the support arrangement to each rim.

Keep the old interface temporarily. If the expected number of imports is at most one, the new vertices in each old cell use a nonempty subset of at most $d$ imports and an old face. Simplicity and the binomial moments bound the expected increase by a dimension constant times that expected number times the old price. Removing the matching facet saves at least its common-visitor section price in expectation, since its own label is selected independently with probability at most one half. For larger import rates the common section price is already bounded by either block price. This proves (6). Divide by the product of the two block prices and sum. Each block has at most $z_C$ facets. This gives (2) with closed rim incidences in general, or open incidences under the stated transversality assumption. Apply Note 955 with empty marks and split at the two thresholds to obtain (3).
