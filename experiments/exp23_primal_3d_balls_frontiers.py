"""实验 23：三维欧氏球原始 epsilon-net 前沿突破、轴平行椭圆精确归约与满秩 Q^3 有理实现认证。

三大零浮点端到端认证模块：
1. 模块 A（定理 24.1：抛物-超指数混合缩放与 4-边锚定三维正交盒子精确 3D 开球实现）：
   - 在 n = 20 个随机三维秩点上枚举/随机核验 300 组 4-边锚定三维正交盒子查询，
     100% 纯 Fraction 认证有界 3D 开球零误差切出。
2. 模块 B（定理 24.2：平面轴平行开椭圆 -> Q^3 有界 3D 开球精确归约 & AES 双重屏障失效认证）：
   - 在 Q^2 点集上混合极端横扁、竖长及近似圆形的多尺度轴平行椭圆，零误差转化为 Q^3 有界 3D 开球；
   - 精确有理认证第一象限圆弧内侧单调点族的内接轴平行矩形最多含 1 点（打破常数比例归约），
     以及两个跨分割线 x = 0 的同侧半椭圆在 {x > 0} 内严格产生 4 次边界交替相交（打破 pseudo-disk 性质）。
3. 模块 C（定理 24.3：打破 Note 14 §6.2 对称环面局限 —— R(3,3,3) 与 R(4,3,3) 满秩 Q^3 有界球实现）：
   - 在避开南极无穷远点的约束下构造满秩四维扭曲球面嵌入，经百万分母立体投影有理化为 Q^3 点与有界开球，
     100% 纯 Fraction 逐点认证 R(3,3,r=3) (54/54, OPT=14 > 12) 与 R(4,3,r=3) (128/128, OPT=26 > 21.33)。
"""

from __future__ import annotations

import random
import sys
import time
from fractions import Fraction
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from src.primal_3d_balls_frontiers import (
    build_4sided_box_3d_balls_exact,
    build_and_certify_full_rank_twisted_3d_balls,
    certify_aes_barrier_failure_on_ellipses,
    embed_axis_parallel_ellipses_as_3d_balls_exact,
)


def run_module_a() -> None:
    print("=" * 92)
    print("【模块 A】定理 24.1：4-边锚定三维正交盒子 -> Q^3 有界 3D 开球抛物-超指数精确嵌入认证")
    print("=" * 92)
    rng = random.Random(202624)
    n = 20
    u_ranks = list(range(1, n + 1))
    v_ranks = list(range(1, n + 1))
    rng.shuffle(u_ranks)
    rng.shuffle(v_ranks)

    queries = []
    for _ in range(300):
        b1 = rng.randint(1, n)
        b2 = rng.randint(1, n)
        a = rng.randint(0, n - 1)
        b = rng.randint(a, n - 1)
        queries.append((b1, b2, a, b))

    cert = build_4sided_box_3d_balls_exact(u_ranks, v_ranks, queries)
    assert cert.all_incidences_exact
    print(
        f"  点数 n={cert.num_points}, 超指数基数 B={cert.base_step}, 二进缩放因子 log2(1/delta)={cert.delta_scale.denominator.bit_length()-1}\n"
        f"  300 组 4-边盒子查询 × {n} 点 = {300 * n} 次精确 Fraction 球距离比较：100% 零误差通过 ✓"
    )


def run_module_b() -> None:
    print("\n" + "=" * 92)
    print("【模块 B】定理 24.2：平面轴平行开椭圆 -> Q^3 有界 3D 开球归约 & AES 分治屏障双重失效认证")
    print("=" * 92)
    pts_2d = [
        (Fraction(i - 3, 2), Fraction(j - 3, 2))
        for i in range(7)
        for j in range(7)
    ]
    # 涵盖横扁 (长宽比 20:1)、竖瘦 (1:20)、偏心及圆盘等多种轴平行开椭圆（微调右侧常数避开格点边界）
    ellipses = [
        (Fraction(1, 25), Fraction(16), Fraction(0), Fraction(1, 4), Fraction(37, 50)),
        (Fraction(16), Fraction(1, 25), Fraction(-1, 4), Fraction(0), Fraction(37, 50)),
        (Fraction(1), Fraction(1), Fraction(1, 2), Fraction(-1, 2), Fraction(19, 10)),
        (Fraction(1, 9), Fraction(4), Fraction(-1), Fraction(1), Fraction(11, 10)),
        (Fraction(9), Fraction(1, 9), Fraction(1), Fraction(0), Fraction(23, 20)),
        (Fraction(2), Fraction(5), Fraction(0), Fraction(0), Fraction(31, 10)),
    ]
    ecert = embed_axis_parallel_ellipses_as_3d_balls_exact(pts_2d, ellipses)
    assert ecert.all_incidences_exact
    print(
        f"  [1] 轴平行椭圆嵌入：{ecert.num_points} 个 Q^2 点 × {ecert.num_ellipses} 个跨长宽比椭圆 "
        f"(微缩因子 eta={ecert.scale_eta}) -> Q^3 有界 3D 开球 100% 精确全等 ✓"
    )

    bcert = certify_aes_barrier_failure_on_ellipses(r_points=16)
    assert bcert.max_inscribed_rect_hits == 1 and bcert.four_crossings_verified
    print(
        f"  [2] AES 双重屏障失效认证：\n"
        f"      - 内接矩形常数近似失效：椭圆内 {bcert.num_arc_points} 个第一象限单调弧点，任意内接轴平行矩形最多含 {bcert.max_inscribed_rect_hits} 点 ✓\n"
        f"      - 锚定半椭圆伪圆盘失效：两跨 x=0 轴平行椭圆在右半平面 {{x>0}} 经 {bcert.halfplane_alternation_points} 极点严格认证 4 次边界交叉 ✓"
    )


def run_module_c() -> None:
    print("\n" + "=" * 92)
    print("【模块 C】定理 24.3：打破 Note 14 §6.2 对称局限 —— R(3,3,3) 与 R(4,3,3) 满秩 Q^3 有界球认证")
    print("=" * 92)
    print(
        f"{'实例 R(c,d,r)':<15} | {'Q^3点 m':>7} | {'3D球 k':>7} | {'1/eps':>7} | "
        f"{'OPT_net':>7} | {'OPT/(1/eps)':>11} | {'南极净空':>8} | {'Gram 谱最小/最大特征值'}"
    )
    print("-" * 102)
    for c, d_val, r_val in [(3, 3, 3), (4, 3, 3)]:
        cert = build_and_certify_full_rank_twisted_3d_balls(c, d_val, r_val, seed=1000, denom_scale=1000000)
        assert cert.exact_q3_verified and cert.opt_hitting_set > float(cert.inv_eps)
        ratio = cert.opt_hitting_set / float(cert.inv_eps)
        evs = cert.gram_eigenvalues
        print(
            f"R({c},{d_val},r={r_val})      | {cert.num_points:>7} | {cert.num_hyperedges:>7} | "
            f"{float(cert.inv_eps):>7.2f} | {cert.opt_hitting_set:>7} | {ratio:>11.4f} | "
            f"{cert.south_pole_clearance:>8.4f} | [{evs[0]:.2f}, {evs[1]:.2f}, {evs[2]:.2f}, {evs[3]:.2f}] ✓"
        )


def main() -> None:
    t0 = time.perf_counter()
    run_module_a()
    run_module_b()
    run_module_c()
    print(f"\n实验 23 全部 3 大零浮点有理认证模块 100% 通过！总耗时 {time.perf_counter() - t0:.2f} s。")


if __name__ == "__main__":
    main()
