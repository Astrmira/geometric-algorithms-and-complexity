module

public import EpsNetsAnalysis.Transversals.Remaining.StarProduct

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {P : I → ℂ} {r : ℕ}

omit [Fintype I] in
theorem euclidean (p : Function.Injective P) : Loyal (NetGraph.metric P) := by
  intro t v n
  rw [NetGraph.metric,NetGraph.metric,dist_self]
  exact dist_pos.mpr (p.ne n.symm)

def plane (p : Function.Injective P) (r : ℕ) :=
  joint (euclidean p) (NetGraph.sparse p) r

-- 直接输出无向图，比较对象遍历所有可行图。点集仅需互异。
theorem plane_all (hr : 0 < r) (p : Function.Injective P) :
    NetGraph.good (NetGraph.metric P) (plane p r) ∧
    ∀ Q : NetGraph.Graph I, NetGraph.good (NetGraph.metric P) Q →
      (NetGraph.cost (plane p r) : ℝ) ≤ ratio r * NetGraph.cost Q := by
  have z := NetGraph.sparse_ok p
  have w (G : NetGraph.Graph I) := joint_solution (G:=G) (euclidean p) (nav_four _ (NetGraph.four p)) hr z.1
    (sparse_cap _ z.2)
  exact ⟨(w _ z.1).1,fun _ h => (w _ h).2⟩

theorem plane_fixed (p : Function.Injective P) :
    NetGraph.good (NetGraph.metric P) (plane p 1) ∧
    ∀ Q : NetGraph.Graph I, NetGraph.good (NetGraph.metric P) Q →
      12569 * NetGraph.cost (plane p 1) ≤ 19899 * NetGraph.cost Q := by
  obtain ⟨g,b⟩ := plane_all (r:=1) (by decide) p
  refine ⟨g,fun Q h => ?_⟩
  have u := b Q h
  rw [Nat.cast_one,ratio_fixed] at u
  have k : 12569 * (NetGraph.cost (plane p 1) : ℝ) ≤ 19899 * (NetGraph.cost Q : ℝ) := by
    linarith
  exact_mod_cast k

theorem plane_limit (δ : ℝ) (d : 0 < δ) :
    ∃ r : ℕ, 0 < r ∧ ∀ {I : Type} [Fintype I] {P : I → ℂ} (p : Function.Injective P),
      NetGraph.good (NetGraph.metric P) (plane p r) ∧
      ∀ Q : NetGraph.Graph I, NetGraph.good (NetGraph.metric P) Q →
        (NetGraph.cost (plane p r) : ℝ) ≤ (68/43 + δ) * NetGraph.cost Q := by
  obtain ⟨j,t⟩ := ExchangeRate.choose_order d
  refine ⟨j+1,Nat.succ_pos _,?_⟩
  intro I _ P p
  obtain ⟨g,b⟩ := plane_all (Nat.succ_pos j) p
  refine ⟨g,fun Q h => (b Q h).trans (mul_le_mul_of_nonneg_right ?_ (Nat.cast_nonneg _))⟩
  rw [Nat.cast_succ]
  exact (ratio_bound (by simp)).trans (add_le_add_right t.le _)

end
end EpsNets3D.Transversals.Stars
