module

public import EpsNetsAnalysis.Transversals.Rim.Ordered
public import EpsNetsAnalysis.Transversals.Occurrences.Uniform

@[expose] public section

namespace EpsNets3D.Transversals.Rim
noncomputable section
open scoped Classical
open Finset

open Real Ladder Shell
variable {I J : Type} {X A S : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {σ τ : Bool}
  {g Y : I → ℝ} {p q : I} {f : I → ℕ} {K v : ℝ}

variable {u : Offset b} {Z : Finset ℤ} {a₀ : J → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W H H₀ w K₀ h : ℝ} {Y₁ : ℕ → Finset J}

variable [Fintype I] [DecidableEq I] [DecidableEq J]


def netFee (d b P₀ L : ℕ) (M w H₀ : ℝ) :=
  M*(L*Occurrences.chargeRate d (length b) P₀ w H₀)

theorem net (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (c : log X.card ≤ D) (u₀ : 0 < w)
    (h₁ : Drops.allowance (depth b) D (exp (-K)) ≤ exp H₀) (h₂ : 0 ≤ H₀)
    (mon : ∀ p ∈ X,∀ q ∈ X,Y₀ p ≤ Y₀ q → g p ≤ g q)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (t : ∀ i ∈ range L,∀ j ∈ Y₁ i,Bottom X (G j) Y₀ Y (B₁ j) (a₀ j))
    (v : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧
      ∀ p ∈ A₀ j,Local X Y₀ Y g b u K (B₁ j) (z₀ j) (a₀ j) p) :
    TimeGrid.Budget G Y₁ L M (netFee d b P₀ L M w H₀*X.card) := by
  apply TimeGrid.Budget.constant (C:=Occurrences.chargeRate d (length b) P₀ w H₀*X.card)
    _ (by unfold netFee;exact le_of_eq (by ring))
  intro i r
  apply Occurrences.uniform (k:=z₀) (U:=active X Y g b u K)
    dim m (s i r) (fun _ _ => filter_subset ..) _ u₀ h₂
  · intro ξ _
    have a := tree e u K ξ mon
      (T:=Occurrences.assigned (Y₁ i) z₀ ξ)
      (fun _ q => t i r _ (Occurrences.member.mp q).1)
    refine ⟨_,_,_,a,?_⟩
    intro j m
    obtain ⟨z,f⟩ := Occurrences.member.mp m
    apply (v i r _ z).1.trans
    apply Nat.cast_le.mpr
    apply card_le_card
    intro p k
    rw [←f]
    exact marked ((v i r _ z).2 p k)
  exact (cost (Nat.cast_nonneg _) c ..).trans (mul_le_mul_of_nonneg_right h₁ (Nat.cast_nonneg _))

end
end EpsNets3D.Transversals.Rim
