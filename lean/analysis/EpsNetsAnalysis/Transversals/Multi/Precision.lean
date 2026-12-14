module

public import EpsNetsAnalysis.Transversals.Saving.Projection

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real Filter
variable {a b C η c : ℝ} {Ω : Type} {N : ℕ} {f : Ω → ℕ → ℕ}

/-- 同一常数同时控制两类样本、最少套数和所有成功子集的调和质量。 -/
theorem precision (l : 0 < a) (g : a < b) (h : b < 1) (p : 0 < C)
    (e : 0 < η) (v : η < 1) :
    ∃ c : ℝ,0 < c ∧ ∀ᶠ N : ℕ in atTop,
      Consequences a b η c N (planar C N) ∧ Consequences a b η c N (spatial C N) := by
  obtain ⟨_,u,k⟩ := Saving.costs p
  exact precision_of_cost l g h p e v u k

theorem logarithmic_count (s : Consequences a b η c N f) (e : 0 < η) (v : η < 1)
    (t : 1 ≤ log N) :
    (needed (window a b N) f η:ℝ) ≤ (1+1/log (1/η))*log N :=
  (Nat.cast_le.mpr s.2.1).trans (level_bound e v t)

def demand (a b η : ℝ) (N : ℕ) (f : Ω → ℕ → ℕ) :=
  (needed (window a b N) f η:ℝ)

theorem divergence (l : 0 < a) (g : a < b) (h : b < 1) (p : 0 < C)
    (e : 0 < η) (v : η < 1) :
    Tendsto (fun N => min (demand a b η N (planar C N))
      (demand a b η N (spatial C N))) atTop atTop := by
  obtain ⟨c,u,t⟩ := precision l g h p e v
  apply tendsto_atTop.2
  intro x
  filter_upwards [t,Saving.power_grows.eventually (eventually_ge_atTop (x/c))] with N f m
  exact le_min (((div_le_iff₀' u).mp m).trans f.1.1) (((div_le_iff₀' u).mp m).trans f.2.1)

end
end EpsNets3D.Transversals.Multi
