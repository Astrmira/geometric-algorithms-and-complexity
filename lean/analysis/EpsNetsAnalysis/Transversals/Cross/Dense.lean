module

public import EpsNetsAnalysis.Transversals.Cross.Ranks

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


theorem split_limit (K : ℝ) (m : ∀ x ∈ X,∀ y ∈ X,f x = f y → g x = g y)
    (k : ∀ x ∈ X,(((part X g x).image f).card:ℝ) ≤ w) :
    Most X K (X.card*w) (fun x => qty X g x ≤ exp K*qty X f x) := by
  unfold Most
  apply markov _ (split_cost m k)
  · exact fun _ s => (failure.mp s).1
  · intro x s
    obtain ⟨a,b⟩ := failure.mp s
    rw [←div_eq_mul_inv,le_div_iff₀ (pos f a)]
    exact (not_le.mp b).le
  intro x _;positivity

theorem conditional (K : ℝ)
    (r : ∀ x ∈ X,∀ y ∈ X,f x = f y → t x = t y)
    (s : ∀ x ∈ X,∀ y ∈ X,g x = g y → t x = t y)
    (h : ∀ x ∈ X,part X c x = part X (pair f g) x) :
    Most X K X.card (fun x => qty X t x ≤ exp K*qty X f x →
      qty X g x ≤ exp (2*K)*qty X c x) := by
  unfold Most
  have q := cross_cost r s h
  apply markov _ q
  · exact fun _ a => (failure.mp a).1
  · intro x m
    obtain ⟨a,b⟩ := failure.mp m
    push Not at b
    obtain ⟨v,u⟩ := b
    have p : 0 < qty X t x := pos t a
    have l : 0 < qty X c x := pos c a
    change exp K ≤ qty X f x*(qty X g x*(qty X c x)⁻¹*(qty X t x)⁻¹)
    rw [←mul_assoc,←div_eq_mul_inv,le_div_iff₀ p,←mul_assoc,←div_eq_mul_inv,
      le_div_iff₀ l]
    apply le_trans (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left v
      (exp_pos K).le) l.le)
    rw [two_mul,exp_add] at u
    exact le_trans (by ring_nf;exact le_rfl) (mul_le_mul_of_nonneg_left u.le (pos f a).le)
  intro x _;positivity

end
end EpsNets3D.Transversals.Cross
