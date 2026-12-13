# 38jv　完整 2b 的精确阶与全链条形式化

## 1　统一命题

给定 \(0<l<h<\infty\)，\(0<\varepsilon<1\)，写 \(r=1/\varepsilon\)。在所有非空有限点集 \(P\subset\mathbb R^2\) 上取最坏值，要求网 \(N\subseteq P\) 命中每枚含至少 \(\varepsilon |P|\) 个点的轴平行椭圆，水平半轴与竖直半轴之比在 \([l,h]\) 内。最坏最小网大小为
\[
                 \boxed{\Theta_{l,h}\!\big(r\alpha(r)\big).}        \tag{1}
\]
这里 \(\alpha(x)=\min\{d\ge1:A_d(3)\ge x\}\)，\(A_1(j)=2j,\ A_{d+1}(1)=2,\ A_{d+1}(j+1)=A_d(A_{d+1}(j))\)，与 [38jn §1](38jn_formal_proof_and_second_moment_for_full_2b.md) 一致。

[Sharp.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Sharp.lean) 中的 `sharp_bucket` 同时证明如下两条，常数在指定 \(\varepsilon,P\) 之前确定。

* 存在只依赖 \(l,h\) 的正数 \(C\)。对每个 \(\varepsilon\) 与每个非空有限 \(P\)，同一张网可以同时处理开、闭椭圆，大小至多 \(C r\alpha(r)\)。轴比允许等于桶端点。由 [BucketNet.lean](../lean/analysis/EpsNetsAnalysis/TwoB/BucketNet.lean) 的 `net_window_steps`，若 \(h\le2^b l,\ b\in\mathbb N,\ b\ge1\)，则可以取 \(C\le C_0 b\)，其中 \(C_0\) 为绝对常数。
* 对每个 \(\varepsilon\)，存在一个非空有限 \(P\)，在这个 \(P\) 上，即使仅要求命中严格重、轴比严格在 \((l,h)\) 内且共同包含原点为内点的椭圆，仍有
  \[
                |N|>r\alpha(r)/1\,600\,000 .
  \]
  只使用开椭圆就有该下界，只使用闭椭圆也有。两种说法共用同一批点，并不要求下界中的 \(N\) 同时完成两项任务。

轴比桶的正宽度只对下界是必要的。桶可事先固定得任意窄。用 \([1/c,c]\) 得每个固定 \(c>1\) 的精确阶，且上界可取 \(O((1+\log c)r\alpha(r))\)。不推断 \(c\) 随 \(r\) 变化时此因子最优。零宽桶的最坏值为 \(\Theta(r)\)。区间宽度的精确分界、最坏值的取得和原有胖度谓词见 [38jw](38jw_single_ratio_and_exact_finite_extrema.md)。正宽桶还可用整数点、整数中心及正整数半轴实现最坏值，见 [38jx](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md)。若 \(P\) 为空，严格重约定下取空网即可。在非严格重约定下，所有范围都达到零门槛，故该约定的定理明确限制 \(P\) 非空。

**完整 2b 的原猜测为假。** [Goal.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Goal.lean) 中 `full_two_b_false` 单独否定了允许桶常数和起始门槛均依赖 \(l,h\) 的线性强网断言。`fixed_bucket_upper` 和这一取反命题使用同一个开椭圆谓词 `SemiAxisEllipse2.contains` 和同一个 `StrongNetAtLeast`。

**直接核对题面。** [Question.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Question.lean) 中的 `question` 只用实数、有限集和显式椭圆方程写出线性上界及其精确分界。`counterexample` 则先给出同一批点，再对每个预算内候选网给出漏掉的严格重椭圆，并保证所有输入点都不在这枚椭圆边界上。无需展开项目自定义的范围族或网的定义。

**数据与查询都可以局部化。** [38jy](38jy_local_ellipses_and_exposed_convex_data.md) 把反例的中心和半轴限制在同一枚椭圆的任意小邻域内。[38jz](38jz_one_smooth_arc_for_all_thresholds.md) 进一步把所有门槛的输入限制在一条预先固定、曲率处处非零的光滑弧上。[38ka](38ka_analytic_arcs_and_infinite_order_contact.md) 证明固定实解析紧弧必有线性强网，并给出固定光滑弧上超线性下界所必需的无限阶接触条件。

### 只检验线性界是否成立

这一问可以跳过逆 Ackermann 函数的全部估计。取整数 \(d\ge24000\) 为每列的冻结行数，端口宽度为 \(2^{d+1}\)。即在 38jl 中取总出现次数 \(d+1\)，在 38jn 中取 \(r=d,\ M=2^d,\ m=2M\)。记 \(n\) 为抽样前的冻结行总数。

1. [38jl (16)](38jl_recursive_realization_by_full_cubics.md) 中同一组全轴三次式能把长行切成短行。关键在于常数项 \(-\kappa b_i^2\) 使旧端口附近的排序由严格凹的二次函数 \(y\mapsto\tau y-y^2\) 控制。误差小于预留比较间隔的三分之一，故可将任意指定连续段提到其余名字上方。从一端起每 \(2^d\) 项切一段，末段可短。两列原本至多共用一行，切分后仍然如此，且行度至多为 \(2^d\)。由 38jn (2)，总关联数至少为 \(2^{d-1}n\)。
2. [38jn (4)](38jn_formal_proof_and_second_moment_for_full_2b.md) 给出同一个保留行集 \(R\)。任何至多 \(n/100000\) 个保留行组成的集合，都漏掉一列，而该列在 \(R\) 上仍至少有 \(d/4\) 行。这里先选 \(R\)，再对所有候选网同时保证结论。
3. 由 [38jm (6)](38jm_superlinear_strong_nets_in_every_ellipse_bucket.md) 或 [38jy (6)](38jy_local_ellipses_and_exposed_convex_data.md)，可将同一张有限表逐项严格搬进任意正宽桶。取 \(a=\min(\varepsilon_0/2,1/8)\)，令 \(\varepsilon=ad/n\)。因 \(d\le n\)，有 \(0<\varepsilon<\varepsilon_0\) 且 \(\varepsilon|R|\le ad<d/4\)。每张原始强网都满足 \(\varepsilon|N|>ad/100000\)，令 \(d\) 任意大即可。具体的非空性与计数条件见 [38jn §§2–3](38jn_formal_proof_and_second_moment_for_full_2b.md)。

## 2　证明路线

下界的几何递归、二阶矩、分离副本及真实椭圆嵌入见 [38jl](38jl_recursive_realization_by_full_cubics.md) 与 [38jn](38jn_formal_proof_and_second_moment_for_full_2b.md)。只需这两篇及所引用的三次下图嵌入就能证明线性界不成立。下文上界独立于反例构造。

[38js](38js_sharp_primal_strong_nets_in_fixed_ellipse_buckets.md) 是一版使用有限 LP 和平面图计数的推导。这里说明与 Lean 一致的第二版。它以 [38jt](38jt_integer_reweighting_and_blocked_alternation_bounds.md) 的确定性重加权和三阶序列证明、[38jr §§1–3](38jr_marked_alternations_and_one_sided_repairs.md) 的分侧修补、[38ju](38ju_chord_gradient_and_first_vertex_charging.md) 的弦比较和抽行为基础。它不依赖 LP 对偶、外部并集复杂度定理、一般位置的相交定理或平面图边数公式。

只需处理 \(1\le a/b\le2\) 的归一桶。先对全部重迹各取一个实际查询代表，允许其中有开有闭，得到有限个标签。对其中任意子族及任一有限副本集 \(X\)，用投影 \(p:X\to P\) 表示重数，令 \(C_i\) 为在副本集上计算的完整迹。记 \(n=|X|\)。为应用 38jt，只须在任意满足
\[
              128\mid k,\qquad 0<k\le n,\qquad k\le |C_i|<2k
\]
的计数层上分组，给出三条性质。

1. 每组有一个公共行序和公共子集 \(Y\)，每个标签标记 \(B_i\) 为 \(C_i\) 在 \(Y\) 内一段序区间上的限制，且 \(|B_i|\ge k/8\)。
2. 同组两列之间禁止五行严格递增地交替落在 \(B_i\setminus C_j,\ B_j\setminus C_i\)。负项按完整迹检验。
3. 在小交量及二阶矩界下，各行所属不同组数之和至多 \(An/32\)。常数按 38ju §4 确定。

第 1、2 条给出 [OrderStrip.lean](../lean/analysis/EpsNetsAnalysis/TwoB/OrderStrip.lean) 的 `Strip`。连同第 3 条就是 [LayerPlan.lean](../lean/analysis/EpsNetsAnalysis/TwoB/LayerPlan.lean) 的 `Layer`。组与标记允许随上述计数层变化，在其内部对分离子族验算时保持不变。原始数据点、完整成员关系和允许取网点的原始集合不随权重改变。

## 3　不改变判定表的严格化

令 \(R_E(x)=((x_1-h_E)/a_E)^2+((x_2-t_E)/b_E)^2\)。对任一标签，把成员的 \(R_E\) 值和 \(0\) 放在一侧，另一侧取非成员的值和 \(2\)。无论原先是开还是闭判定，左侧最大值都严格小于右侧最小值。取中间数 \(d\)，两半轴乘 \(\sqrt d\) 后所有比较均严格，且轴比不变。此步骤也覆盖空迹和全员迹。

给各副本不同的实数编号 \(\lambda_x\)，把 \(p(x)\) 换成 \(p(x)+s(\lambda_x,\lambda_x)\)。有限多个正负比较在全部充分小的 \(s>0\) 下保持不变。某两行原来坐标相等时，移动后立即不同。原来不等时，由连续性在充分小范围内仍然不同。取同一个 \(s\)，使横标和纵标分别单射。不要求无三点共线，也不必微调相切椭圆。此后用微移坐标讨论几何。最后沿副本编号投回，任何已命中的完整迹仍被命中。

见 [ChartOpen.lean](../lean/analysis/EpsNetsAnalysis/TwoB/ChartOpen.lean) 的 `strict_ellipse`、`shift_injective`、`strict_model`。重加权步骤自身在 [GuardInduction.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GuardInduction.lean) 处理同一个输入点的任意次数复制。

## 4　组、颜色与标记

用 \(s=2^j\le a<2s\) 确定尺度。此时 \(s/2\le b<2s\)。对每个参数 \(w\in\{h,t,a,b\}\) 记箱号 \(\lfloor32w/s\rfloor\)。

另有八种方向，由是否交换坐标、是否分别反射两坐标给出。对每个内点，归一化后两坐标不可能绝对值都大于 \(3/4\)。故至少一种方向能使该点满足
\[
                        0\le x-h\le3a/4,\qquad y\ge t.             \tag{2}
\]
这里和下节默认使用变向后的物理坐标与相应中心、半轴。每列固定一种至少保有八分之一成员的方向。尺度号、四个变向前的参数箱号和该方向共同确定组。把尺度号取模 \(9\)，四个箱号各取模 \(256\)，保留方向，得到颜色，至多 \(J=9\cdot256^4\cdot8\) 种。

同色列若尺度不同，则大水平半轴与小水平半轴之比大于 \(2^9/2=256\)。由 [38ju 命题 1](38ju_chord_gradient_and_first_vertex_charging.md)，真实独占弦不能在内部相交。若尺度相同，且两条弦在内部相交，由凸性存在共同内点。此时各中心坐标差的绝对值小于 \(4s\)，两半轴对应差也小于 \(4s\)。故对应箱号相差至多 \(128\)，取模相同迫使箱号相同，因而同组。相应的第三条性质由 38ju (3) 和该篇 §4 得证。该计数一直用变向前的坐标。

同一组使用相同的变向，组内各成员按变向后的物理横标排序。对每组取共同子集 \(Y\)，要求其中每行对**每一列**都满足
\[
                  |(x-h)/a|\le7/8,\qquad (y-t)/b\ge-1/8 .        \tag{3}
\]
对同组任意 \(E,F\)，四个参数的对应差都小于 \(s/32\)，这不超过 \(F\) 任一半轴的 \(1/16\)。故满足 \(E\) 的 (2) 的点，对 \(F\) 而言有
\[
  |x-h_F|/a_F\le1/16+(3/4)(1+1/16)=55/64<7/8,\qquad
                  (y-t_F)/b_F\ge-1/16 .
\]
这证明 (2) 中的那些点都在 \(Y\) 内。因此 \(B_E=C_E\cap Y\cap\{x\ge h_E\}\) 有至少 \(k/8\) 行。它在 \(Y\) 上仅截一个后缀，给出第一条性质。对应 [ChartTurn](../lean/analysis/EpsNetsAnalysis/TwoB/ChartTurn.lean)、[ChartGrid](../lean/analysis/EpsNetsAnalysis/TwoB/ChartGrid.lean) 和 [ChartLayer](../lean/analysis/EpsNetsAnalysis/TwoB/ChartLayer.lean)。

## 5　五项禁形的实数证明

取同组的两列，令 \(E\) 为变向后水平中心较小者，另一列为 \(F\)。若五项交替存在，每个正项的横标都在相应中心右侧，故所有行都满足 \(x\ge h_E\)。写
\[
            u=(x-h_E)/a_E,\qquad v=\sqrt{1-u^2},\qquad
            Q=(x,t_E+b_E v).
\]
由 (3) 有 \(0\le u<1,\ v>1/4\)。在五行上比较
\[
                         R_F(Q)-1.                               \tag{4}
\]
若该行的点属于 \(B_E\setminus C_F\)，则 \(Q\) 严格高于该点。该点在 \(F\) 外，(3) 排除了位于下弧下方的情形，它的纵标高于 \(F\) 的纵中心，故 (4) 严格为正。若属于 \(B_F\setminus C_E\)，则 \(Q\) 严格低于该点且仍在 \(F\) 纵中心之上，因为 \(|t_F-t_E|\le b_E/16\)。此时 (4) 严格为负。只用到了参考列 \(E\) 的右半弧，另一列不必处于自己的右半边。

沿 \(E\) 的边界，消去 \(v^2=1-u^2\) 后，(4) 的形式为 \(H=A u^2+B u+C+Dv\)。以下证明 \(H\) 或 \(-H\) 都不能在五个递增的 \(u\) 上呈现 \(+,-,+,-,+\)。

对四个递增横标，令
\[
   m_{ij}(f)=\frac{f_j-f_i}{u_j-u_i},\qquad
   L(f)=m_{12}(f)+m_{34}(f)-m_{13}(f)-m_{24}(f).
\]
四个值在 \(L\) 中的系数符号为 \(-,+,-,+\)。所以首四项与末四项的 \(L(H)\) 必异号。另一方面 \(L\) 消掉所有至多二次的多项式，只剩 \(D L(v)\)。

令 \(z_i=u_i/(1+v_i)\)，有 \(0\le z_1<\cdots<z_4<1\)。由 \(u_i^2+v_i^2=1\) 直接展开可得
\[
   m_{ij}(v)=-\frac{z_i+z_j}{1-z_i z_j},\qquad
   m_{i2}(v)-m_{i3}(v)=
      \frac{(z_3-z_2)(1+z_i^2)}{(1-z_i z_2)(1-z_i z_3)}
                   \quad (i=1,4).
\]
后式从 \(i=1\) 到 \(i=4\) 分子严格增大，两正因子组成的分母不增。因此 \(L(v)<0\) 恒成立，矛盾。这个过程也包含 \(D=0\) 的情形。见 [ArcSecant](../lean/analysis/EpsNetsAnalysis/TwoB/ArcSecant.lean) 和 [ArcEllipse](../lean/analysis/EpsNetsAnalysis/TwoB/ArcEllipse.lean)。至此三条性质均已满足。

## 6　合并与量词核对

不等式 \(R_E(p)<1\) 是对 \((x,y,x^2,y^2,1)\) 的线性检验。严格化保留整张有限表，所以开闭混合标签的迹增长也由同一检验控制。对固定 \(m\ge1\) 个样本位置，形式证明用上界 \((m+1)^8\)。局部后缀迹额外交一个固定行集和一条一维门槛，仍可使用现有 [有限强网定理](../lean/analysis/EpsNetsAnalysis/SampleUpper.lean)。这里的 VC 步骤仅用于常数比例的交量，不在 \(\alpha(r)\) 外另乘一层对数。

由 [38jt §5](38jt_integer_reweighting_and_blocked_alternation_bounds.md)，归一桶内对于每个非空输入，能用至多 \(C_0 r\alpha(r)\) 个输入点命中所有重迹。若无重迹，空网适用。每个跨度不超过二倍的区间 \([d,2d]\) 只须将所有横标及水平半轴同除以 \(d\)，应用归一桶结论。用 \(b\) 个相邻区间覆盖 \([l,h]\)，合并至多 \(b\) 份原始网即得结论。对应 [ChartGrowth](../lean/analysis/EpsNetsAnalysis/TwoB/ChartGrowth.lean) 与 [BucketNet](../lean/analysis/EpsNetsAnalysis/TwoB/BucketNet.lean)。

| 核对内容 | Lean 声明或定义 |
|---|---|
| 原始输入点子集，重门槛采用 \(>\) 或 \(\ge\) | `StrongNet`、`StrongNetAtLeast` |
| 实数半轴及其正性，轴比在开区间且含坐标原点 | `SemiAxisEllipse2`、`Bucket`、`inside`、`closedInside` |
| 开闭混合标签、桶端点也允许 | `Upper.Window`、`Upper.hit`、`Upper.windowHit` |
| 禁止任意桶依赖线性常数和起始门槛 | `full_two_b_false` |
| 跨所有门槛的定量下界 | `inverse_ackermann_lower`、`bucket_both` |
| 带二进分桶费用的上界 | `Upper.net_window_steps` |
| 原开椭圆查询、非严格重门槛的上界 | `fixed_bucket_upper` |
| 原有 `isFat` 谓词 | `fat_lower`、`fat_upper` |
| 同一个逆函数下的匹配定理 | `sharp_bucket` |
| 正宽与零宽的分界、最大值的取得 | `interval_dichotomy`、`exact_order`、`fat_exact_order` |
| 开闭及端点约定的逐迹等价 | `window_open_table`、`window_inner_table` |
| 有限全整数证书、精确最值 | `Integral.integer_counterexamples`、`Integral.integer_exact` |
| 局部反例、每点严格暴露 | `Patch.table`、`Patch.local_failure` |
| 同一条固定光滑弧、所有门槛 | `Patch.smooth_patterns`、`Patch.arc_failure` |
| 解析弧的线性界及无限阶接触 | `Carrier.analytic_linear`、`Carrier.contact`、`Carrier.separation` |

## 7　复核范围

可先按[独立复核指南](../lean/analysis/checks/TwoB.md)收集本地源码。在 `lean/analysis` 下执行 [38jn §7 的三条命令](38jn_formal_proof_and_second_moment_for_full_2b.md)。[统一入口](../lean/analysis/EpsNetsAnalysis/TwoB/All.lean) 保持独立，不改已成稿论文的形式化导入列表。[核对文件](../lean/analysis/checks/TwoB.lean) 打印关键定义、主命题和中间引理的依赖公理。[重放脚本](../lean/analysis/checks/replay_two_b.py) 从构建产物导出证明项，核对目标集合与公理集合，再交给六个验证程序。

(1) 的上下界都有完整证明项。旧路线中的有限 LP、外部浅层计数以及几何上界没有作为额外假设输入。对偶强网选择的是椭圆，参见 [38jo](38jo_transposed_tables_and_sharp_dual_nets.md)。本篇的负结论也不能用于允许在输入点集以外选点的弱网。

### 2026-12-13 的复核记录

* 使用 Lean 4.36.0。主目录和单独解包目录均通过统一入口的构建。单独目录复用版本已核对的第三方依赖，对 129 个项目模块从源文件构建，其中 104 个位于 `TwoB`。两处都核对了 49 条目标和 31 条中间声明的传递公理，均为 `propext`、`Classical.choice`、`Quot.sound`。
* 单独导出 `inverse_ackermann_lower` 与 `Patch.local_lower`，两者都经过 `hard_size`。前者使用原有的三次下图嵌入，后者使用 [38jy](38jy_local_ellipses_and_exposed_convex_data.md) 的圆弧代换。两份依赖中分别未出现对方几何实现的指定引理。两个目录导出的 49 条结果均通过 `leanchecker`、`leanchecker-paranoid`、`lean4lean`、`nanoda_bin`、`con-leche` 和 `con-ron` 的重放。这里核对的是同一组证明项，六个程序的通过不能代替对题意和数学内容的独立评审。
* 独立目录的 8 组有限递归表共有 8,484 对行列。三次式、直接椭圆代换、整数化的局部椭圆代换分别与预定成员关系逐项一致。具体为核验脚本的六组默认参数和 \((2,4,3),(4,2,2)\)。这些是有限算例，一般定理不使用这批实验数据。
* [打包脚本](../lean/analysis/checks/pack_two_b.py) 收集了 145 个文件，含校验清单。解包内容与本次源码逐项一致。两个目录重新打包得到相同的 SHA-256 摘要 `48a91856702dbad0f8b01457768bb7eabecb27e18fb5a84f7e95f2b41e3990a0`。摘要仅标识本次复核使用的版本。
