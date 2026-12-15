module

public import EpsNetsAnalysis.Transversals.Result16.Extremes

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


open Shallow

theorem allN (e : 0 < δ) :
    ∃ T : ℝ,8 ≤ T ∧ ∀ {d : ℕ}, T ≤ d →
    (∀ w : ℝ,T ≤ w → ∀ x ∈ free (fun N => sourceValues d N w),
      x ≤ (1+δ)*leading d (min (kappa d) w)) ∧
    (∀ u,∀ x ∈ free (fun N => graphValues d N u),x ≤ (1+δ)*leading d (kappa d)) := by
  obtain ⟨T,b⟩ := eventually_atTop.mp ((eventually_ge_atTop (8:ℝ)).and
    (Profile.slack_zero.eventually (gt_mem_nhds e)))
  refine ⟨T,(b T le_rfl).1,?_⟩
  intro d l
  have p := (b _ l).1
  have m := l.trans (axes d)
  have h : 4 ≤ d := by exact_mod_cast (show 4 ≤ (d:ℝ) by linarith)
  have g (t : ℝ) (q : T ≤ t) : Shared.factor d (4*t) ≤ (1+δ)*leading d t := by
    obtain ⟨a,c⟩ := b _ q
    exact (factor_leading h a).trans (mul_le_mul_of_nonneg_right (by linarith)
      (mul_nonneg (by positivity) (Profile.pos a).le))
  constructor
  · rintro w c _ ⟨N,v,P,x,i,j,rfl⟩
    let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
      (by rw [Fintype.card_fin];exact v)
    have s := le_min m c
    have f := (b _ s).1
    exact (source_bound h i x j).trans ((min_le_left ..).trans
      ((factor_mono _ (by linarith) (by linarith)).trans (g _ s)))
  rintro u _ ⟨N,v,P,i,rfl⟩
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rw [Fintype.card_fin];exact v)
  exact (graph_bound h i u).trans ((min_le_left ..).trans (g _ m))

end
end EpsNets3D.Transversals.Navigation16
