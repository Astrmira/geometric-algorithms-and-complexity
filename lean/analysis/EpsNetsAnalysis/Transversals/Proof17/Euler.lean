module

public import EpsNetsAnalysis.Transversals.Proof17.Weights

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

/-- 每个方向按第 k 个分数所在的并列组计费。三点并列时三对各贡献一半，
    所以还要扣掉半个三元组。零方向的各项都取零。 -/
theorem tally_order (g : General v univ) (l : 1 ≤ k) (u : k < Fintype.card A) :
    (∑ S : Parts A k, test (strict v S.val)) + (∑ D : Parts A 2, twin v k D) -
      (1/2:ℝ) • (∑ T : Parts A 3, three v k T) = off (⊤ : Submodule ℝ Score) := by
  funext x
  simp only [Pi.sub_apply,Pi.add_apply,Pi.smul_apply,smul_eq_mul,Finset.sum_apply]
  obtain ⟨p,t⟩ := rank_pos x v l u
  rw [singles t]
  by_cases n : x = 0
  · subst x
    simp [upper,twin,off,flag,three,ray,u.ne']
  rw [show off (⊤ : Submodule ℝ Score) x = 1 by simp [off,n,flag]]
  simp_rw [fun D => twin_cost D n t,fun D => three_cost D n t]
  rw [← sum_mul,← sum_mul,parts_in,parts_in]
  exact bill g n t

/-- 用切分不变量直接证明三维 k-集公式，保留 k=1 和 k=N−1 两端。 -/
theorem euler : Euler3 := by
  intro A _ _ v g m b k l u
  have h := congrArg (cells (signs v)) (tally_order g l u)
  have all : Reads (signs v) Set.univ (↑(⊤ : Submodule ℝ Score) : Set Score) :=
    fun _ _ _ _ _ _ => Submodule.mem_top
  rw [map_sub,map_add,map_smul,strict_count,twins_zero g m,triangles g m b l,
    off_val all (reads_point g m),score_dim,smul_eq_mul] at h
  unfold cardTriangle
  linarith

end
end EpsNets3D.Transversals.Records.Fan
