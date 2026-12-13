module

public import EpsNetsAnalysis.TwoB.ChartLayer

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} {E : Ell} {q : X → Pt}

open Filter Topology

def hit (closed : Bool) (E : Ell) (p : Pt) :=
  if closed then radialSq E p ≤ 1 else radialSq E p < 1

def strictMatch (b : Prop) (E : Ell) (p : Pt) :=
  (b → radialSq E p < 1) ∧ (¬b → 1 < radialSq E p)

def dilate (E : Ell) (u : ℝ) (h : 0 < u) : Ell :=
  ⟨E.cx,E.cy,u*E.a,u*E.b,mul_pos h E.a_pos,mul_pos h E.b_pos⟩

theorem dilate_normal (a : Normal E) (u : ℝ) (h : 0 < u) :
    Normal (dilate E u h) := by
  exact ⟨mul_le_mul_of_nonneg_left a.1 h.le,
    (mul_le_mul_of_nonneg_left a.2 h.le).trans_eq (by simp only [dilate]; ring)⟩

theorem radial_dilate (u : ℝ) (h : 0 < u) (E : Ell) (p : Pt) :
    radialSq (dilate E u h) p = radialSq E p / u^2 := by
  have i := E.a_pos
  have j := E.b_pos
  simp only [radialSq,dilate]
  field_simp

/-- 有限迹严格化只改变共同缩放因子，无须对轴比作预设。 -/
theorem strict_dilation [Fintype X] (q : X → Pt) (E : Ell) (c : Bool) :
    ∃ (u : ℝ) (h : 0 < u), ∀ x, strictMatch (hit c E (q x)) (dilate E u h) (q x) := by
  let r x := radialSq E (q x)
  let B x := hit c E (q x)
  let L := insert 0 ((univ.filter B).image r)
  let R := insert 2 ((univ.filter fun x => ¬ B x).image r)
  have h (l) (a : l ∈ L) (z) (b : z ∈ R) : l < z := by
    rcases mem_insert.mp a with e|e
    · subst l
      rcases mem_insert.mp b with rfl|f
      · norm_num
      · obtain ⟨x,hx,rfl⟩ := mem_image.mp f
        have v := (mem_filter.mp hx).2
        unfold B hit at v
        unfold r
        split at v <;> linarith
    obtain ⟨x,hx,rfl⟩ := mem_image.mp e
    have u := (mem_filter.mp hx).2
    unfold B hit at u
    rcases mem_insert.mp b with rfl|f
    · unfold r; split at u <;> linarith
    obtain ⟨y,hy,rfl⟩ := mem_image.mp f
    have v := (mem_filter.mp hy).2
    unfold B hit at v
    unfold r
    cases c <;> simp only [Bool.false_eq_true,ite_true,ite_false] at u v <;> linarith
  have le : L.Nonempty := ⟨0,mem_insert_self _ _⟩
  have re : R.Nonempty := ⟨2,mem_insert_self _ _⟩
  obtain ⟨d,a,b⟩ := exists_between (h _ (max'_mem L le) _ (min'_mem R re))
  have dp : 0 < d := lt_of_le_of_lt (le_max' L _ (mem_insert_self _ _)) a
  have sp := Real.sqrt_pos.mpr dp
  refine ⟨_,sp,?_⟩
  intro x
  unfold strictMatch
  rw [radial_dilate,Real.sq_sqrt dp.le,div_lt_one dp,one_lt_div dp]
  exact ⟨fun u => lt_of_le_of_lt (le_max' L _ (mem_insert_of_mem
    (mem_image_of_mem r (mem_filter.mpr ⟨mem_univ x,u⟩)))) a,
    fun u => lt_of_lt_of_le b (min'_le R _ (mem_insert_of_mem
      (mem_image_of_mem r (mem_filter.mpr ⟨mem_univ x,u⟩))))⟩

theorem strict_ratio [Fintype X] (q : X → Pt) (n : Normal E) (c : Bool) :
    ∃ F, Normal F ∧ F.a*E.b = F.b*E.a ∧ ∀ x, strictMatch (hit c E (q x)) F (q x) := by
  obtain ⟨u,h,m⟩ := strict_dilation q E c
  exact ⟨dilate E u h,dilate_normal n u h,by simp only [dilate]; ring,m⟩

theorem strict_ellipse [Fintype X] (q : X → Pt) (n : Normal E) (c : Bool) :
    ∃ F, Normal F ∧ ∀ x, strictMatch (hit c E (q x)) F (q x) := by
  obtain ⟨F,h,_,a⟩ := strict_ratio q n c
  exact ⟨F,h,a⟩

def perturb (d : X → ℝ) (q : X → Pt) (r : ℝ) (x : X) : Pt :=
  ((q x).1 + d x*r,(q x).2 + d x*r)

theorem shift_limit (a b : ℝ) :
    Tendsto (fun r => a+b*r) (𝓝[>] (0:ℝ)) (𝓝 a) := by
  have e : Tendsto (fun r : ℝ => r) (𝓝[>] (0:ℝ)) (𝓝 0) :=
    tendsto_id.mono_left nhdsWithin_le_nhds
  simpa only [mul_zero,add_zero] using
    (tendsto_const_nhds (x := a)).add ((tendsto_const_nhds (x := b)).mul e)

theorem shift_injective [Fintype X] {d : X → ℝ} (a : X → ℝ) (inj : Function.Injective d) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), Function.Injective (fun x => a x+d x*r) := by
  suffices ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ x y : X, a x+d x*r = a y+d y*r → x = y from
    this.mono (fun _ h _ _ => h _ _)
  refine eventually_all.mpr fun x => eventually_all.mpr fun y => ?_
  rcases lt_trichotomy (a x) (a y) with l|e|l
  · exact ((shift_limit _ (d x)).eventually_lt (shift_limit _ (d y)) l).mono
      fun _ u h => False.elim (u.ne h)
  · have z : ∀ᶠ r in 𝓝[>] (0:ℝ), 0 < r := self_mem_nhdsWithin
    exact z.mono (fun _ h u => inj (mul_right_cancel₀ h.ne' (add_left_cancel (e ▸ u))))
  · exact ((shift_limit _ (d y)).eventually_lt (shift_limit _ (d x)) l).mono
      fun _ u h => False.elim (u.ne h.symm)

theorem perturb_ok (x : X) (d : X → ℝ) {b : Prop} (m : strictMatch b E (q x)) :
    ∀ᶠ r in 𝓝[>] (0:ℝ), strictMatch b E (perturb d q r x) := by
  have h : Tendsto (fun r => radialSq E (perturb d q r x))
      (𝓝[>] (0:ℝ)) (𝓝 (radialSq E (q x))) := by
    exact ((((shift_limit (q x).1 (d x)).sub_const E.cx).div_const E.a).pow 2).add
      ((((shift_limit (q x).2 (d x)).sub_const E.cy).div_const E.b).pow 2)
  by_cases u : b
  · exact (h.eventually_lt_const (m.1 u)).mono fun _ v =>
      ⟨fun _ => v,fun n => (n u).elim⟩
  · exact (h.eventually_const_lt (m.2 u)).mono fun _ v =>
      ⟨fun p => (u p).elim,fun _ => v⟩

/-- 所有副本沿同一对角方向微移，速率取互异的行号。 -/
theorem strict_model_ratio [Fintype X] [Fintype V]
    (q : X → Pt) (E : V → Ell) (c : V → Bool) (n : ∀ i, Normal (E i))
    (I : Finset V) :
    ∃ F p, Model (fun i x => hit (c i) (E i) (q x)) I F p ∧
      ∀ i, (F i).a*(E i).b = (F i).b*(E i).a := by
  choose F h r0 m using fun i => strict_ratio q (n i) (c i)
  let d (x : X) : ℝ := ((Fintype.equivFin X x).val:ℝ)
  have inj : Function.Injective d := by
    intro x y e
    exact (Fintype.equivFin X).injective (Fin.ext (Nat.cast_injective (R := ℝ) e))
  have all : ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ i x, strictMatch (hit (c i) (E i) (q x)) (F i)
      (perturb d q r x) :=
    eventually_all.mpr fun i => eventually_all.mpr fun x => perturb_ok x d (m i x)
  obtain ⟨r,ok,u,v⟩ := (all.and ((shift_injective (fun x => (q x).1) inj).and
    (shift_injective (fun x => (q x).2) inj))).exists
  exact ⟨F,perturb d q r,⟨u,v,fun i _ => h i,fun i _ x => (ok i x).1,
    fun i _ x => (ok i x).2⟩,r0⟩

theorem strict_model [Fintype X] [Fintype V]
    (q : X → Pt) (E : V → Ell) (c : V → Bool) (n : ∀ i, Normal (E i))
    (I : Finset V) :
    ∃ F p, Model (fun i x => hit (c i) (E i) (q x)) I F p := by
  obtain ⟨F,p,m,_⟩ := strict_model_ratio q E c n I
  exact ⟨F,p,m⟩

end
end EpsNets3D.TwoB.Upper
