module

public import EpsNetsAnalysis.Transversals.Embedding16.Dot

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


/-- 两个附加坐标分别保存部件编号和消去平移项的二次量。 -/
abbrev Slot (V : Type) := V ⊕ Fin 2

variable [Fintype V]

def offset (R : ℝ) (c u : V → ℝ) (i : ℝ) :=
  -(R^2*(dot c c+i^2)) - R*dot u c

def query (R : ℝ) (c v : V → ℝ) (i : ℝ) : Slot V → ℝ :=
  pair (R • c + v) ![i,dot c c+i^2+2*dot c v/R]

def label (R : ℝ) (c u : V → ℝ) (i : ℝ) : Slot V → ℝ :=
  pair ((2*R) • c + u) ![2*R^2*i,-R^2]

def axis (c : V → ℝ) : Slot V → ℝ := pair c 0

def spill (R : ℝ) (c v : V → ℝ) (i : ℝ) : Slot V → ℝ :=
  pair v ![i,dot c c+i^2+2*dot c v/R]

theorem query_split (R : ℝ) (c v : V → ℝ) (i : ℝ) :
    query R c v i = R • axis c + spill R c v i := by
  ext x
  cases x <;> simp [query,axis,spill,pair]

omit [Fintype V] in
theorem axis_small {c : V → ℝ} (h : small H 1 c) (p : 0 ≤ H) :
    small H 1 (axis c) := h.pair (fun _ => zero_budget p 1)

theorem axis_dot (c g : V → ℝ) : dot (axis c) (axis g) = dot c g := by
  rw [axis,axis,dot_pair,zero_left,add_zero]

theorem exact_dot {R : ℝ} (p : 0 < R) (c u g v : V → ℝ) (i j : ℝ) :
    offset R c u i + dot (label R c u i) (query R g v j) =
    dot u v - R^2*(dot (c-g) (c-g)+(i-j)^2) +
      R*(2*dot (c-g) v + dot u (g-c)) := by
  rw [offset,label,query,dot_pair,dot_add_left,dot_add_right,dot_add_right]
  simp only [dot_scale_left,dot_scale_right,dot_sub_left,dot_sub_right,dot_comm g c]
  have z : dot ![2*R^2*i,-R^2] ![j,dot g g+j^2+2*dot g v/R] =
      (2*R^2*i)*j + (-R^2)*(dot g g+j^2+2*dot g v/R) := by
    simp [dot,Fin.sum_univ_two]
  rw [z]
  field_simp
  ring

theorem right_dot {R : ℝ} (p : 0 < R) (c u v : V → ℝ) (i : ℝ) :
    offset R c u i + dot (label R c u i) (query R c v i) = dot u v := by
  simp [exact_dot p,zero_left,zero_right]

def tag [Fintype J] (j : J) : ℝ := (Fintype.equivFin J j).val

theorem tag_small [Fintype J] (h : (Fintype.card J:ℝ) ≤ H) (i : J) :
    budget H 1 (tag i) := by
  apply one_budget
  unfold tag
  rw [abs_of_nonneg (Nat.cast_nonneg _)]
  exact (Nat.cast_le.mpr (Fintype.equivFin J i).isLt.le).trans h

theorem tag_gap [Fintype J] {i j : J} (h : i ≠ j) :
    1 ≤ (tag i-tag j)^2 := by
  have n := ((Fin.val_injective).comp (Fintype.equivFin J).injective).ne h
  rcases lt_or_gt_of_ne n with l|l
  · have e : tag i+1 ≤ tag j := by
      unfold tag;exact_mod_cast (show (Fintype.equivFin J i).val+1 ≤ (Fintype.equivFin J j).val from l)
    nlinarith [sq_nonneg (tag i-tag j+1)]
  have e : tag j+1 ≤ tag i := by
    unfold tag;exact_mod_cast (show (Fintype.equivFin J j).val+1 ≤ (Fintype.equivFin J i).val from l)
  nlinarith [sq_nonneg (tag i-tag j-1)]

end
end EpsNets3D.Transversals.Embedding16
