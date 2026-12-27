# 从算法源码查实验

[研究首页](../README.md) · [模型与记号](../docs/model.md) · [实验目录](../experiments/README.md) · [断言对应的复算编号](../experiments/catalog.md)

本目录保存可导入的计算模块。下表用文件名中的 `exp` 序号定位早期探索脚本，按问题列出主要实现。书中断言和证书另用[证据编号](../docs/results.md)。实验中的历史猜想、有限样本和当前的一般性结论各有适用范围。

复核严格导航时，从 [exact_nav](exact_nav.py) 的距离比较和局部覆盖开始，再用 [lp_cert](lp_cert.py) 核对候选解。用浮点计算寻找候选时，请同时看后续的整数或有理数检查。

## 运行

在仓库根目录用 `uv sync` 准备 [Python 环境](../pyproject.toml)。[核心功能测试](../tests/test_exact_engine.py)和第一个实验可分别运行。

```text
uv run python tests/test_exact_engine.py
uv run python experiments/exp01_conway_gap.py
```

## 几何覆盖与导航

| 问题 | 主要模块 | 实验序号 |
| --- | --- | --- |
| 点集构造、严格覆盖与有理 LP 证书 | [constructions](constructions.py) · [exact_nav](exact_nav.py) · [lp_cert](lp_cert.py) | [01](../experiments/exp01_conway_gap.py) |
| 松弛层次、几何割和高围长实例 | [relaxations](relaxations.py) · [geom_cuts](geom_cuts.py) | [02](../experiments/exp02_hierarchy_and_dim_gap.py) · [03](../experiments/exp03_geometric_cuts.py) · [04](../experiments/exp04_stress_crucible.py) |
| 低维构型、非局部割 | [low_dim_search](low_dim_search.py) · [nonlocal_cuts](nonlocal_cuts.py) | [05](../experiments/exp05_low_dim_limits.py) · [05b](../experiments/exp05b_2d_exact_audit.py) · [06](../experiments/exp06_nonlocal_weapons.py) |
| 平面反例、双曲线构造与单圆周 | [exact_nav](exact_nav.py) · [lp_cert](lp_cert.py) | [07](../experiments/exp07_2d_extreme_probe.py) · [07b](../experiments/exp07b_2d_counterexample_anatomy.py) · [07c](../experiments/exp07c_2d_hyperbola_gap2.py) · [07d](../experiments/exp07d_2d_opt3_probe.py) · [07e](../experiments/exp07e_single_circle_audit.py) · [07f](../experiments/exp07f_verify_proof_lemmas.py) |
| 高维矩曲线、三维球面与 28 点实例 | [exact_nav](exact_nav.py) · [lp_cert](lp_cert.py) · [relaxations](relaxations.py) | [08](../experiments/exp08_3d_4d_moment_hyperbola.py) · [08b](../experiments/exp08b_3d_break_2.py) · [08c](../experiments/exp08c_3d_egsw_shatter2.py) · [08d](../experiments/exp08d_3d_egsw_final.py) · [09b](../experiments/exp09b_3d_egsw28_shatter.py) |
| 双曲五维嵌入 | 见实验脚本 | [09](../experiments/exp09_hyperbolic_h5_blowup.py) |
| 无向选边和归约构件 | [undirected_nav](undirected_nav.py) · [undirected_gadgets](undirected_gadgets.py) | [10](../experiments/exp10_2d_undirected_probe.py) · [10b](../experiments/exp10b_2d_undirected_np_hardness.py) |
| 平方和层次与矩曲线嵌入 | [sos_lower_bound](sos_lower_bound.py) | [11](../experiments/exp11_sos_and_moment_embedding.py) |
| 算法与双曲几何 | [path_a_algorithms](path_a_algorithms.py) · [hyperbolic_embed](hyperbolic_embed.py) | [12](../experiments/exp12_path_a_algorithms.py) |
| 双曲四维嵌入与欧氏球 | [path_c_h4_and_3d_balls](path_c_h4_and_3d_balls.py) | [13](../experiments/exp13_path_c_h4_and_3d_balls.py) |
| 低维复杂性与逼近 | [route1_low_dim_dichotomy](route1_low_dim_dichotomy.py) | [14](../experiments/exp14_route1_low_dim_dichotomy.py) |

## 松弛与组合构造

| 问题 | 主要模块 | 实验序号 |
| --- | --- | --- |
| 非局部约束和谱界 | [path_d_beyond_sos](path_d_beyond_sos.py) | [15](../experiments/exp15_path_d_beyond_sos.py) |
| 奇偶约束和二元系统 | [noisy_parity_dichotomy](noisy_parity_dichotomy.py) · [pure_binary_system](pure_binary_system.py) | [16](../experiments/exp16_noisy_parity_dichotomy.py) · [17](../experiments/exp17_pure_binary_anatomy.py) |
| Pasch 构型、Kikuchi 算子与围长 | [pasch_certificates](pasch_certificates.py) · [kikuchi_concentration_and_high_girth](kikuchi_concentration_and_high_girth.py) | [18](../experiments/exp18_pasch_and_zero_diamond.py) · [19](../experiments/exp19_kikuchi_concentration_and_high_girth.py) |
| 扩展模型、双正则实例与分裂闭包 | [extended_cg_bounds](extended_cg_bounds.py) · [strict_biregular_hardness](strict_biregular_hardness.py) · [split_closure_bounds](split_closure_bounds.py) | [20](../experiments/exp20_extended_cg_and_regular_girth.py) · [21](../experiments/exp21_strict_biregular_hardness.py) · [22](../experiments/exp22_split_closure_bounds.py) |

## 球、椭圆与有限横截

| 问题 | 主要模块 | 实验序号 |
| --- | --- | --- |
| 三维球与共度数 | [primal_3d_balls_frontiers](primal_3d_balls_frontiers.py) · [hoshen_samotij_3d_barriers](hoshen_samotij_3d_barriers.py) | [23](../experiments/exp23_primal_3d_balls_frontiers.py) · [24](../experiments/exp24_hoshen_samotij_and_3d_barriers.py) |
| 轴平行椭圆、层次与对偶 | [axis_ellipse_proxy_and_hierarchy](axis_ellipse_proxy_and_hierarchy.py) · [fat_ellipses_and_3d_twisted_balls](fat_ellipses_and_3d_twisted_balls.py) · [cantor_halton_and_fat_duality](cantor_halton_and_fat_duality.py) | [25](../experiments/exp25_axis_ellipse_proxy_and_hierarchy.py) · [26](../experiments/exp26_fat_ellipses_and_3d_twisted_balls.py) · [27](../experiments/exp27_cantor_halton_and_fat_duality.py) |
| 球冠、有限球迹与体积限制 | [last_breath_alteration_and_s3_frontiers](last_breath_alteration_and_s3_frontiers.py) · [volumetric_paradox_and_moat_collapse](volumetric_paradox_and_moat_collapse.py) | [28](../experiments/exp28_last_breath_alteration_and_s3_frontiers.py) · [29](../experiments/exp29_volumetric_paradox_and_moat_collapse.py) |
| 跨层见证与三维球实例 | [radon_layer_certificates](radon_layer_certificates.py) · [holy_grail_3d_ball_breaking_2](holy_grail_3d_ball_breaking_2.py) | [29b](../experiments/exp29b_local_ball_traces.py) · [30](../experiments/exp30_holy_grail_3d_ball_breaking_2.py) |
| 有限点集与有理见证 | [tightening_four_pillars](tightening_four_pillars.py) | [31](../experiments/exp31_tightening_four_pillars.py) |

## 独立核验

| 笔记 | 核验内容 | 源码 |
| --- | --- | --- |
| [32](../notes/32_tightening_four_pillars.md) | 四维多胞体的顶点对计数 | [facet_pair_budget](facet_pair_budget.py) |
| [34](../notes/34_unconditional_cfat_ellipses_zarankiewicz_and_cubic_barriers.md) | 固定胖度椭圆 | [fat_ellipses_unconditional_op2b](fat_ellipses_unconditional_op2b.py) |
| [35](../notes/35_general_axis_ellipses_holy_grail_and_bisection_frontiers.md) | 一般轴平行椭圆 | [axis_ellipses_general_op2a](axis_ellipses_general_op2a.py) |
| [36](../notes/36_t2_star_packing_aes_peeling_and_column0_frontiers.md) | 打包与逐列构造 | [t2_star_packing_and_column0_op2a](t2_star_packing_and_column0_op2a.py) |
| [38k](../notes/38k_compatibility_collapses.md) | 出生圆计数 | [ellipse_birth_spectrum](ellipse_birth_spectrum.py) |
| [38bn](../notes/38bn_seven_row_signed_transfer_for_quartic_charts.md) | 八行转移证书 | [verify_eight_row_quartic_transfer](verify_eight_row_quartic_transfer.py) |

按原始输入继续查阅[椭圆证据](../experiments/ellipse_evidence/README.md)或[三点球迹](../experiments/three_point_balls/)。
