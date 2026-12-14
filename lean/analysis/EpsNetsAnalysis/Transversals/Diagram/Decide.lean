module

public import EpsNetsAnalysis.Transversals.Diagram.Frame

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}

namespace Frame
variable {D : Frame I}


/-- 一元严格不等式组的消元。每个下端点必须严格小于每个上端点。 -/
def pairs (A B : I → ℝ) : Prop :=
  (∀ k, A k = 0 → 0 < B k) ∧
  ∀ k l, A k < 0 → 0 < A l → B k / A k < B l / A l

theorem choose_height [Fintype I] (A B : I → ℝ) :
    pairs A B ↔ ∃ y : ℝ, ∀ k, A k * y < B k := by
  constructor
  · rintro ⟨a,b⟩
    let U := univ.filter fun k => 0 < A k
    let L := univ.filter fun k => A k < 0
    let f := fun k => B k / A k
    suffices ∃ y, (∀ k ∈ L, f k < y) ∧ (∀ k ∈ U, y < f k) by
      obtain ⟨y,l,u⟩ := this
      refine ⟨y,fun k => ?_⟩
      rcases lt_trichotomy (A k) 0 with v|v|v
      · rw [mul_comm]
        exact (div_lt_iff_of_neg v).mp (l _ (mem_filter.mpr ⟨mem_univ _,v⟩))
      · rw [v,zero_mul]; exact a _ v
      · rw [mul_comm]
        exact (lt_div_iff₀ v).mp (u _ (mem_filter.mpr ⟨mem_univ _,v⟩))
    rcases L.eq_empty_or_nonempty with h|h
    · rcases U.eq_empty_or_nonempty with q|q
      · exact ⟨0,by simp [h,q]⟩
      obtain ⟨k,_,lo⟩ := exists_min_image U f q
      exact ⟨f k-1,by simp [h],fun j m => (sub_lt_self _ one_pos).trans_le (lo j m)⟩
    obtain ⟨k,mk,v⟩ := exists_max_image L f h
    rcases U.eq_empty_or_nonempty with q|q
    · exact ⟨f k+1,fun j m => (v j m).trans_lt (lt_add_one _),by simp [q]⟩
    obtain ⟨l,ml,w⟩ := exists_min_image U f q
    obtain ⟨y,p,t⟩ := exists_between (b k l (mem_filter.mp mk).2 (mem_filter.mp ml).2)
    exact ⟨y,fun j m => (v j m).trans_lt p,fun j m => t.trans_le (w j m)⟩
  rintro ⟨y,v⟩
  constructor
  · intro k e
    simpa [e] using v k
  intro k l a b
  exact ((div_lt_iff_of_neg a).mpr (by rw [mul_comm];exact v k)).trans
    ((lt_div_iff₀ b).mpr (by rw [mul_comm];exact v l))

def change (D : Frame I) (i j k : I) : ℝ :=
  if k=i ∨ k=j then 0 else (D.p k-D.p i)*D.slope i j + D.q k-D.q i

def threshold (D : Frame I) (i j k : I) : ℝ :=
  if k=i ∨ k=j then 1 else (D.p i-D.p k)*D.intercept i j + D.c i-D.c k

def linked (D : Frame I) (i j : I) : Prop :=
  i ≠ j ∧ pairs (D.change i j) (D.threshold i j)

theorem single :
    D.change i j k * y < D.threshold i j k ↔
    (k ≠ i → k ≠ j → D.score k (D.wall i j y) y < D.score i (D.wall i j y) y) := by
  by_cases a : k=i ∨ k=j
  · rcases a with rfl|rfl <;> simp [change,threshold]
  rw [not_or] at a
  rw [imp_iff_right a.1,imp_iff_right a.2]
  unfold change threshold
  rw [ite_eq_right (not_or.mpr a),ite_eq_right (not_or.mpr a)]
  unfold score wall
  constructor <;> intro h <;> linarith

theorem checked [Fintype I] : D.linked i j ↔ D.edge i j := by
  rw [linked,choose_height,edge]
  apply and_congr_right
  intro n
  constructor
  · rintro ⟨y,h⟩
    exact ⟨_,y,(at_wall n).mpr rfl,fun k => single.mp (h k)⟩
  rintro ⟨x,y,e,h⟩
  rw [at_wall n] at e
  subst x
  exact ⟨y,fun k => single.mpr (h k)⟩
end Frame

end
end EpsNets3D.Transversals.Diagram
