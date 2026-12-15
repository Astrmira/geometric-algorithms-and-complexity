module

public import EpsNetsAnalysis.Transversals.Proof19.MatrixBound

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J] {R : I → J → Prop}
  {E : Exp I} {p : ℝ} {d k m : ℕ}

omit [Fintype I] in
theorem same {f : Act I} (h : Low 0 f) (S T : Finset I) : f S = f T := by
  induction h with
  | monoX A z =>
    rw [card_eq_zero.mp (Nat.eq_zero_of_le_zero z), X_empty]
    rfl
  | add _ _ a b => simp [a,b]
  | smul _ _ a => simp [a]

omit [Fintype I] in
theorem constant_test (g : Act I) : Local E 1 g ↔ 0 ≤ E g := by
  constructor
  · intro h
    simpa using h (Low.one 0) (by decide)
  intro h f d a b
  have z : d = 0 := by omega
  subst d
  rw [show g*f^2 = (f ∅)^2 • g by
    ext S; simp [same a S ∅,mul_comm]]
  simpa using mul_nonneg (sq_nonneg (f ∅)) h

def dilute (p : ℝ) : Exp I :=
  p • LinearMap.proj univ + (1-p) • LinearMap.proj ∅

theorem at_dilute (p : ℝ) (f : Act I) :
    dilute p f = p*f univ + (1-p)*f ∅ := by
  simp [dilute]

theorem state (a : 0 ≤ p) (b : p ≤ 1) (d : ℕ) : State (dilute p (I:=I)) d := by
  constructor
  · rw [at_dilute];simp
  intro f h
  rw [at_dilute,Pi.pow_apply,Pi.pow_apply]
  exact add_nonneg (mul_nonneg a (sq_nonneg _)) (mul_nonneg (sub_nonneg.mpr b) (sq_nonneg _))

omit [Fintype J] in
theorem valid (a : 0 ≤ p) (b : p ≤ 1)
    (big : ∀ j, 3 ≤ (req R j).card) (c : ∀ j, 1 ≤ p*(req R j).card) :
    Relax R 1 true (dilute p) := by
  have h := state (I:=I) a b 1
  refine ⟨h,fun j => ?_,h.bounds,?_⟩
  · rw [constant_test,at_dilute]
    simp only [demand_apply,inter_univ,inter_empty,card_empty,Nat.cast_zero]
    linarith [c j]
  · intro _ j f d _ e
    have := big j
    omega

theorem price (I : Type) [Fintype I] (p : ℝ) :
    (dilute p : Exp I) cost = p*Fintype.card I := by
  rw [at_dilute]; simp [cost]

end
end EpsNets3D.Transversals.Hard.Affine
