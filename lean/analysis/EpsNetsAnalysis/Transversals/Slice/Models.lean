module

public import EpsNetsAnalysis.Transversals.Slice.Ball
public import EpsNetsAnalysis.Transversals.Slice.Reduction

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Precision Shallow Real
variable {I J α ρ : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b : ℕ} {t : ℝ} {R : ρ → α → Prop} {f g : I → ℝ} {P : Finset α}


omit [DecidableEq I] in
theorem site_codes (h : 1 ≤ b) (ρ : Type) (m : ∀ i, ShortPair b (f i,g i))
    (e : Function.Injective (fun i => (f i,g i))) : FewInputs b I ρ := by
  apply Or.inl
  apply card_code h (fun i => ((f i,g i),(f i,g i))) (fun i => ⟨m i,m i⟩)
  exact fun _ _ x => e (congrArg Prod.fst x)

def form (O : Oval) : ContinuousAxisEllipse2 ℝ :=
  ⟨(1/O.h)^2,(1/O.v)^2,O.a,O.b,1,by have := O.ph;positivity,
    by have := O.pv;positivity,by norm_num⟩

theorem form_test (O : Oval) (p : ℝ × ℝ) : O.test p ↔ (form O).contains p := by
  simp only [form,ContinuousAxisEllipse2.contains,Oval.test,div_eq_mul_inv]
  ring_nf

theorem pullback {σ : Type} (v : Lifted R 4)
    (q : σ → ρ) : Lifted (fun i => R (q i)) 4 := by
  obtain ⟨A,c,h,p⟩ := v
  exact ⟨A,c,h,fun i => p (q i)⟩

theorem oval_lift : Lifted Oval.test 4 := by
  obtain ⟨A,c,h,p⟩ := Shallow.ellipses
  refine ⟨A,c,h,fun O => ?_⟩
  obtain ⟨w,d,m⟩ := p (form O)
  exact ⟨w,d,fun x => (form_test O x).trans (m x)⟩

theorem oval_code (b : ℕ) (I : Type) [Fintype I] : FewInputs b I {Q // ovalBits b Q} := by
  right
  refine ⟨fun Q => ((Q.val.a,Q.val.b),(Q.val.h,Q.val.v)),
    fun Q => ⟨⟨Q.property.1,Q.property.2.1⟩,Q.property.2.2⟩,?_⟩
  rintro ⟨⟨a,c,d,e,v,w⟩,p⟩ ⟨⟨a',c',d',e',v',w'⟩,q⟩ m
  simp only [Prod.mk.injEq] at m
  rcases m with ⟨⟨rfl,rfl⟩,rfl,rfl⟩
  rfl

theorem ball_code (b : ℕ) (I : Type) [Fintype I] : FewInputs b I {B // ballBits b B} := by
  right
  refine ⟨fun B => ((B.val.cx,B.val.cy),(B.val.cz,B.val.rSq)),
    fun B => ⟨⟨B.property.1,B.property.2.1⟩,B.property.2.2⟩,?_⟩
  rintro ⟨⟨a,c,d,e,v⟩,p⟩ ⟨⟨a',c',d',e',v'⟩,q⟩ m
  simp only [Prod.mk.injEq] at m
  rcases m with ⟨⟨rfl,rfl⟩,rfl,rfl⟩
  rfl


end
end EpsNets3D.Transversals.Slice
