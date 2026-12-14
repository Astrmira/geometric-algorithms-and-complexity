module

public import EpsNetsAnalysis.Transversals.Remaining.Scores

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Diagram
open scoped Classical

variable {I J : Type}

def Sparse (T : J → Finset I) :=
  ∀ j k, j ≠ k → 12 * (T j ∩ T k).card ≤ (T j).card

private theorem strict_average {a b x y : ℝ}
    (ha : 0 ≤ a) (hb : 0 ≤ b) (h : a+b = 1)
    (hx : 0 < x) (hy : 0 < y) : 0 < a*x+b*y := by
  rcases ha.eq_or_lt with r|r
  · subst a
    simp only [zero_add] at h
    simpa [h] using hy
  · exact add_pos_of_pos_of_nonneg (mul_pos r hx) (mul_nonneg hb hy.le)

theorem score_flat (D : Frame J) (i j : J) :
    Flat (fun x y => i ≠ j → D.score j x y < D.score i x y) := by
  intro x y z w a b ha hb h u v ne
  have f := strict_average ha hb h (sub_pos.mpr (u ne)) (sub_pos.mpr (v ne))
  unfold Frame.score at *
  have g : (a+b)*(D.c i-D.c j) = D.c i-D.c j := by rw [h,one_mul]
  linarith only [f,g]

-- 每个比较取一个半平面，任意四个比较合计最多排除本迹的三分之一。
theorem visible [Fintype J] {T : J → Finset I} {X Y h : I → ℝ} {D : Frame J}
    (sig : realizes T h (fun i j => D.score j (X i) (Y i)))
    (pos : ∀ j, (T j).Nonempty) (s : Sparse T) : D.visible := by
  intro i
  let cmp := fun (j : J) (x y : ℝ) => i ≠ j → D.score j x y < D.score i x y
  let bad := fun j => if i = j then (∅ : Finset I) else T i ∩ T j
  have cost (j) : 12*(bad j).card ≤ (T i).card := by
    unfold bad
    split
    · simp
    · exact s i j (by assumption)
  have good (p) (m : p ∈ T i) (j) (v : p ∉ bad j) : cmp j (X p) (Y p) := by
    intro n
    have w : p ∉ T j := by
      intro l
      apply v
      rw [show bad j = T i ∩ T j from ite_eq_right n]
      exact mem_inter.mpr ⟨m,l⟩
    have t := sig p i
    have u := sig p j
    simp only [m,w,↓reduceIte] at u t
    exact u.trans t
  have four (j k l r) : ∃ x y, cmp j x y ∧ cmp k x y ∧ cmp l x y ∧ cmp r x y := by
    have lack : ¬ T i ⊆ (bad j ∪ bad k) ∪ (bad l ∪ bad r) := by
      intro sub
      have := card_le_card sub
      have := card_union_le (bad j) (bad k)
      have := card_union_le (bad l) (bad r)
      have := card_union_le (bad j ∪ bad k) (bad l ∪ bad r)
      have := cost j
      have := cost k
      have := cost l
      have := cost r
      have := card_pos.mpr (pos i)
      omega
    obtain ⟨p,m,a⟩ := not_subset.mp lack
    simp only [mem_union,not_or] at a
    exact ⟨_,_,good p m j a.1.1,good p m k a.1.2,good p m l a.2.1,good p m r a.2.2⟩
  obtain ⟨x,y,t⟩ := plane cmp (score_flat D i) four
  exact ⟨x,y,fun j e => t j e.symm⟩

end EpsNets3D.Transversals.Ratios
