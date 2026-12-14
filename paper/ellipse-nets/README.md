# 三次多项式包络与轴平行椭圆的强网

[具名预印本](main.pdf) · [独立 TeX 源码](main.tex) · [投稿字段](submission-fields.txt) · [附件说明](supplement.md)

给定 $n$ 条定义在整条实轴上的三次多项式，取值最小的那一条最多能换多少次？定理 1 给出 $\Theta(n\alpha(n))$，回答了 [Wiernik 与 Sharir 在第 44 页提出的问题](https://link.springer.com/content/pdf/10.1007/BF02187894.pdf#page=30)。这里 $\alpha$ 是逆 Ackermann 函数。证明用一张递归关联表保证每个符号对应唯一一条全局多项式。把有限个严格比较移到圆周附近，就得到任意窄的正宽轴比区间内的椭圆下界。

定理 2 允许轴比区间随门槛变化。令 $R=1/\varepsilon\ge2$，水平半轴与竖直半轴之比在 $[1/c,c]$ 内。以下两式的隐常数对所有 $c>1$ 一致。

| 选择对象 | 最坏情况下所需个数 |
|---|---|
| 从输入点选点，命中每个重椭圆 | $\Theta(R[\alpha(R)+\min\{\ln R,\ln(1+\ln c)\}])$ |
| 从输入椭圆选椭圆，覆盖每个深点 | $\Theta(R[\ln(2+\alpha(R))+\min\{\ln R,\ln c\}])$ |

当 $c=1$ 时，两者都为 $\Theta(R)$。对任意正区间 $[l,h]$，共同缩放横坐标后取 $c=\sqrt{h/l}$ 即可。定理 3 给出固定正宽区间内的并集复杂度 $\Theta_c(n\alpha(n))$。若所有椭圆含有同一内点，并集上界与轴比无关。

## 证明索引

第 4.2 节把允许的轴比数量与区间宽度分开。至多允许 $s$ 种轴比、可自由选择其取值时，对偶强网的最坏大小为 $\Theta(R\min\{s,\ln R\})$。下界只需取连续的 $64$ 的幂。给定任意具体的轴比集合后，间隔仍可能影响答案。

第 9 节结合[强网准确首项论文](../strong-net-asymptotics/main.pdf)追踪几何参数。给定相对误差 $\delta>0$，某个只依赖 $\delta$ 的 $A$ 使原始网在 $c=\exp(R^A)$、对偶网在 $c=R^A$ 时能达到至少 $(1-\delta)R\ln R$。后一构造只用 $A\ln R$ 种以内的轴比。

| 正文 | 关键检查 | 对应研究记录 |
|---|---|---|
| 第 2 节 | 递归代入的参数顺序、同一符号的全局系数、所有非成员的严格比较 | [38jl](../../notes/38jl_recursive_realization_by_full_cubics.md) |
| 第 3 节 | 独立副本、近圆变换、暴露对、抽样与转置 | [38jn](../../notes/38jn_formal_proof_and_second_moment_for_full_2b.md) · [38jo](../../notes/38jo_transposed_tables_and_sharp_dual_nets.md) · [38jp](../../notes/38jp_depth_two_pairs_and_real_envelopes.md) |
| 第 4 节 | 同一张二进表分别把标签实现为椭圆和点 | [早期论文](../arxiv/preview.pdf) · [129](../../notes/129_uniform_ellipse_aspect_bound.md) · [130](../../notes/130_uniform_dual_ellipse_aspect_bound.md) |
| 第 5、6 节 | 四交公共内盘、按尺度计数、浅层模式到对偶网 | [130](../../notes/130_uniform_dual_ellipse_aspect_bound.md) · [131](../../notes/131_ellipse_aspect_review.md) |
| 第 7、8 节 | 分散列的长弦、集中列的局部修补、确定性选择与二阶矩 | [38jr](../../notes/38jr_marked_alternations_and_one_sided_repairs.md) · [38js](../../notes/38js_sharp_primal_strong_nets_in_fixed_ellipse_buckets.md) · [129](../../notes/129_uniform_ellipse_aspect_bound.md) · [131](../../notes/131_ellipse_aspect_review.md) |
| 第 9 节 | 全实轴三次多项式下图的两条紧阶，禁五项独占交替的有序集合系上界 | 第 3、8 节的直接推论 |

## 构建和核验

[Lean 核验记录](lean-audit.txt)保留定理类型和公理查询输出，投稿包中也附有这份记录。

在总仓根目录使用 Python 3.10 及以上版本和带 TikZ 的 pdfLaTeX 运行

~~~sh
python -B paper/ellipse-nets/build.py --check
~~~

脚本在临时目录解包、运行三份 Python 核验程序，再从包内源码编译具名稿并提取投稿字段。去掉 `--check` 可跳过 Python 核验。投稿包 `ellipse-nets-arxiv.zip` 只在本地生成，由 Git 忽略。

Lean 附件根据 [Checks.lean](Checks.lean) 的导入关系提取本地依赖。解压后在 `anc/lean/analysis` 运行 `python -B replay.py`。固定正宽区间内的原始网和对偶网紧阶都有对应证明。对偶网上界的 Lean 版本采用遗传二元迹计数与重复抽样，随轴比区间放宽的代价较大。两参数统一上界、对偶增长项下界、并集上界及两条新推论的证明范围见[附件说明](supplement.md)。
