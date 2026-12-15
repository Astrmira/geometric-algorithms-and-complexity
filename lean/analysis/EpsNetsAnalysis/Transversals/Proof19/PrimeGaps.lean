module

public import EpsNetsAnalysis.Transversals.Proof19.TotalScale

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

theorem prime (h : Nat.Prime q) (v : 0 < t) :
    Gap (total (q+1) t) t (7003*bits (total (q+1) t)) (12*(q+1)+7) (5*(q:ℝ)/12) ∧
    Gap (total (q+1) t) t (7801*bits (total (q+1) t)^2) 13 (5*(q:ℝ)/12) := by
  let : Fact (Nat.Prime q) := ⟨h⟩
  exact both (ZMod.card q) rfl v

theorem fixed (C : ℝ) :
    ∃ a e : ℕ, ∀ t, 0 < t → ∃ N, t ≤ N ∧ N ≤ a*t ∧
      Gap N t (7003*bits N) e C := by
  obtain ⟨m,f⟩ := exists_nat_gt (3*C)
  obtain ⟨q,u,h⟩ := Nat.exists_infinite_primes m
  have w : C ≤ 5*(q:ℝ)/12 := by
    have : (m:ℝ) ≤ q := by exact_mod_cast u
    linarith [Nat.cast_nonneg (α:=ℝ) q]
  refine ⟨2^(100*(q+1)),12*(q+1)+7,fun t v => ⟨total (q+1) t,?_,?_,?_⟩⟩
  · exact (counts (Nat.succ_pos _) v).2.1
  · exact total_upper (Nat.succ_pos _) v
  exact (prime h v).1.adjust w le_rfl le_rfl

end
end EpsNets3D.Transversals.Hard.Rate
