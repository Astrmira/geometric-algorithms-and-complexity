module

public import EpsNetsAnalysis.Transversals.Lattice.Fence

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph Physical Locality

namespace Physical

variable {I : Type} [Fintype I] {P : I → Site} {R : Finset (Finset (I × I))} {s : I}

/-- 只检查有目标的方向，外框的角点不需要朝外的邻点。 -/
def GridSteps (P : I → Site) (s : I) : Prop :=
  let next := fun p => ∃ u, key s u ∈ edges (forced (distP P)) ∧ P u = p
  ((∃ t, (P s).1 < (P t).1) → next ((P s).1+100,(P s).2)) ∧
  ((∃ t, (P t).1 < (P s).1) → next ((P s).1-100,(P s).2)) ∧
  ((∃ t, (P s).2 < (P t).2) → next ((P s).1,(P s).2+100)) ∧
  ((∃ t, (P t).2 < (P s).2) → next ((P s).1,(P s).2-100))

theorem GridSteps.step50 (v : GridSteps P s) {t : I} (h : ¬within (P s) (P t) 50) :
    Supplies P R (row (distP P) s t) := by
  have one (u : I) (m : key s u ∈ edges (forced (distP P)))
      (lt : sq (P u) (P t) < sq (P s) (P t)) : Supplies P R (row (distP P) s t) :=
    Or.inl ⟨_,mem_image.mpr ⟨u,mem_filter.mpr ⟨mem_univ _, (closer _ _ _).mp lt⟩,rfl⟩,m⟩
  obtain ⟨a,b,c,d⟩ := v
  simp only [within,abs_le] at h
  have g : (P s).1+50 < (P t).1 ∨ (P t).1+50 < (P s).1 ∨
      (P s).2+50 < (P t).2 ∨ (P t).2+50 < (P s).2 := by omega
  rcases g with g|g|g|g
  · obtain ⟨u,m,e⟩ := a ⟨t,by omega⟩
    apply one u m
    rw [e]; simp only [sq]; linarith
  · obtain ⟨u,m,e⟩ := b ⟨t,by omega⟩
    apply one u m
    rw [e]; simp only [sq]; linarith
  · obtain ⟨u,m,e⟩ := c ⟨t,by omega⟩
    apply one u m
    rw [e]; simp only [sq]; linarith
  · obtain ⟨u,m,e⟩ := d ⟨t,by omega⟩
    apply one u m
    rw [e]; simp only [sq]; linarith

theorem GridSteps.far (v : GridSteps P s) {t : I} (h : ¬within (P s) (P t) 900) :
    Supplies P R (row (distP P) s t) :=
  v.step50 (fun q => h ⟨q.1.trans (by decide),q.2.trans (by decide)⟩)

/-- 方框可以使用以此源为准的坐标系，反射和交换两轴均可。 -/
def Framed (P : I → Site) (R : Finset (Finset (I × I))) (s : I) :=
  ∃ V : I → Site, distP V = distP P ∧
    (∀ t, within (V s) (V t) 900 ↔ within (P s) (P t) 900) ∧ FourSides V R s

theorem Framed.far (v : Framed P R s) {t : I} (h : ¬within (P s) (P t) 900) :
    Supplies P R (row (distP P) s t) := by
  obtain ⟨V,e,g,f⟩ := v
  have a := f.far (fun y => h ((g t).mp y))
  unfold Supplies at a
  rw [e] at a
  exact a

/-- 有限局部检查。保留行来自近目标，所有近目标由它们或必选边覆盖。
其余目标仅使用四边的有限闭段证书或轴向格邻点。 -/
structure SquareRows (P : I → Site) (R : Finset (Finset (I × I))) : Prop where
  local_row : ∀ r ∈ R, ∃ s t, t ≠ s ∧ within (P s) (P t) 900 ∧ r = row (distP P) s t
  fresh : ∀ r ∈ R, Disjoint r (edges (forced (distP P)))
  covered : ∀ s t, t ≠ s → within (P s) (P t) 900 → Supplies P R (row (distP P) s t)
  boundary : ∀ s, Framed P R s ∨ GridSteps P s

theorem SquareRows.reduction (A : SquareRows P R) : Reduction (distP P) R where
  original := by
    intro r m
    obtain ⟨s,t,h,_,e⟩ := A.local_row r m
    exact ⟨s,t,h,e⟩
  fresh := A.fresh
  sufficient := by
    intro s t ne
    by_cases near : within (P s) (P t) 900
    · exact A.covered s t ne near
    exact (A.boundary s).elim (fun h => h.far near) (fun h => h.far near)

/-- 方框截断后每个保留行均完全落在半径 2172 的区域内。 -/
theorem SquareRows.support (A : SquareRows P R) {r : Finset (I × I)} (m : r ∈ R) :
    ∃ s, ∀ j ∈ r, ∃ u, key s u = j ∧ within (P s) (P u) 2172 := by
  obtain ⟨s,t,_,near,rfl⟩ := A.local_row r m
  refine ⟨s,?_⟩
  intro j hj
  obtain ⟨u,g,rfl⟩ := mem_image.mp hj
  exact ⟨u,rfl,Locality.support near ((closer _ _ _).mpr (mem_filter.mp g).2)⟩

end Physical

end
end EpsNets3D.Transversals.Lattice
