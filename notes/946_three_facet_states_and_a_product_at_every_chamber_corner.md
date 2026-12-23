# 946　每个原侧面三种状态，每个原室的角只付一个乘积

2026-12-23 · [有向平面拼接](944_gluing_signed_planar_sections_at_arrangement_vertices.md#main) · [穿墙费](945_counting_high_dimensional_cuttings_by_planar_terminations_and_crossings.md#main) · [抽样所需的旗数](930_cuttings_from_rim_budgets_and_actual_section_flags.md#main) · [非简单支撑与逆向](947_a_local_flag_formula_even_with_nonsimple_auxiliary_supports.md#main) · [数值核验](../experiments/handbook_20261223/facet_states.py) · [English proof](#english)

<a id="main"></a>

## 1　取消前置的边界配额

沿用 944 的有界框 $W$，把全部 $n$ 张实际单形的支撑 $H_i$ 都列入排列，允许任意多辅助支撑。此篇假定合并排列简单，标签支撑互异。取 $p=r/n$，$1\le r\le n$。以下目标是找一组局部状态，使得一个完全显式的角点和小。无需预先证明任一原块中相对边界或实际访客的数目小。

每个原侧面取一种状态，给定如下值。

| 状态 | 对应几何 | 值 |
|---|---|---|
| $D$ | 关闭，留下墙 | $1$ |
| $A$ | 打通，按本支撑上可能出现一个实际标签付费 | $p$ |
| $Z$ | 打通，不付本支撑的费用 | $0$ |

外壁为 $D$。纯辅助支撑上的打通一律用 $Z$。在 $H_i$ 上与 $T_i$ 相对内部有相对开交的原侧面不能取 $Z$。除此以外只检查框内余维二原面处的四边形。

* 两条相邻邻接边只要都打通，四条必须全打通。
* 四条全打通时，**对边状态相同**。两条互相垂直画出的方向不要求同值。

所以对边被一道真实保留的横墙隔开时，允许一边 $A$ 一边 $Z$。这里的对边指沿同一支撑的两个原侧面。对每个原室 $D_0$ 的每个顶点 $v$，乘其 $d$ 张关联原侧面的值。按室计重，记为
$$
           \Phi_p=\sum_{D_0}\sum_{v\in {\rm vert}(D_0)}
                      \prod_{F\ni v,\ F\text{ 为 }D_0\text{ 侧面}}
                                   {\rm val}(F).                   \tag{1}
$$

**定理 1。** 对任何合法状态，存在开内部冲突至多 $1/p$ 的普通切割，大小至多 $O_d(\Phi_p)$。原室的总数、原排列的支撑数、每块有多少边界进入，都不另乘进此上界。若 $\Phi_p=O_d(r^{d-1}+mp^d)$，便达到手册要求。没有证明这样的状态总存在。

<a id="propagate"></a>

## 2　一个远处访客为什么能用局部传播识别

忽略 $A,Z$ 的区别，用 944 定理 1 得凸块 $C$。在 $H_i$ 上，设 $D_i=C^\circ\cap H_i$ 非空。它是相对开凸集，由原侧面及相应低维面铺成。落在 $D_i$ 中的所有原侧面都打通，并有相同的状态。

确实，在 $D_i$ 中用通用折线连接两个原侧面的内部点。每次只穿过该超平面内的一道余维一分隔，且穿点在 $C^\circ$ 内。对应四边形全部打通，故对边规则逐次传递。若 $T_i$ 遇到 $C^\circ$，则 $\operatorname{relint} T_i$ 在其中有相对开片，能取到一张不能取 $Z$ 的原侧面。于是全片状态为 $A$。反过来，不遇到 $T_i$ 时把整片改成 $Z$ 不会破坏规则。这样既得知所有实际访客均已计入，也给出固定开闭方案下费用最小的 $A,Z$ 赋值。

这一步的传播沿 $H_i$ 在**同一块**中的完整截面。若只在角点附近看是否真的有 $T_i$，一道开通的支撑可能在角点处没有输入却在块的另一端有，直接按零处理会低估费用。

<a id="identity"></a>

## 3　精确的期望恒等式

对每块 $C$，令 $\mathcal A_C$ 为贯穿块、状态为 $A$ 的标签。独立按概率 $p$ 取标签集 $R$，在 $C$ 中仅插入 $\mathcal A_C\cap R$ 的**整张支撑**。不同块可共用 $R$。各块不合并，顶点按所有新室计重，记总数为 $Z_R$。则
$$
                         \mathbb E Z_R=\Phi_p .                    \tag{2}
$$

**证明。** 在原点位 $v$ 附近按 944 的局部立方体描述，某个凸块占一个子立方体，设其中有 $s$ 个自由坐标。它包含 $2^s$ 个原室的角。这 $s$ 张打通的支撑只要有一张在此未重新插入，局部每个新室的锥都保留一条完整直线，故 $v$ 不是它的顶点。若全部插入，就恰好恢复 $2^s$ 个角。全部插入的概率是这些自由坐标上的值的乘积，因每张非零开支撑对应不同标签。其余 $d-s$ 个固定坐标的值为一。新顶点只能是原排列顶点，逐点相加即得 (2)。框壁只固定坐标。$\square$

由简单性，总旗数为 $d! Z_R$。取锥、独立减半和对过载单形的整超平面补切，按 930 §3 得到期望费用 $O_d(\mathbb E Z_R)$。也可由 (2) 对 $p/2$ 再用一次，$\Phi_{p/2}\le\Phi_p$。每个在原块内出现的实际访客已在 $\mathcal A_C$ 中，且只需控制整支撑的开冲突。故无需再补边界访客，定理 1 成立。$\square$

在只有实际支撑的一个虚交点上，若 $d$ 个方向全部打通而都付 $p$，仍需付 $2^d p^d$。这正是整支撑会在原片到不了的地方新造交点的费用。真正需要零因子的地方必须由几何选择保证。

<a id="horn"></a>

## 4　给定哪些角想消掉，可用封闭运算核实

每张原侧面 $F$ 用两位 $u_F,z_F$，对应打通、以及打通且免费。$D,A,Z$ 分别为 $(0,0),(1,0),(1,1)$。局部条件可全部写成正前提的蕴含，外加禁止项。

1. $z_F\Rightarrow u_F$。辅助面再加 $u_F\Rightarrow z_F$。
2. 余维二原面处，相邻两条边的 $u$ 同为一时，令另两条 $u$ 为一。四条 $u$ 都为一且一条 $z$ 为一时，令其对边的 $z$ 为一。
3. 禁止外壁的 $u$ 和第 1 节实际接触处的 $z$。

**推论 2。** 预先指定若干位置的 $u,z$ 必须为一或必须为零。将要求为一的位放入队列，反复补入蕴含的结论。最后若触及禁止项或指定的零，则无解。否则其余位取零就是可行解。每条规则前提数有界，按尚未到达的前提数维护，可在线性于规则和变量数的时间内完成。

这是 Horn 蕴含的直接应用。任意可行解都必须包含每次补入的位，封闭以后剩余规则的前提不全成立。因而还有可回溯的失败记录，每个新增位只记首次逼出它的规则。从冲突位向前取所需记录即可。记录的长度没有先验常数界。

这个算法仅核实**指定的选择**。让某一个角免费意味着可任选其 $d$ 个入射中的一个置 $z=1$。这样的析取并不直接成为上述蕴含规则，同样不能把最小化 (1) 当成一次封闭运算。非简单情形的代价和一般切割的逆向关系见 947。

<a id="english"></a>

## English proof

In a simple arrangement containing all the input supports, give each facet one of three states with prices $1,p,0$. Price one keeps the wall. The two other states open it. Price zero may only be used away from the real simplex. Auxiliary openings are free. In each local square two adjacent openings force all four, and opposite openings agree in price whenever all four are open.

Note 944 gives convex blocks. Inside a block the section by a support is relatively open and convex. A generic path within it propagates the state through fully open squares. Every actual visitor therefore has price $p$ throughout this section. Sample the paid supports independently with probability $p$ and reinsert their whole hyperplanes within the block. At an original vertex, a block locally occupies a subcube with $s$ free directions. It contributes no vertices unless every free direction is reinserted, in which event it contributes exactly $2^s$. This proves the product identity (2). Thinning, pulling and refinement as in Note 930 give the cutting bound without a preliminary rim quota.

With one bit for openness and one for a free opening, the feasibility of prescribed bits is Horn propagation. Choosing which incidence to open for free at each expensive corner remains an optimization problem.
