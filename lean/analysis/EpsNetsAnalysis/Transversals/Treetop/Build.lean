module

public import EpsNetsAnalysis.Transversals.Treetop.Read
public import EpsNetsAnalysis.Transversals.Treetop.Sphere

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

open EpsNets3D.Branch

variable {I A : Type} {G : Gauge} {J : I → Jet} {M : A → Mark} {i j : I} {a b : A}


def four (i j : I) (a b : A) : Quad (I × A) := ![(i,a),(i,b),(j,a),(j,b)]

theorem four_inj (h : i ≠ j) (k : a ≠ b) : Function.Injective (four i j a b) := by
  intro c d e
  fin_cases c <;> fin_cases d <;> simp [four,h,k,Ne.symm h,Ne.symm k] at e ⊢

/-- 独立于精度选择的几何条件。其它叶子与同叶其它字母需要不同的裕量。 -/
structure Support (G : Gauge) (J : I → Jet) (M : A → Mark) (i j : I) (a b : A) (l : R) :
    Prop where
  ij : i ≠ j
  sep : G.Low ((M b).b-(M a).b) 0
  plane : Plane G (J i) (J j) l
  outer : ∀ k, k ≠ i → k ≠ j → G.lo 16 ≤ l.pair ((J k).base.diff (J i).base)
  inner : ∀ e, e ≠ a → e ≠ b →
    G.lo 16 ≤ l.pair (residue (M a) (M b) (M e) (M a).off (M b).off (M e).off)

variable {P : I × A → Pt}

theorem Support.delaunay {l : R} (h : Support G J M i j a b l)
    (D : 1000 ≤ G.depth) (hg : General P)
    (f : ∀ k e, Fit G (J k) (M e) (Jet.read G (P (k,e)))) :
    Delaunay P (four i j a b) := by
  let z (k : I) (e : A) := Jet.read G (P (k,e))
  let u := panel G (M a) (M b) (z i a) (z i b) (z j a) (z j b)
  have r : Rig G l u := h.plane.lift D (f i a) (f i b) (f j a) (f j b) h.sep
  have k : a ≠ b := by rintro rfl; exact h.sep.nz (sub_self _)
  obtain ⟨e₁,e₂,e₃⟩ := contacts G (M a) (M b) (z i a) (z i b) (z j a) (z j b)
  have t₁ := e₁.eq h.sep
  have t₂ := (e₂.eq h.sep).trans e₃
  refine Jet.ball (G:=G) (d:=u.pair (z i a)) hg (four_inj h.ij k) r.pos ?_ ?_
  · intro v
    fin_cases v
    · rfl
    · exact t₁
    · exact e₃
    · exact t₂
  rintro ⟨v,c⟩ hv
  by_cases p : v = i
  · subst v
    exact r.same (f i a) (f i b) (f i c) h.sep e₁ (h.inner c
      (by rintro rfl;exact hv ⟨0,rfl⟩) (by rintro rfl;exact hv ⟨1,rfl⟩))
  by_cases q : v = j
  · subst v
    exact e₃.symm.trans_lt (r.same (f j a) (f j b) (f j c) h.sep e₂ (h.inner c
      (by rintro rfl;exact hv ⟨2,rfl⟩) (by rintro rfl;exact hv ⟨3,rfl⟩)))
  exact r.other (f i a) (f v c) (h.outer v p q)

variable [Fintype I] [Fintype A]

/-- 一次取整，同时保留所有通过上述检验的四点。 -/
theorem build (D : 1000 ≤ G.depth) (h : ∀ i, (J i).Small G) (s : ∀ a, (M a).Small G)
    (n : 4 ≤ Fintype.card (I × A)) (w : (Fintype.card (I × A):ℝ) ≤ G.r) :
    ∃ P : I × A → Pt, Function.Injective P ∧ General P ∧
      Mesh.IntegralBound P (G.hi (8*G.depth+6)) ∧
      ∀ i j a b l, Support G J M i j a b l → Delaunay P (four i j a b) := by
  let t (x : I × A) := Jet.target G (J x.1) (M x.2)
  obtain ⟨P,hi,hg,e⟩ := Mesh.rounded n t
  have u (k : I) (c : A) : Jet.closeTo G (J k) (M c) (P (k,c)) :=
    fun z => (e (k,c) z).2.trans (pow_le_pow_left₀ (by positivity) w 10)
  refine ⟨P,hi,hg,?_,fun i j a b l g => g.delaunay D hg
    (fun k c => Jet.fit_read D (h k) (s c) (u k c))⟩
  rintro ⟨k,c⟩ z
  exact ⟨(e (k,c) z).1,Jet.point_bound D (h k) (s c) (u k c) z⟩

end
end EpsNets3D.Transversals.Treetop
