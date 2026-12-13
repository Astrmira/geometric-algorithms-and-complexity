module

public import EpsNetsAnalysis.TwoB.GridRound
public import EpsNetsAnalysis.TwoB.Maximum

@[expose] public section

namespace EpsNets3D.TwoB.Integral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Upper

variable {l h : ℝ} {P : Finset Pt} {E : Ell} {p : Pt} {b : Prop}

/-- 将任意给定的半轴比向开区间的中点平移。 -/
def nextA (E : Ell) (l h : ℝ) (t : ℝ) :=
  E.a+((l+h)/2*E.b-E.a)*t

def changeA (E : Ell) (a : ℝ) (u : 0 < a) : Ell := ⟨E.cx,E.cy,a,E.b,u,E.b_pos⟩

theorem next_inside (hh : l < h) (u : l*E.b ≤ E.a) (v : E.a ≤ h*E.b) {t : ℝ}
    (a : 0 < t) (d : t < 1) :
    l*E.b < nextA E l h t ∧ nextA E l h t < h*E.b := by
  have y := mul_lt_mul_of_pos_right hh E.b_pos
  have z := mul_lt_mul_of_pos_right y a
  have uc := mul_le_mul_of_nonneg_right u (sub_pos.mpr d).le
  have vc := mul_le_mul_of_nonneg_right v (sub_pos.mpr d).le
  unfold nextA
  constructor <;> linarith only [z,uc,vc]

theorem next_match (l h : ℝ) (m : strictMatch b E p) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), ∀ v : 0 < nextA E l h t,
      strictMatch b (changeA E _ v) p := by
  have z : Tendsto (nextA E l h) (𝓝[>] (0:ℝ)) (𝓝 E.a) := shift_limit _ _
  have u := ((tendsto_const_nhds (x := p.1-E.cx)).div z E.a_pos.ne').pow 2
  have w := u.add_const (((p.2-E.cy)/E.b)^2)
  by_cases q : b
  · exact (w.eventually_lt_const (m.1 q)).mono fun _ a _ =>
      ⟨fun _ => a,fun n => (n q).elim⟩
  exact (w.eventually_const_lt (m.2 q)).mono fun _ a _ =>
    ⟨fun n => (q n).elim,fun _ => a⟩

theorem strict_interior (hh : l < h) (P : Finset Pt) (E : Window l h) (c : Bool) :
    ∃ F : Ell, l*F.b < F.a ∧ F.a < h*F.b ∧
      ∀ p ∈ P, strictMatch (hit c E.val p) F p := by
  obtain ⟨u,v,m⟩ := strict_dilation (Subtype.val : ↥P → Pt) E.val c
  let F := dilate E.val u v
  have g : l*F.b ≤ F.a := by
    simp only [F,dilate]
    linarith only [mul_le_mul_of_nonneg_left E.property.1 v.le]
  have k : F.a ≤ h*F.b := by
    simp only [F,dilate]
    linarith only [mul_le_mul_of_nonneg_left E.property.2 v.le]
  have pos : ∀ᶠ t in 𝓝[>] (0:ℝ), 0 < t := self_mem_nhdsWithin
  have small : ∀ᶠ t in 𝓝[>] (0:ℝ), t < 1 :=
    (tendsto_id.mono_left nhdsWithin_le_nhds).eventually_lt_const zero_lt_one
  have good : Tendsto (nextA F l h) (𝓝[>] (0:ℝ)) (𝓝 F.a) := shift_limit _ _
  obtain ⟨t,pt,lt,va,all⟩ :=
    (pos.and (small.and ((good.eventually_const_lt F.a_pos).and
      (eventually_all.mpr fun x : ↥P => next_match l h (m x))))).exists
  have s := next_inside hh g k pt lt
  exact ⟨changeA F _ va,s.1,s.2,fun p hp => all ⟨p,hp⟩ va⟩

/-- 以开闭混合标签为输入。最终得到的每个整数比较都严格。 -/
theorem finite_table {V : Type} [Fintype V] (hh : l < h) (P : Finset Pt)
    (A : V → Window l h × Bool) :
    ∃ (f : Pt → Vertex) (D : V → Frame), Set.InjOn f ↑P ∧ f (0,0) = (0,0) ∧
      (∀ i, Valid l h (D i)) ∧ ∀ i p, p ∈ P →
        Matches (windowHit (A i) p) (D i) (f p) := by
  choose F g k m using fun i => strict_interior hh P (A i).1 (A i).2
  have good := eventually_all.mpr fun i => good_lim (F i) (g i) (k i)
  have ok := eventually_all.mpr fun i => eventually_all.mpr fun x : ↥P =>
    signs (m i x.val x.property)
  obtain ⟨r,w,a,v⟩ := ((point_inj P).and (good.and ok)).exists
  exact ⟨point r,fun i => frame r (F i),w,by simp [point,ix],a,fun i p hp => v i ⟨p,hp⟩⟩

def Represents {V : Type} (l h : ℝ) (q : V → Pt → Prop) :=
  ∀ i, ∃ A : Window l h × Bool, ∀ p, windowHit A p ↔ q i p

structure Copy {V : Type} (l h : ℝ) (q : V → Pt → Prop) (P : Finset Pt)
    (f : Pt → Vertex) (D : Finset Frame) : Prop where
  inj : Set.InjOn f ↑P
  zero : f (0,0) = (0,0)
  good : ∀ E ∈ D, Valid l h E
  forward : ∀ i, ∃ E ∈ D, ∀ p ∈ P, Matches (q i p) E (f p)
  back : ∀ E ∈ D, ∃ i, ∀ p ∈ P, Matches (q i p) E (f p)

/-- 同时保持整个无限查询族在有限点集上诱导的迹，绝不增加新列。 -/
theorem all_traces {V : Type} {q : V → Pt → Prop}
    (hh : l < h) (s : Represents l h q) (P : Finset Pt) :
    ∃ (f : Pt → Vertex) (D : Finset Frame), Copy l h q P f D := by
  let T := P.powerset.filter fun R => ∃ i, P.filter (q i) = R
  choose i hi using fun x : ↥T => (mem_filter.mp x.property).2
  choose A ha using fun x : ↥T => s (i x)
  obtain ⟨f,D,inj,z,g,u⟩ := finite_table hh P A
  have m (x : ↥T) (p : Pt) (hp : p ∈ P) : Matches (q (i x) p) (D x) (f p) := by
    rw [← ha]
    exact u x p hp
  refine ⟨f,univ.image D,inj,z,?_,?_,?_⟩
  · intro E hE
    obtain ⟨x,_,rfl⟩ := mem_image.mp hE
    exact g x
  · intro j
    let x : ↥T := ⟨P.filter (q j),mem_filter.mpr
      ⟨mem_powerset.mpr (filter_subset _ _),j,rfl⟩⟩
    refine ⟨D x,mem_image_of_mem _ (mem_univ _),fun p hp => ?_⟩
    have e : q (i x) p ↔ q j p := by
      have u : P.filter (q (i x)) = P.filter (q j) := hi x
      simpa only [mem_filter,hp,true_and] using (show p ∈ P.filter (q (i x)) ↔
        p ∈ P.filter (q j) from u ▸ Iff.rfl)
    rw [← e]
    exact m x p hp
  · intro E hE
    obtain ⟨x,_,rfl⟩ := mem_image.mp hE
    exact ⟨i x,m x⟩

end
end EpsNets3D.TwoB.Integral
