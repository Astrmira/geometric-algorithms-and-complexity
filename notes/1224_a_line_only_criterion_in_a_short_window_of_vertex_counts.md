# 1224　只要求一小段顶点数范围内的直线界

2026-12-24 UTC · [原加权归纳](1158_a_sufficient_sublinear_flat_crossing_condition_for_the_full_cutting_problem.md#weights) · [直线所在的列](1205_only_the_line_column_can_still_amplify_an_unpaid_proper_flag.md#main) · [测试单形](1220_charging_all_simplex_tests_in_the_restricted_arrangement_to_old_local_flags.md#column) · [整段退回真实边界](1223_all_large_cell_flag_costs_return_to_the_rim_mass_instead_of_the_number_of_parents.md#main) · [English proof](#english)

<a id="main"></a>

## 1　单室的充分条件

固定 $d\ge6$，$a=\lfloor d/2\rfloor$。选固定常数
$$
  0< (a-1)\mu < c < \tau <1/4,\qquad \nu>0,\qquad \delta>0 .
$$
只考虑满足下列条件的满维有界简单 $d$ 维多胞体。
$$
          h\le s^{1+\nu},\qquad s^{1+\mu}<v\le s^{1+\tau},        \tag{1}
$$
$h,v$ 分别是面数和顶点数。设对充分大的 $s$，每只这样的多胞体都能选开部不交的闭满维单形划分的有限分布，候选数有仅依赖 $d,s$ 和固定参数的上界。要求
$$
 \begin{aligned}
   |\mathcal D| &\le C\,v^2/s^{1+\delta}
                                                &&\text{逐份},\\
   \mathbb E N(L)&\le C s^{1-\delta}             &&\text{逐条直线}.
 \end{aligned}                                                      \tag{2}
$$
允许新顶点及不共形接缝。第一式也可只要求期望，只要逐份数目有仅依赖固定参数和 $s$ 的一致上界。

**定理 1。** 若 (1)–(2) 成立，则手册第 7 问在维数 $d$ 成立。这里没有要求在 (1) 上证明任何二维或更高维的截面穿越界。若任意给定的 $\nu$ 过大，可减小它。只需一个正值。

<a id="fill"></a>

## 2　上下两端采用不同的填充

沿用 1205 的 $F,Y_i,Y_*=Y_{d-2},U$，令 $Y_{<}=\sum_{j=1}^{d-3}Y_j$。参数 $e>0$ 先取到充分小，依次取 $J,\beta,s$，令面数上界不超过 $s^{1+\nu}$。最后保留禁用阈值 $\theta$ 待定。分类均在严格内框中完成。

* $v\le s^{1+\mu}$。小于等于 $s^{1/2}$ 时用旗标，否则按 1220 取 $\kappa=\mu$ 的填充。这里只用该文证明中的幂次计算，此处 $(a-1)\mu<1/4$ 已充分。对线有严格节省，对低级行来自直线列的系数至多 $s^{(a-1)\mu+2e}$。其他非单点列严格省幂。
* 满足 (1)。用假设 (2)。直线行仍逐条省幂。对 $1\le j\le d-3$ 直接按单形数和局部配额计。按 1223 第 3 节逐室处理，窗壁占优时在 $v^2$ 上用 $v^2\le4v_o^2$，乘 $C_ds z_Q$。全新顶点占优且无真实内交时用 $v^2\le 2vv_R$，乘常数。二者再乘 $C/s^{1+\delta}$，合计除以 $s^{d-1}$ 后至多 $s^{-\delta+e}Y_1$。有真实内交照旧用 $B_sU$。
* $v>s^{1+\tau}$。按旗标填充，连直线在内的各行都直接用 1223，归一化费用至多 $s^{-\tau+e}Y_1+B_s U$。

对第一行总数，第一段使用 1204 式 (6)，其中 $\alpha=1/2$，$\gamma=(a-1)\mu+e$。第二段按上述两种平方和计，窗壁占优的部分**不乘** $C_ds z_Q$，故另付 $O(s^{-1-\delta+e})F$。第三段全为线性大小。于是第一行中禁用的代价仍然只乘 $\theta^{-1}Y_1$，未乘额外规模因子。

<a id="proof"></a>

## 3　先平衡局部量，再选禁用阈值

把各项除以 $s^{d-1}$。在 $e$ 充分小且 $s$ 充分大时，有某 $\xi>0$，使
$$
 \begin{aligned}
 \mathbb EF'/s^{d-1}
  &\le o(1) F+B_s\big(\theta^{-1}Y_1+Y_<+Y_*+U\big),\\
 \mathbb EY'_</s^{d-1}
  &\le s^{-\xi}Y_< +s^{(a-1)\mu+3e}Y_*
                                +B_s(\theta^2 F+U),\\
 \mathbb EY'_*/s^{d-1}
  &\le s^{-\xi}Y_* +s^{-\tau+2e}Y_1+B_s(\theta^2F+U).
 \end{aligned}                                                       \tag{3}
$$
其中 $B_s$ 可以很大但不依赖 $\theta$。输出有统一界，故 1203 的两种漏记仍可照用。用 1188 的次序选全部有限候选的极限及一份共同的下一输入。

写 $Z=Y_<+s^cY_*$。取 $3e<c-(a-1)\mu$ 和 $2e<\tau-c$ 后，后两行给
$$
             \mathbb E Z'/s^{d-1}
                 \le o(1)Z+B'_s(\theta^2 F+U).
$$
先固定 $s$ 令两处 $o(1)$ 小于 $1/8$。用势量 $F+(L/\theta) Z$，先选常数 $L\ge 16(1+B_s)$ 吸收第一行中的局部量，再选 $\theta\in(0,1]$ 足够小使 $LB'_s\theta\le1/8$。有一份确定结果使
$$
 F'+(L/\theta)Z'
       \le \tfrac12s^{d-1}\big(F+(L/\theta)Z\big)+C_s U .
$$
由 1158 的起步、有限次迭代和终次极限即得所求界。这里 $U$ 的 $mp^d$ 项在逆向求和时也有几何衰减。$\square$

<a id="scope"></a>

## 4　六维为何仍需新估计

六维可例如选 $\mu=1/64,\ c=3/64,\ \tau=1/16$。写 $v=s^{1+t}$。已有 1219 选择 $x$ 稍大于 $s^t$，会用约 $v s^{2t}$ 的规模。此处只须在 $1/64<t\le1/16$ 上把规模控制在 $v s^{t-\delta}$ 之内，同时保留直线的严格节省。这是一个充分条件，不能由六维切割问题的肯定答案反推，也没有假定更高维满足它。

<a id="english"></a>

## English proof

Use Note 1220 below the window (1). The amplification from the old line column to the sum of lower rows is at most $s^{(a-1)\mu+3e}$ after normalization. Within the window use the line hypothesis for the line row. For every lower row use the quota cap, the marked second moment for chambers dominated by new vertices, and the wall moment times $s z_Q$ for wall-dominated chambers. The factor $s^{-1-\delta}$ in (2) yields a saving in both estimates. Above the window use flags and return every row to the old rim mass at rate $s^{-\tau+e}$ by Note 1223.

The resulting inequalities are (3). In $Z=Y_<+s^cY_*$ the two crossover coefficients now save powers. For fixed large $s$, weight $Z$ by $L/\theta$ and choose $\theta$ small last. The two-rim errors cost only $O_s(L\theta)F$. This gives the deterministic contraction and the cutting bound by Note 1158.
