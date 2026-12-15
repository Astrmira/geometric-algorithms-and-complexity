module

public import EpsNetsAnalysis.Transversals.Lattice.Layout

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell
variable {J : Type}

/-- 各行的分数覆盖，不要求不同局部列映射到不同边。 -/
def Covered (R : Finset (Finset J)) (x : J → ℝ) : Prop :=
  ∀ r ∈ R, 1 ≤ ∑ j ∈ r, x j

variable [Fintype J] {x : J → ℝ}

namespace Cell

def value (X : Cell J) (x : J → ℝ) := ∑ j, X.price j * x j

theorem indicator (S : Finset J) : (∑ j, Cell.val S j) = (S.card : ℝ) := by
  simp [Cell.val]

theorem eval_unit (a : J) (x : J → ℝ) : ∑ j, Cell.unit a j * x j = x a := by
  simp [Cell.unit,ite_mul]

theorem eval_splice (X Y : Cell J) (m : J) (x : J → ℝ) :
    (X.splice Y m).value x = X.value x + x m + Y.value x := by
  simp only [value,splice,add_mul,sum_add_distrib,eval_unit]

omit [Fintype J] in
theorem cover_splice {X Y : Cell J} {m : J} :
    Covered (X.splice Y m).rows x ↔ Covered X.rows x ∧ Covered Y.rows x :=
  forall_mem_union

end Cell

namespace Chart

theorem eval_mapped (D : Chart) (label : ℕ → J) (x : J → ℝ) :
    (D.mapped label).value x = D.charge (fun i => x (label i)) := by
  simp only [Cell.value,mapped, div_mul_eq_mul_div, ← sum_div, sum_mul, charge]
  rw [sum_comm]
  simp only [mul_assoc, ← mul_sum, eval_unit]

omit [Fintype J] in
theorem cover_mapped (D : Chart) (label : ℕ → J) (pos : ∀ j, 0 ≤ x j)
    (g : Covered (D.mapped label).rows x) : D.covers (fun i => x (label i)) := by
  intro r m
  have h := g _ (mem_image.mpr ⟨r,List.mem_toFinset.mpr m,rfl⟩)
  apply (h.trans (sum_image_le_of_nonneg (fun i _ => pos i))).trans_eq
  rw [sum_filter]
  apply sum_congr rfl
  intro i _
  cases e : r.testBit i <;> simp

end Chart

namespace Dot

theorem fee {a b : J} {r : Finset J} (h : 1 ≤ ∑ j ∈ r, x j) (pos : ∀ j, 0 ≤ x j) :
    1 ≤ x a + x b + ∑ j, extra a b r j * x j := by
  rw [← eval_unit a x, ← eval_unit b x, ← sum_add_distrib, ← sum_add_distrib]
  have hi : r = univ.filter (fun j => j ∈ r) := by ext; simp
  calc
    1 ≤ ∑ j ∈ univ.filter (fun j => j ∈ r), x j := by rw [← hi]; exact h
    _ ≤ _ := by
      rw [sum_filter]
      refine sum_le_sum fun j _ => ?_
      have q := pos j
      unfold Cell.unit extra
      split_ifs <;> first | (exfalso; tauto) | linarith

theorem read_real {a b : J} (A : Dot a b) (pos : ∀ j, 0 ≤ x j)
    (h : Covered A.cell.rows x) : Track.Ordinary (x a) (x b) (A.cell.value x) := by
  refine ⟨?_,_,_,fee (h _ A.hl) pos,fee (h _ A.hr) pos,?_⟩
  · exact sum_nonneg fun j _ => mul_nonneg
      (div_nonneg (add_nonneg (nonneg _ _ _ _) (nonneg _ _ _ _)) (by norm_num)) (pos j)
  simp only [Cell.value,cell,div_mul_eq_mul_div,← sum_div,add_mul,sum_add_distrib]
  linarith

end Dot

theorem Route.read_real {t : Track} {l r : J} {X : Cell J} (h : Route t l r X)
    (pos : ∀ j, 0 ≤ x j) (g : Covered X.rows x) :
    t.Reading (x l) (x r) (X.value x) := by
  induction h with
  | two A B =>
    rw [cover_splice] at g
    rw [Track.Reading,eval_splice]
    exact ⟨_,_,_,A.read_real pos g.1,B.read_real pos g.2,rfl⟩
  | three A B C =>
    rw [cover_splice,cover_splice] at g
    rw [Track.Reading,eval_splice,eval_splice]
    exact ⟨_,_,_,_,_,A.read_real pos g.1.1,B.read_real pos g.1.2,C.read_real pos g.2,rfl⟩
  | insert f lab =>
    rw [Track.Reading]
    exact ⟨_,fun _ => pos _,f.data.cover_mapped lab pos g,rfl,rfl,f.data.eval_mapped lab x⟩
  | join _ _ ih ik =>
    rw [cover_splice] at g
    rw [Track.Reading,eval_splice]
    exact ⟨_,_,_,ih g.1,ik g.2,rfl⟩

end
end EpsNets3D.Transversals.Lattice
