module

public import EpsNetsAnalysis.Transversals.PowerSlice.Design

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}


def bin (τ x : ℝ) := ⌊x/τ⌋
def capacity (τ : ℝ) := ⌈1/τ⌉₊+1

theorem width_pos (τ : ℝ) : 1 ≤ (capacity τ:ℝ) := by
  unfold capacity
  push_cast
  linarith [Nat.cast_nonneg (α:=ℝ) ⌈1/τ⌉₊]

theorem unit (u : 0 < τ) (r : t+τ ≤ x) (e : bin τ x=bin τ z) : t < z := by
  have h : t/τ+1 ≤ x/τ := by
    rw [le_div_iff₀ u,add_mul,div_mul_cancel₀ _ u.ne',one_mul];exact r
  have a := Int.floor_mono h
  rw [Int.floor_add_one] at a
  unfold bin at e
  by_contra! d
  have := Int.floor_mono (div_le_div_of_nonneg_right d u.le)
  omega

theorem bins (u : 0 < τ) (r : ∀ p ∈ A,t+τ ≤ g p ∧ g p-t < 1) :
    ((A.image (fun p => bin τ (g p))).card:ℝ) ≤ capacity τ := by
  let Z := Ico (bin τ t) (bin τ t+(capacity τ:ℤ))
  have q : A.image (fun p => bin τ (g p)) ⊆ Z := by
    intro _ x
    obtain ⟨p,n,rfl⟩ := mem_image.mp x
    obtain ⟨d,e⟩ := r p n
    have v : g p/τ ≤ t/τ+(⌈1/τ⌉₊:ℝ) := by
      apply le_trans _ (add_le_add_right (Nat.le_ceil _) _)
      rw [←add_div]
      exact div_le_div_of_nonneg_right (by linarith) u.le
    have z := Int.floor_mono v
    rw [Int.floor_add_natCast] at z
    apply mem_Ico.mpr
    refine ⟨Int.floor_mono (div_le_div_of_nonneg_right (by linarith) u.le),?_⟩
    unfold bin capacity
    omega
  exact Nat.cast_le.mpr ((card_le_card q).trans_eq (by simp [Z,Int.card_Ico]))

def cell (X : Finset I) (g : I → ℝ) (τ : ℝ) (k : Option ℤ) :=
  X.filter fun p => k=none ∨ some (bin τ (g p))=k

theorem two_cells (X : Finset I) (g : I → ℝ) (τ : ℝ) (Z : Finset (Option ℤ)) :
    ∑ k ∈ Z,((cell X g τ k).card:ℝ) ≤ exp 1*X.card := by
  apply Occurrences.count (U:=cell X g τ) (fun _ _ => filter_subset ..)
  intro p _
  have y : Occurrences.through Z (cell X g τ) p ⊆ {none,some (bin τ (g p))} := by
    intro k s
    exact (mem_filter.mp (Occurrences.incident.mp s).2).2.elim
      (fun e => mem_insert.mpr (.inl e)) (fun e => mem_insert.mpr (.inr (mem_singleton.mpr e.symm)))
  exact (Nat.cast_le.mpr (card_le_card y)).trans
    (by simp;linarith only [add_one_le_exp (1:ℝ)])

end
end EpsNets3D.Transversals.PowerSlice
