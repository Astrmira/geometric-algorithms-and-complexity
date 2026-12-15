module

public import EpsNetsAnalysis.Transversals.Remaining.GapLengths

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g h : ℕ} {X Y : Type} [Fintype X] [Fintype Y]

def minimum (A : Tri X Y) (w : ℕ) :=
  sInf {k : ℕ | ∃ x, w ≤ size x ∧ errors A x = k}

theorem lower_min (A : Tri X Y) (w : ℕ) (p : w ≤ Fintype.card X) :
    ∃ x, w ≤ size x ∧ errors A x = minimum A w := by
  have a : size (fun _ : X => true) = Fintype.card X := by simp [size]
  exact Nat.sInf_mem (s:={k : ℕ | ∃ x, w ≤ size x ∧ errors A x = k})
    ⟨_,(fun _ => true),p.trans_eq a.symm,rfl⟩

theorem upper_min (A : Tri X Y) (w : ℕ) (x : X → Bool) (p : w ≤ size x) :
    minimum A w ≤ errors A x := Nat.sInf_le (s:={k : ℕ | ∃ x, w ≤ size x ∧ errors A x = k})
      ⟨x,p,rfl⟩

theorem normalize_bounds (g h : ℕ) (b : ℕ) :
    let m : ℚ := (totalPer g*h:ℕ)
    (baseline g*m ≤ b ↔ 24*h ≤ b) ∧
    ((b:ℚ) ≤ easyRatio g*m ↔ b ≤ 2*(cellsPer g*h)) ∧
    (hardRatio g*m ≤ b ↔ 190*(cellsPer g*h)+12*h ≤ 95*b) := by
  intro m
  have y : 0 < (totalPer g:ℚ) := by exact_mod_cast total_pos g
  have l : baseline g*m = (24*h:ℕ) := by
    unfold baseline m
    push_cast
    field_simp
  have e : easyRatio g*m = (2*(cellsPer g*h):ℕ) := by
    unfold easyRatio m
    push_cast
    field_simp
  have a : hardRatio g*m = ((190*(cellsPer g*h)+12*h:ℕ):ℚ)/95 := by
    unfold hardRatio m
    push_cast
    field_simp
  rw [l,e,a,div_le_iff₀ (by norm_num : (0:ℚ)<95),mul_comm (b:ℚ)]
  norm_cast

end
end EpsNets3D.Transversals.LongGap
