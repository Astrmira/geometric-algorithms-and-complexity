module

public import EpsNetsAnalysis.Transversals.Remaining.SamplingTags
public import EpsNetsAnalysis.Transversals.Remaining.RoundWord

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R D Q k h : ℕ} (A : Palette R D Q)

abbrev Tag (h D Q : ℕ) := Picks h D × (Fin h → Fin Q)
abbrev Slots (D : ℕ) := Fin D × Block

def assembled (b : Fin D → Vec Block) : Vec (Slots D) := fun p => b p.1 p.2

theorem assembled_sq (b : Fin D → Vec Block) : sq (assembled b) = ∑ i, sq (b i) := by
  simp [sq,assembled,Fintype.sum_prod_type]

theorem assembled_dist (a b : Fin D → Vec Block) :
    diff (assembled a) (assembled b) = ∑ i, diff (a i) (b i) := by
  simp [diff,sq,assembled,Fintype.sum_prod_type]

def Palette.line (i : Fin R) : Vec (Slots D) := assembled (fun d => block (A.color i d))

def slot (t : Tag h D Q) (d : Fin D) : Vec Block :=
  if p : ∃ i, t.1 i = d then block (t.2 p.choose) else 0

def stripes (t : Tag h D Q) := assembled (slot t)

def weight (D Q : ℕ) : ℤ := D*(Q:ℤ)^2

theorem Palette.line_norm (i : Fin R) : sq (A.line i) = weight D Q := by
  simp [Palette.line,assembled_sq,block_norm,weight]

theorem tag_le (t : Tag h D Q) : sq (stripes t) ≤ weight D Q := by
  rw [stripes,assembled_sq]
  have m (d : Fin D) : sq (slot t d) ≤ (Q:ℤ)^2 := by
    unfold slot
    split
    · exact (block_norm _).le
    rw [sq_nil];exact _root_.sq_nonneg _
  simpa [weight] using (sum_le_sum (s:=univ) fun d _ => m d)

def Palette.written (i : Fin R) (w : Picks h D) : Tag h D Q :=
  (w,fun a => A.color i (w a))

theorem Palette.slot_eq (i : Fin R) (w : Picks h D) (d : Fin D) :
    slot (A.written i w) d =
      if ∃ j, w j = d then block (A.color i d) else 0 := by
  unfold slot written
  dsimp only
  split
  next e =>
    rw [e.choose_spec]
  next => rfl

theorem Palette.distinguished (i u : Fin R) (w : Picks h D)
    (a : ∃ j, A.color i (w j) ≠ A.color u (w j)) :
    diff (A.line i) (stripes (A.written i w)) < diff (A.line u) (stripes (A.written i w)) := by
  simp only [Palette.line,stripes,assembled_dist,Palette.slot_eq]
  apply sum_lt_sum
  · intro d _
    split
    · rw [diff_zero]; exact sq_nonneg _
    simp [diff,block_norm]
  obtain ⟨j,b⟩ := a
  refine ⟨w j,mem_univ _,?_⟩
  rw [ite_eq_left (show ∃ z, w z = w j from ⟨j,rfl⟩),diff_zero]
  exact diff_pos (block_ne b.symm)

end
end EpsNets3D.Transversals.Parametric
