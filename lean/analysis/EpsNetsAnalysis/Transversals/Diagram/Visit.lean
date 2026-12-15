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

theorem slope_order (h : D.wall i k y ≤ D.wall i j y)
    (g : D.wall i j z < D.wall i k z) (yz : y < z) : D.slope i j < D.slope i k := by
  by_contra! n
  unfold wall at h g
  nlinarith only [h,g,mul_nonneg (sub_nonneg.mpr n) (sub_nonneg.mpr yz.le)]

theorem swing (h : D.wall i j y = D.wall i k y) (g : D.slope i j < D.slope i k) :
    D.wall i j z < D.wall i k z ↔ y < z := by
  have e : D.wall i k z - D.wall i j z = (D.slope i k - D.slope i j)*(z-y) := by
    unfold wall at h ⊢
    linarith only [h]
  rw [← sub_pos,e,show (0:ℝ) = (D.slope i k - D.slope i j)*0 by simp,
    mul_lt_mul_iff_right₀ (sub_pos.mpr g),sub_pos]

theorem segment (a : D.wall i j y < D.wall i k y) (b : D.wall i j z < D.wall i k z)
    (e : y ≤ t) (f : t ≤ z) : D.wall i j t < D.wall i k t := by
  unfold wall at *
  rcases le_total (D.slope i j) (D.slope i k) with u|u
  · nlinarith only [a,mul_nonneg (sub_nonneg.mpr u) (sub_nonneg.mpr e)]
  · nlinarith only [b,mul_nonneg (sub_nonneg.mpr u) (sub_nonneg.mpr f)]

def cut (D : Frame I) (i j k : I) :=
  (D.intercept i j-D.intercept i k)/(D.slope i k-D.slope i j)

theorem cut_eq (h : D.slope i j < D.slope i k) :
    D.wall i j (D.cut i j k) = D.wall i k (D.cut i j k) := by
  have a := (sub_pos.mpr h).ne'
  unfold wall cut
  field_simp
  ring

/-- 一条右侧边开始出现的时刻。此时左侧的所有约束依然严格。 -/
structure Visit (D : Frame I) (i j : I) (y : ℝ) : Prop where
  right : D.p i < D.p j
  floor : ∀ k, D.p i < D.p k → D.wall i j y ≤ D.wall i k y
  left : ∀ k, D.p k < D.p i → D.wall i k y < D.wall i j y
  next : ∃ z, y < z ∧ D.wins i j z
  prior : ∃ k, D.p i < D.p k ∧ D.wall i j y = D.wall i k y ∧ D.slope i j < D.slope i k

theorem Visit.unique (h : D.Visit i j y) (g : D.Visit i k y) : j = k := by
  by_contra a
  obtain ⟨z,b,c⟩ := h.next
  obtain ⟨t,d,e⟩ := g.next
  have u := slope_order (g.floor _ h.right) (c.2.1 _ g.right (Ne.symm a)) b
  exact u.not_ge (slope_order (h.floor _ g.right) (e.2.1 _ h.right a) d).le

theorem start [Fintype I] (h : D.wins i j z) (g : D.wins i r y)
    (n : j ≠ r) (b : y < z) : ∃ t, D.Visit i j t := by
  let W := univ.filter fun k => D.p i < D.p k ∧ D.wall i k y ≤ D.wall i j y ∧ k ≠ j
  have v : r ∈ W := mem_filter.mpr ⟨mem_univ _,g.1,(g.2.1 _ h.1 n).le,n.symm⟩
  have ord (k) (m : k ∈ W) : D.p i < D.p k ∧ D.slope i j < D.slope i k ∧
      y ≤ D.cut i j k ∧ D.cut i j k < z := by
    obtain ⟨_,p,q,a⟩ := mem_filter.mp m
    have u := h.2.1 k p a
    have sl := slope_order q u b
    exact ⟨p, sl,le_of_not_gt (mt (swing (cut_eq sl) sl).mpr q.not_gt),
      (swing (cut_eq sl) sl).mp u⟩
  obtain ⟨k,m,ma⟩ := exists_max_image W (D.cut i j) ⟨_,v⟩
  obtain ⟨p,sl,lo,hi⟩ := ord k m
  refine ⟨D.cut i j k,h.1,?_,?_,⟨z,hi,h⟩,⟨k,p,cut_eq sl,sl⟩⟩
  · intro a ha
    by_cases e : a = j
    · subst a; exact le_rfl
    rcases lt_or_ge (D.wall i j y) (D.wall i a y) with f|f
    · exact (segment f (h.2.1 a ha e) lo hi.le).le
    have w : a ∈ W := mem_filter.mpr ⟨mem_univ _,ha,f,e⟩
    have s := (ord a w).2.1
    rcases (ma a w).eq_or_lt with u|u
    · rw [←u,cut_eq s]
    · exact ((swing (cut_eq s) s).mpr u).le
  intro a ha
  have hg := g.2.2 a ha
  have l : D.wall i r y ≤ D.wall i j y := (g.2.1 _ h.1 n).le
  exact segment (hg.trans_le l) (h.2.2 a ha) lo hi.le

end Frame

end
end EpsNets3D.Transversals.Diagram
