module

public import EpsNetsAnalysis.Transversals.Shell.Special

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}


theorem Special.good (v : Special X S Y g b ξ t a ι σ τ K K₀ k p) (e : 0 < b)
    (u : q ∈ upper (pool X Y g b ι σ τ K k) Y b ι σ k (fineId b ι σ k a))
    (h : merit Y g b ι σ k (fineId b ι σ k a) q ≤ merit Y g b ι σ k (fineId b ι σ k a) p) :
    q ∈ S := by
  obtain ⟨m,r⟩ := mem_filter.mp u
  have l := across v.time (mates v.active m)
  have g₀ : a < Y q := lt_of_not_ge fun w => r.not_ge (increasing σ _ w)
  apply v.inner _ (pool_in.mp m).1 l g₀
  have y : label σ (deep b ι k.1) a =
      label σ (deep b ι k.1) (edge σ (deep b ι k.1) (fineId b ι σ k a)) :=
    (at_edge ..).symm
  exact safe ((mul_le_mul_of_nonneg_left h (by norm_num : (0:ℝ) ≤ 8)).trans
    (small_score v.spare (close_by e v.shift.2 (wide v.time) y))) (close_by e v.shift.2 l y)

theorem minimum {T : Finset J} {Q : J → Finset I} {o s : J → ℝ} {z : J → ℤ}
    (v : ∀ j ∈ T,∃ p,Special X (Q j) Y g b (z j) (o j) (s j) ι σ τ K K₀ k p)
    (m : (pool X Y g b ι σ τ K k).Nonempty) (e : 0 < b) (l : K₀ ≤ K) :
    Raffle.Hits Q T (exp K₀) := by
  obtain ⟨x,a⟩ := m
  have f : (parent X Y b ι σ k).Nonempty := ⟨_,in_parent a⟩
  apply Adaptive.cheap (r:=fun j => fineId b ι σ k (s j))
    (f:=row σ (deep b ι) Y k.1) f (exp_pos _).le _
    (upper (pool X Y g b ι σ τ K k) Y b ι σ k) (merit Y g b ι σ k)
  · intro j h
    obtain ⟨p,c⟩ := v j h
    exact ⟨p,mem_filter.mpr ⟨c.active,c.higher l⟩,fun _ => c.good e⟩
  intro j h
  obtain ⟨p,c⟩ := v j h
  exact c.large

end
end EpsNets3D.Transversals.Shell
