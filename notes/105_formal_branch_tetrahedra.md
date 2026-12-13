# 105　空四面体的任意比例定理，Lean 复核

[BranchCounts.arbitrarily_small_independence](../lean/analysis/EpsNetsAnalysis/BranchCounts.lean) 给出

$$
 \forall d\in\mathbb N_{>0}\ \exists P\subset\mathbb R^3,\quad
 0<|P|<\infty,\qquad
 |S|>|P|/d,\quad S\subseteq P
 \ \Longrightarrow\ S\text{ 含一个相对 }P\text{ 严格空的四面体}.
$$

用单射 $p:\iota\to\mathbb R^3$ 表示点集。四个接触点仿射无关、半径平方正、其余所有点严格在球外，见 [BranchLift.Delaunay](../lean/analysis/EpsNetsAnalysis/BranchLift.lean)。[104](104_pair_branch_tetrahedra.md) 的收敛速度和位数使用多叉树的显式公式。形式化走定性二叉版本。

## 二叉版本的不变量

把点 $(x,y,z)$ 的高度暂取为 $x^2$，在参数 $t$ 看平面投影 $(x,x^2-ty+t^2z)$。需要同时保持两类有限条件。

1. 对每对编号 $a,b$，有固定 $t$，使每一叶内该对在全表投影上都是严格下支撑边。
2. 已得到的指定四元组有支撑式 $x^2-c_0-c_1x-c_2y-c_3z$，对所有保留参数都满足 $2tc_2+c_3<t^2$。

[BranchAlphabet](../lean/analysis/EpsNetsAnalysis/BranchAlphabet.lean) 从空表加到任意大小。新点 $(u,1/r^2,1/r^3)$，$u$ 是新横标。固定正参数时其高度趋于正无穷。换成 $t=r^2(u-a)^2$，它趋向抛物线在旧横标 $a$ 的切线。

要压低一对编号的同时出现次数，取略偏离其参数、避开全部保留参数的 $s$，旧严格比较仍成立。用 [BranchSplit](../lean/analysis/EpsNetsAnalysis/BranchSplit.lean) 做两份缩小的拷贝
$$
 (h x,h^2 Y),\qquad (1+h x,D+h x V+h^2Y),\qquad
 Y=(y,z),\quad D=((2+e)/s,(1+e)/s^2),\quad V=(4/s,2/s^2).
$$
$e>0$ 很小。旧支撑式在另一份处的极限余量为 $1-(c_2,c_3)\cdot D$ 或 $1-(c_2,c_3)\cdot(V-D)$。两者都正，对旧投影边还用 $(s-t)^2>0$。

[BranchCross](../lean/analysis/EpsNetsAnalysis/BranchCross.lean) 在两份中各任选一条目标边。四点的接触方程每一边先差分再除以 $h$，极限解为 $(0,0,s,-s^2)$。这对所有保留参数满足第二项。两份内其余点的严格号用消去截距和斜率的三点行列式，缩放后恰乘 $h^4$。因此新四元组严格支撑。[BranchDuplicate](../lean/analysis/EpsNetsAnalysis/BranchDuplicate.lean) 对所有旧边、旧四面体、新四面体取统一小参数。

每次复制，独立集在至多一份里能有叶同时取到目标对。形式化中对 $k=2d$ 个编号的每个有序异号对重复复制 $k^2$ 次，使该对的出现比例至多 $2^{-k^2}$。每叶的入选数至多一加所含异号对数，合计至多两倍叶数。最后把所有点送到 $(x,ry,rz)$，平方范数在 $r\to0$ 时趋于 $x^2$。解非奇异的四点方程，得到同一批严格空球。

## 一般位置和刻面横截

[BranchPerturb](../lean/analysis/EpsNetsAnalysis/BranchPerturb.lean) 在小扰动后重解球方程，保持每个已有的严格空四面体。[BranchGeneral](../lean/analysis/EpsNetsAnalysis/BranchGeneral.lean) 对所有互异的四元组、五元组逐个排除行列式为零。沿通往一个非退化标准配置的线段取参数，非零多项式在零的右邻域中没有其他根。定理 `general_forcing` 给出一般位置版本。

[BranchInscribed](../lean/analysis/EpsNetsAnalysis/BranchInscribed.lean) 用逆立体投影，证明下列有限点集形式的 [Dobbins–Lee 猜想 1.4](https://arxiv.org/pdf/2603.16298#page=3)。对每个正整数 $d$，存在 $n\ge5$ 个互异的四维单位球面点，每个点单独可由支撑超平面切出，任五点仿射张成四维。若 $S$ 命中每个能由一个支撑超平面恰好切出的四点集，则
$$
                         d(n-|S|)\le n .
$$
入口为 `facet_transversal`。上述条件使凸包满维且单纯，恰切四点的支撑面就是它的刻面。Lean 直接使用这些点与仿射函数的条件，不依赖多胞体库对面格的定义。

[十项审计](../lean/analysis/checks/BranchTetrahedra.lean) 仅含 `propext`、`Classical.choice`、`Quot.sound`。

~~~sh
cd lean/analysis
lake build EpsNetsAnalysis.BranchInscribed
lake env lean checks/BranchTetrahedra.lean
~~~
