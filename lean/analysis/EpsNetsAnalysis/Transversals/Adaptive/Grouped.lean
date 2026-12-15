module

public import EpsNetsAnalysis.Transversals.Adaptive.Choice
public import EpsNetsAnalysis.Transversals.Occurrences.Uniform

@[expose] public section

namespace EpsNets3D.Transversals.Adaptive
noncomputable section
open scoped Classical
open Finset

open Real Raffle TimeGrid
variable {I J α β γ : Type} {i j n d p D L : ℕ} {q h w C B M x y u K : ℝ}
  {X : Finset I} {A : Finset ℕ} {Y : ℕ → Finset J} {S : J → Finset I}

open Occurrences CurveOrder Shallow
variable [DecidableEq I] [DecidableEq J] [Fintype I] {P : I → Test d} {b s : ℕ}
  {T : Finset J}


def price (d s p : ℕ) (q w : ℝ) := surcharge q w (chargeRate d s p q 0)

theorem price_pos (d s p : ℕ) (a : 1 ≤ q) (c : 1 ≤ w) : 0 < price d s p q w := by
  have y := log_nonneg (one_le_mul_of_one_le_of_one_le a c)
  have e := positive (by linarith : 0 < q) le_rfl d s p
  unfold price surcharge
  positivity

structure Dense (X : Finset I) (S : J → Finset I) (T : Finset J)
    (s i : ℕ) (q : ℝ) : Prop where
  data : ∃ (f : I → ℝ) (E A : J → Finset I),
    Raffle.Tree f E A S T X s ∧ ∀ j ∈ T,2^i/q ≤ (A j).card

omit [Fintype I] [DecidableEq J] in
theorem Dense.fit (y : Dense X S T s i q) (e : 0 < q) (p : T.Nonempty) :
    (2:ℝ)^i ≤ q*X.card := by
  obtain ⟨_,_,_,r,t⟩ := y.data
  obtain ⟨j,a⟩ := p
  exact (div_le_iff₀' e).mp ((t j a).trans (Nat.cast_le.mpr
    (card_le_card (r.inside _ a).2.1)))

theorem local_group (dim : 4 ≤ d) (m : X.card ≤ 2^p) (v : 0 ≤ M)
    (a : 1 ≤ q) (c : 1 ≤ w) (h : ∀ i ∈ range L,∀ j ∈ Y i,Strict P (S j))
    (f : ∀ i ∈ range L,Hits S (Y i) w) (k : ∀ i ∈ range L,Dense X S (Y i) s i q) :
    Budget S Y L M (M*(price d s p q w*X.card)) := by
  have e : 0 < q := by linarith
  apply economical a c (positive e le_rfl d s p).le v (fun i t => (k i t).fit e)
    (Nat.cast_nonneg _) f
  intro i y
  obtain ⟨_,_,_,r,t⟩ := (k i y).data
  exact alone dim m (h i y) e r t

theorem combined [DecidableEq α] {key : ℕ → J → α} {U : α → Finset I} {Z : Finset α}
    (dim : 4 ≤ d) (m : ∀ z ∈ Z,(U z).card ≤ 2^p) (v : 0 ≤ M)
    (a : 1 ≤ q) (c : 1 ≤ w) (h : ∀ i ∈ range L,∀ j ∈ Y i,Strict P (S j))
    (u : ∀ i ∈ range L,∀ j ∈ Y i,key i j ∈ Z)
    (f : ∀ z ∈ Z,∀ i ∈ range L,Hits S (assigned (Y i) (key i) z) w)
    (k : ∀ z ∈ Z,∀ i ∈ range L,Dense (U z) S (assigned (Y i) (key i) z) s i q)
    (y : ∑ z ∈ Z,((U z).card:ℝ) ≤ C) :
    Budget S Y L M (M*(price d s p q w*C)) := by
  have g := Budget.collect Z (fun z i => assigned (Y i) (key i) z)
    (fun z => M*(price d s p q w*(U z).card)) (fun z r =>
      local_group dim (m z r) v a c (fun i t j b => h i t j (member.mp b).1)
        (f z r) (k z r))
  apply g.mono
  · intro i r j l
    exact mem_biUnion.mpr ⟨_,u _ r _ l,member.mpr ⟨l,rfl⟩⟩
  rw [←mul_sum,←mul_sum]
  exact mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_left y (price_pos _ _ _ a c).le) v

end
end EpsNets3D.Transversals.Adaptive
