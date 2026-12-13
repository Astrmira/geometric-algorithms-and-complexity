module

public import EpsNetsAnalysis.TwoB.SmoothGlue

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Upper Filter Topology
open scoped ContDiff

variable {I J : Type} [Fintype I] [Fintype J] {u v l h ρ : ℝ}

def slide (c : CubicPoly) (b : ℝ) : CubicPoly :=
  ⟨c.c0-c.c1*b+c.c2*b^2-c.c3*b^3,c.c1-2*c.c2*b+3*c.c3*b^2,c.c2-3*c.c3*b,c.c3⟩

theorem slide_eval (x b : ℝ) (c : CubicPoly) : (slide c b).eval (x+b) = c.eval x := by
  unfold slide CubicPoly.eval
  ring

def pattern (Q : I → Pt) (C : J → CubicPoly) (j : J) (i : I) :=
  (Q i).2 < (C j).eval (Q i).1

theorem positive_model (Q : I → Pt) (C : J → CubicPoly) :
    ∃ (R : I → Pt) (D : J → CubicPoly), (∀ i, 0 < (R i).1) ∧
      Function.Injective (fun i => (R i).1) ∧
      ∀ i j, separate (pattern Q C j i) ((R i).2 - (D j).eval (R i).1) := by
  obtain ⟨S,a,z⟩ := strict_cubics Q C
  have p : ∀ᶠ t in atTop, ∀ i, 0 < (S i).1 + t := by
    refine eventually_all.mpr fun i => ?_
    exact (eventually_gt_atTop (-(S i).1)).mono (fun _ e => by linarith)
  obtain ⟨b,pos⟩ := p.exists
  exact ⟨fun i => ((S i).1+b,(S i).2),fun j => slide (C j) b,pos,
    fun _ _ e => a (add_right_cancel e),fun i j => by
      simp only [slide_eval]
      exact z i j⟩

def onGraph (F : ℝ → ℝ) (u v δ : ℝ) (p : Pt) :=
  ∃ s : ℝ, 0 < s ∧ s < δ ∧ p = (u*X s,v*(Y s+F s))

def represented (B : J → I → Prop) (u v l h ρ δ : ℝ) (F : ℝ → ℝ) :=
  ∃ (p : I → Pt) (E : J → Family l h u v ρ),
    Placed u v ρ p ∧ (∀ i, onGraph F u v δ (p i)) ∧
    ∀ i j, strictMatch (B j i) (E j).val (p i)

/-- 先固定各行的参数，再缩小每张表的插值函数振幅。 -/
theorem one_pattern (Q : I → Pt) (C : J → CubicPoly)
    (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v) (b : 0 < ρ)
    (z : ℝ) (w : 0 < z) :
    ∃ a, 0 < a ∧ a < z ∧ localProperty (represented (pattern Q C) u v l h ρ ρ) a z := by
  obtain ⟨R,D,p,n,m⟩ := positive_model Q C
  have u0 : Tendsto id (𝓝[>] (0:ℝ)) (𝓝 (0:ℝ)) := tendsto_id.mono_left nhdsWithin_le_nhds
  have d : ∀ᶠ t in 𝓝[>] (0:ℝ), 0 < t := self_mem_nhdsWithin
  have v0 : ∀ᶠ t in 𝓝[>] (0:ℝ), ∀ i, t*(R i).1 < min z ρ := by
    refine eventually_all.mpr fun i => ?_
    exact (u0.mul_const (R i).1).eventually_lt_const (by rw [zero_mul]; exact lt_min w b)
  obtain ⟨t,pt,x,y⟩ := (d.and (v0.and (patch_limit hu hv lo hi b n _ m))).exists
  let s i := t*(R i).1
  have a0 : ∀ᶠ a in 𝓝[>] (0:ℝ), ∀ i, a < s i :=
    eventually_all.mpr fun i => u0.eventually_lt_const (mul_pos pt (p i))
  obtain ⟨a,p0,h0,r0⟩ := (d.and ((u0.eventually_lt_const w).and a0)).exists
  have pos i : s i ∈ Set.Ioo a z := ⟨r0 i,lt_of_lt_of_le (x i) (min_le_left _ _)⟩
  have inj : Function.Injective s := fun _ _ e => n (mul_left_cancel₀ pt.ne' e)
  obtain ⟨g,c,q,e⟩ := interpolate inj pos (fun i => t^3 * (R i).2)
  refine ⟨a,p0,h0,g,c,q,?_⟩
  filter_upwards [y] with r m
  obtain ⟨f,E,matchE⟩ := m
  intro F eq
  refine ⟨data u v t r ∘ R,E,f,?_,matchE⟩
  intro i
  refine ⟨s i,p0.trans (r0 i),lt_of_lt_of_le (x i) (min_le_right _ _),?_⟩
  rw [eq (pos i),Pi.smul_apply,smul_eq_mul,e i,← mul_assoc]
  rfl

end
end EpsNets3D.TwoB.Patch
