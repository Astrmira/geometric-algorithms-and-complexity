# 38jw　零宽区间、逐迹等价与最坏值的取得

## 1　区间宽度的精确分界

固定 \(0<l\le h<\infty\)。对非空有限 \(P\subset\mathbb R^2\)，记 \(\tau_{l,h}(P,\varepsilon)\) 为满足以下条件的原始网 \(N\subseteq P\) 的最小大小。对每个水平半轴与竖直半轴之比在 \([l,h]\) 内的轴平行开椭圆 \(E\)，若 \(|E\cap P|\ge\varepsilon|P|\)，则 \(E\cap N\ne\varnothing\)。令
\[
       F_{l,h}(\varepsilon)=\max_P \tau_{l,h}(P,\varepsilon).
\]
用 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) 的 \(\alpha\)，写 \(r=1/\varepsilon\)。则
\[
 \boxed{ F_{l,h}(\varepsilon) =
  \begin{cases}
    \Theta(r),&l=h,\\
    \Theta_{l,h}(r\alpha(r)),&l<h.
  \end{cases} }                                                    \tag{1}
\]
在第一种情形，上下界常数连 \(l\) 也不依赖。两个分支覆盖全部 \(0<\varepsilon<1\)。每个给定门槛的最坏值确在某个非空有限输入上取得。来自正宽区间的下界常数对所有 \(l<h\) 通用。

换言之，在非空有界闭轴比区间上，存在桶依赖的常数 \(C\) 和起始门槛 \(\varepsilon_0>0\)，使所有 \(0<\varepsilon<\min\{1,\varepsilon_0\}\) 都有 \(F_{l,h}(\varepsilon)\le C/\varepsilon\)，**当且仅当 \(l=h\)**。对应 [ZeroWidth.lean](../lean/analysis/EpsNetsAnalysis/TwoB/ZeroWidth.lean) 的 `interval_dichotomy`。正宽分支已由 [38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 和 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md) 证明。下面补上余下论证。

## 2　单一轴比为何能省去三阶序列费用

若 \(a/b=l\)，将整张输入及所有椭圆的横坐标同除以 \(l\)，椭圆化为圆盘。这一变换保持每个迹和所有候选网的大小。以下在 [38jt](38jt_integer_reweighting_and_blocked_alternation_bounds.md) 的任意加权副本层上作证。严格化改变两半轴的同一个倍率，故保留相等关系。再微移所有副本，使横标互异。完整迹不变，空迹、全员迹、开闭判定混用均适用。见 [ChartOpen](../lean/analysis/EpsNetsAnalysis/TwoB/ChartOpen.lean) 中 `strict_dilation`、`strict_model_ratio`。

对圆盘 \(E\) 写 \(p_E(x)=\|x-c_E\|^2-a_E^2\)。对任意两圆盘 \(E,F\)，差 \(p_E-p_F\) 是仿射函数。因成员关系已经严格，两端都在 \(E\) 内、\(F\) 外的线段上，该差始终严格为负。交换 \(E,F\) 后始终严格为正。两条这样的独占弦不能相交。圆盘也满足线段凸性，故 [38ju](38ju_chord_gradient_and_first_vertex_charging.md) 的计数允许**每个标签单独成组，全部标签同色**，取 \(J=1\)。

在计数层 \(k\le |C_i|<2k\) 上，只针对完整交量 \(k/\Gamma\) 做固定比例的 VC 修补。令 \(n\) 为副本数，\(S\) 为修补后彼此分离的标签子族，\(d_x\) 为行 \(x\) 在 \(S\) 中的度。若 \(S\) 还满足重加权步骤需要排除的规模与二阶矩条件，特别有 \(k|S|\ge An\)，则 38ju 的跨组界直接给出
\[
             32 k|S| \ \le\ 32\sum_x d_x\ \le\ An ,
\]
因为每行所属不同组数就是 \(d_x\)。这与 \(An>0\) 矛盾。这里 \(A,\Gamma\) 只取决于 \(J=1\)。因而每列的修补数是绝对常数，38jt 的重加权归纳给出 \(O(r)\)。形式证明在 [DiskPlan](../lean/analysis/EpsNetsAnalysis/TwoB/DiskPlan.lean)，特别见 `Model.disk_stop` 与 `disk_epsilon`。最后由 `single_ratio_upper` 回到任意公共轴比，同时处理开闭两种判定。证明没有使用圆盘强网的外部上界。

下界取正整数 \(k\) 使 \(1/4\le k\varepsilon<1\)，选点 \((0,j)\)，\(0\le j<k\)。每个点取以自身为中心、半轴为 \(l,1\) 的开椭圆，严格重且只含自身。因此 \(\varepsilon|N|\ge1/4\)。若改用闭椭圆，可取半轴 \(l/2,1/2\)。形式化的 `single_ratio_lower` 使用开椭圆与严格重门槛。

## 3　从上下界到确实存在的最大值

在 [Maximum.lean](../lean/analysis/EpsNetsAnalysis/TwoB/Maximum.lean) 中，`netSizes` 是可行原始网大小组成的自然数集。`optimum` 取其下确界，`optima` 收集各非空有限输入的 `optimum`，`worst` 再取其上确界。单独使用自然数上下确界会留下空集和无界集的约定问题。`exact_maximum` 逐一处理这两点。

* 输入点集自身是可行网，形式证明也可直接取统一上界给出的可行网。由自然数良序性知最小值在集合中。
* 取单点集知 `optima` 非空。固定 \(\varepsilon\) 后，用上界向上取整即得自然数上界。故 `optima` 有最大元，而且最大元来自某个有限 \(P\)。

记 \(d=1\) 当 \(l=h\)，否则记 \(d=\alpha(r)\)。`exact_order` 给出某个 \(C_{l,h}>0\)，使对每个 \(0<\varepsilon<1\)，
\[
          \frac{rd}{1\,600\,000}<F_{l,h}(\varepsilon)\le C_{l,h}rd.
\]
定理同时证明 `attains` 和 `Fits`。前者给出取到最坏值的输入及其最优网，后者给出对所有输入的网大小保证。最优网和最坏输入均可依赖 \(\varepsilon\)。

对旧定义 `SemiAxisEllipse2.isFat c`，有 \(a\le cb,\ b\le ca\)。若 \(c\ge1\)，这正好等价于 \(1/c\le a/b\le c\)，且 \(1/c=c\) 当且仅当 \(c=1\)。[RangeBoundary.lean](../lean/analysis/EpsNetsAnalysis/TwoB/RangeBoundary.lean) 的 `fat_exact_order` 直接对该旧谓词证明 (1)。

## 4　边界约定可逐个候选网核对

对固定 \(P\)，若两族查询诱导的迹集合相等，则对每个 \(N\)，两族的原始网资格一致。在相同的重门槛判定下成立，无论采用严格重或非严格重。这是 `SameTable.strict` 与 `SameTable.strong`。因此两个问题甚至拥有相同的全部最优网。**改变重门槛判定本身可能改变最优值**，(1) 的阶在两种判定下都成立。

* 对任意区间，固定轴比下把所有成员与非成员的归一化半径平方用严格门槛隔开，再同比例改变两半轴。由此，开闭混合查询和纯开查询逐迹等价。见 `window_open_table`。
* 若 \(l<h\)，先严格化。再保持中心、竖直半轴 \(b\) 不动，用 \((1-t)a+t(l+h)b/2\) 替换水平半轴。每个 \(0<t<1\) 都使轴比严格落入 \((l,h)\)。有限表的所有严格比较在充分小的 \(t>0\) 下不变。该迹可按开或闭解释。故去掉任一个或全部轴比端点也完全不影响可行网。见 `window_inner_table` 和 [GridTable.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridTable.lean) 的 `strict_interior`。

正宽区间还允许把最坏输入和一组见证椭圆全部换成整数数据，见 [38jx](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md)。零宽时若公共轴比是无理数，两条半轴不能同为正整数。
