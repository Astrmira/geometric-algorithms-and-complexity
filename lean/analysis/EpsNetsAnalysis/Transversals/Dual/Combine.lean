module

public import EpsNetsAnalysis.Transversals.Dual.Hereditary

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

variable [Fintype V] [Fintype X] {U : V → X → Prop} {m : ℕ} {r t B : ℝ}

def Tickets (U : V → X → Prop) (r : ℝ) (T : Finset V) :=
  ∀ x, r ≤ ((Thin.row U univ x).card:ℝ) → ∃ i ∈ T, U i x

omit [Fintype X] in
theorem combine_masks {D : Type} [Fintype D] [Nonempty D]
    (M : D → V → X → Prop) (e : ∀ i x, U i x ↔ ∃ d, M d i x)
    (w : ∀ d, ∃ T, Tickets (M d) (r/Fintype.card D) T ∧ (T.card:ℝ) ≤ B) :
    ∃ T, Tickets U r T ∧ (T.card:ℝ) ≤ Fintype.card D*B := by
  choose N h a using w
  refine ⟨univ.biUnion N,?_,?_⟩
  · intro x heavy
    let R := fun d => Thin.row (M d) univ x
    obtain ⟨d,hd,g⟩ := exists_max_image univ (fun d => (R d).card) univ_nonempty
    have c : (Thin.row U univ x).card ≤ Fintype.card D*(R d).card := calc
      _ ≤ (univ.biUnion R).card := card_le_card (by
        intro i v
        obtain ⟨j,b⟩ := (e i x).mp (Thin.in_row.mp v).2
        exact mem_biUnion.mpr ⟨j,mem_univ _,Thin.in_row.mpr ⟨mem_univ _,b⟩⟩)
      _ ≤ ∑ j, (R j).card := card_biUnion_le
      _ ≤ ∑ _ : D, (R d).card := sum_le_sum g
      _ = _ := by simp
    have u : r/Fintype.card D ≤ ((R d).card:ℝ) := by
      rw [div_le_iff₀ (by positivity),mul_comm]
      exact heavy.trans (by exact_mod_cast c)
    obtain ⟨i,v,l⟩ := h d x u
    exact ⟨i,mem_biUnion.mpr ⟨d,hd,v⟩,(e i x).mpr ⟨d,l⟩⟩
  · calc
      _ ≤ ((∑ d, (N d).card : ℕ):ℝ) := Nat.cast_le.mpr card_biUnion_le
      _ = ∑ d, ((N d).card:ℝ) := by push_cast; rfl
      _ ≤ ∑ _ : D, B := sum_le_sum (fun i _ => a i)
      _ = _ := by simp

theorem ticket_bound (s : Thin.Simple U L) (a : 0 < m) (g : (L:ℝ) ≤ Real.exp m)
    (v : 0 < r) :
    ∃ T, Tickets U r T ∧ (T.card:ℝ) ≤ 2^86*m*(Fintype.card V:ℝ)/r := by
  obtain ⟨T,h,n⟩ := s.net a g univ (Nat.ceil_pos.mpr v)
  refine ⟨T,fun x q => h.2 x (Nat.ceil_le.mpr q),?_⟩
  rw [le_div_iff₀ v]
  apply le_trans (mul_le_mul_of_nonneg_left (Nat.le_ceil r) (Nat.cast_nonneg _))
  rw [card_univ] at n
  exact_mod_cast n

end
end EpsNets3D.Transversals.Dual
