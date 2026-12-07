"""核验第 29–31 篇的六点局部实现、64 点完整球迹及 19 点横截数。"""
from fractions import Fraction
from pathlib import Path
import sys

sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from src.holy_grail_3d_ball_breaking_2 import PTS_Z3_N19_R4
from src.primal_3d_balls_frontiers import _extract_pt_minimal_heavy_edges
from src.radon_layer_certificates import (
    five_ball_count, twenty_cap_margins, six_point_balls, six_label_partitions,
    certified_64_ball_nets, fractional_matching_19, four_point_traces, largest_free_sets,
)


def main():
    assert five_ball_count() == 5
    caps = twenty_cap_margins()
    assert len(caps) == 20 and min(caps.values()) == Fraction(1675,14792)
    assert len(six_label_partitions()) == 25
    v,e = _extract_pt_minimal_heavy_edges(3,4,3)
    assert (len(v),len(e),len({p[0] for p in v})) == (135,621,5)
    assert all(len(f)==len({v[i][0] for i in f})==3 for f in e)
    assert len(six_point_balls()) == 37
    print("五点有界球实现 5/5，十点球冠实现 20/20，六点模板的全部 37 个严格球迹均通过。")
    full, old, net, _ = certified_64_ball_nets()
    print(f"64 点共有 {len(full)} 条三点球迹；旧族的 {len(old)} 条和完整族最小网均有 {len(net)} 点。")
    edges = four_point_traces(PTS_Z3_N19_R4)
    assert len(edges) == 310 and largest_free_sets(19,edges) == (9,313)
    y = fractional_matching_19(edges)
    assert len(y) == 10 and sum(y.values()) == Fraction(19,4)
    print("19 点共有 310 条四点球迹和 313 个最小十点强网；十条边的分数匹配总权为 19/4。")


if __name__ == "__main__":
    main()
