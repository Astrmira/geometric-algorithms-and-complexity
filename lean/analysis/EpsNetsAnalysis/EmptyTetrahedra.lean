/-
  The two-point support test of notes 87/88 implies strict empty
  tetrahedra in ordinary Euclidean space, on a common finite set.
-/
module
public import EpsNetsAnalysis.NetDefinitions
public import Mathlib.Topology.Instances.Matrix
public import Mathlib.LinearAlgebra.Matrix.NonsingularInverse

@[expose] public section
namespace EpsNets3D.EmptyTetrahedra
noncomputable section
open Filter Topology Matrix
open scoped Classical

structure Site where
  t : ℝ
  x : ℝ
  l : ℝ
  a : ℝ

def height (p : Site) (other : ℝ) : ℝ :=
  p.x^2 * (other - p.t)^2 + p.l * (other - p.t) + p.a

abbrev Quad := Fin 4 → Site
abbrev Pt := ℝ × ℝ × ℝ
private abbrev Vec := Fin 4 → ℝ
private abbrev Mat := Matrix (Fin 4) (Fin 4) ℝ

/-- The two specified points have a lower supporting line in their
own cluster at the parameter of the opposite cluster. -/
def Edge (P : Finset Site) (a b : Site) (other : ℝ) : Prop :=
  a ∈ P ∧ b ∈ P ∧ a.t = b.t ∧ a.x ≠ b.x ∧
  ∃ r s : ℝ, height a other = r + a.x*s ∧ height b other = r + b.x*s ∧
    ∀ p ∈ P, p.t = a.t → p ≠ a → p ≠ b → r + p.x*s < height p other

def Supports (P : Finset Site) (q : Quad) : Prop :=
  (q 0).t ≠ (q 2).t ∧ Edge P (q 0) (q 1) (q 2).t ∧ Edge P (q 2) (q 3) (q 0).t

def power (B : ContinuousBall3 ℝ) (p : Pt) : ℝ :=
  (p.1-B.cx)^2 + (p.2.1-B.cy)^2 + (p.2.2-B.cz)^2 - B.rSq

/-- Affine independence, formulated as absence of a nonzero affine
functional that vanishes at all four sites. -/
def Independent (p : Fin 4 → Pt) : Prop :=
  ∀ a b c d : ℝ, (∀ j, a + b*(p j).1 + c*(p j).2.1 + d*(p j).2.2 = 0) →
    a = 0 ∧ b = 0 ∧ c = 0 ∧ d = 0

def Empty (P : Finset Site) (f : Site → Pt) (q : Quad) : Prop :=
  Independent (f ∘ q) ∧ ∃ B : ContinuousBall3 ℝ, (∀ j, power B (f (q j)) = 0) ∧
    ∀ p ∈ P, p ∉ Set.range q → 0 < power B (f p)

private def I (q : Quad) := (q 0).t
private def J (q : Quad) := (q 2).t
private def S (q : Quad) := I q + J q
private def T (q : Quad) := I q * J q
private def U (h : ℝ) (p : Site) := p.t + h*p.x
private def B (p : Site) := -p.l/2
private def C (p : Site) := p.a - 2*p.t*p.l
private def Z (h : ℝ) (p : Site) := U h p ^ 3 + h^2*B p

private def point (h : ℝ) (p : Site) : Pt :=
  (h^2 * U h p, h^4 * (U h p ^ 2 - h^6*C p), h^6 * Z h p)

/- Rescale the two contact clusters by h⁻² before taking limits. -/
private def onPair (q : Quad) (p : Site) : Prop := p.t = I q ∨ p.t = J q
private def weight (h : ℝ) (q : Quad) (p : Site) : ℝ :=
  if onPair q p then 1 else h
private def root (h : ℝ) (q : Quad) (p : Site) : ℝ :=
  if onPair q p then p.x*(2*p.t-S q+h*p.x) else (U h p-I q)*(U h p-J q)

private def row (h : ℝ) (q : Quad) (p : Site) : Vec :=
  let w := weight h q p
  let r := root h q p
  ![w^2, w^2 * U h p, w*r-w^2*h^5*C p,
    U h p*w*r + w^2*(h*B p + S q*h^5*C p)]

private def rhs (h : ℝ) (q : Quad) (p : Site) : ℝ :=
  root h q p ^ 2 + weight h q p ^ 2 *
    (C p - 2*S q*B p + h^2*(Z h p)^2 -
    (2*(U h p)^2+(S q)^2+2*T q)*h^4*C p + h^10*(C p)^2)

private def M (h : ℝ) (q : Quad) : Mat := Matrix.of fun j => row h q (q j)
private def V (h : ℝ) (q : Quad) : Vec := fun j => rhs h q (q j)
private def coeff (h : ℝ) (q : Quad) : Vec := (M h q)⁻¹ *ᵥ V h q

private def value (h : ℝ) (q : Quad) (p : Site) (v : Vec) : ℝ :=
  row h q p ⬝ᵥ v

private lemma root_eq (h : ℝ) (q : Quad) (p : Site) :
    h * root h q p = weight h q p * (U h p - I q) * (U h p - J q) := by
  by_cases he : onPair q p
  · simp only [root,weight,ite_eq_left he,U,S]
    rcases he with hi | hj
    · rw [hi]; ring
    · rw [hj]; ring
  · simp only [root,weight,ite_eq_right he]; ring

private lemma on_pair {q : Quad} {p : Site} (hp : onPair q p) (v : Vec) :
    value 0 q p v =
      (v 0+p.t*v 1) + p.x*((2*p.t-S q)*(v 2+p.t*v 3)) := by
  simp [value,row,weight,root,hp,U,dotProduct,Fin.sum_univ_four]
  ring

private lemma rhs_left {q : Quad} {p : Site} (hp : p.t = I q) :
    rhs 0 q p = height p (J q) := by
  have hi : onPair q p := .inl hp
  simp [rhs,weight,root,hi,height,B,C,S,hp]
  ring

private lemma rhs_right {q : Quad} {p : Site} (hp : p.t = J q) :
    rhs 0 q p = height p (I q) := by
  have hi : onPair q p := .inr hp
  simp [rhs,weight,root,hi,height,B,C,S,hp]
  ring

private lemma line_unique {x y a b c d : ℝ} (h : x ≠ y)
    (hx : a + x*b = c + x*d) (hy : a + y*b = c + y*d) : a = c ∧ b = d := by
  have hz : (x-y)*(b-d) = 0 := by nlinarith
  have hd := sub_eq_zero.mp ((mul_eq_zero.mp hz).resolve_left (sub_ne_zero.mpr h))
  exact ⟨by rw [hd] at hx; linarith, hd⟩

private lemma match_pair {q : Quad} {a b : Site} {v w : Vec}
    (hij : I q ≠ J q) (ha : onPair q a) (ht : a.t = b.t) (hn : a.x ≠ b.x)
    (hx : value 0 q a v = value 0 q a w) (hy : value 0 q b v = value 0 q b w) :
    v 0 + a.t*v 1 = w 0 + a.t*w 1 ∧ v 2 + a.t*v 3 = w 2 + a.t*w 3 := by
  have hb : onPair q b := by unfold onPair; rw [← ht]; exact ha
  rw [on_pair ha, on_pair ha] at hx
  rw [on_pair hb, on_pair hb, ← ht] at hy
  obtain ⟨he,hf⟩ := line_unique hn hx hy
  have hs : 2*a.t-S q ≠ 0 := by
    unfold S
    rcases ha with h | h
    · rw [h]; intro hc; apply hij; linarith
    · rw [h]; intro hc; apply hij; linarith
  exact ⟨he, mul_left_cancel₀ hs hf⟩

private lemma regular {P : Finset Site} {q : Quad} (hq : Supports P q) :
    (M 0 q).det ≠ 0 := by
  rw [← isUnit_iff_ne_zero, ← Matrix.isUnit_iff_isUnit_det,
    ← Matrix.mulVec_injective_iff_isUnit]
  intro v w he
  have h (i : Fin 4) : value 0 q (q i) v = value 0 q (q i) w := congrFun he i
  have hij : I q ≠ J q := hq.1
  have l := match_pair hij (.inl rfl) hq.2.1.2.2.1 hq.2.1.2.2.2.1 (h 0) (h 1)
  have r := match_pair hij (.inr rfl) hq.2.2.2.2.1 hq.2.2.2.2.2.1 (h 2) (h 3)
  have a := line_unique hij l.1 r.1
  have b := line_unique hij l.2 r.2
  funext i
  fin_cases i
  · exact a.1
  · exact a.2
  · exact b.1
  · exact b.2

private lemma equations {h : ℝ} {q : Quad} (hd : (M h q).det ≠ 0) (i : Fin 4) :
    value h q (q i) (coeff h q) = rhs h q (q i) := by
  have he : M h q *ᵥ coeff h q = V h q := by
    rw [coeff, Matrix.mulVec_mulVec, Matrix.mul_nonsing_inv _ (isUnit_iff_ne_zero.mpr hd),
      Matrix.one_mulVec]
  exact congrFun he i

private lemma edge_sign {P : Finset Site} {a b p : Site} {t : ℝ}
    (he : Edge P a b t) (hp : p ∈ P) (ht : p.t = a.t) (hpa : p ≠ a) (hpb : p ≠ b)
    {r s : ℝ} (ha : r + a.x*s = height a t) (hb : r + b.x*s = height b t) :
    r + p.x*s < height p t := by
  obtain ⟨_,_,_,hne,r',s',h₀,h₁,h₂⟩ := he
  obtain ⟨rfl,rfl⟩ := line_unique hne (ha.trans h₀) (hb.trans h₁)
  exact h₂ p hp ht hpa hpb

private lemma at_zero {P : Finset Site} {q : Quad} {p : Site} (hq : Supports P q)
    (hp : p ∈ P) (hn : p ∉ Set.range q) :
    value 0 q p (coeff 0 q) < rhs 0 q p := by
  have he := equations (regular hq)
  have nd (r : Fin 4) : p ≠ q r := fun h => hn ⟨r,h.symm⟩
  by_cases h : onPair q p
  · rw [on_pair h]
    rcases h with h | h
    · have a : (q 0).t = I q := rfl
      have b : (q 1).t = I q := hq.2.1.2.2.1.symm
      have e₀ := he 0
      have e₁ := he 1
      rw [on_pair (.inl a), rhs_left a, a] at e₀
      rw [on_pair (.inl b), rhs_left b, b] at e₁
      rw [rhs_left h, h]
      exact edge_sign hq.2.1 hp h (nd 0) (nd 1) e₀ e₁
    · have a : (q 2).t = J q := rfl
      have b : (q 3).t = J q := hq.2.2.2.2.1.symm
      have e₂ := he 2
      have e₃ := he 3
      rw [on_pair (.inr a), rhs_right a, a] at e₂
      rw [on_pair (.inr b), rhs_right b, b] at e₃
      rw [rhs_right h, h]
      exact edge_sign hq.2.2 hp h (nd 2) (nd 3) e₂ e₃
  · have hi : p.t - I q ≠ 0 := sub_ne_zero.mpr fun he => h (.inl he)
    have hj : p.t - J q ≠ 0 := sub_ne_zero.mpr fun he => h (.inr he)
    simpa [value,row,rhs,weight,root,h,U,dotProduct,Fin.sum_univ_four] using
      (sq_pos_of_ne_zero (mul_ne_zero hi hj))

private lemma continuous_row (q : Quad) (p : Site) :
    Continuous (fun h => row h q p) := by
  apply continuous_pi
  intro j
  have hw : Continuous (fun h => weight h q p) := by
    by_cases hp : onPair q p <;> simp only [weight,hp,↓reduceIte] <;> fun_prop
  have hr : Continuous (fun h => root h q p) := by
    by_cases hp : onPair q p <;> simp only [root,hp,↓reduceIte,U] <;> fun_prop
  fin_cases j <;> simp [row,U] <;> fun_prop

private lemma continuous_rhs (q : Quad) (p : Site) :
    Continuous (fun h => rhs h q p) := by
  by_cases hp : onPair q p <;> simp only [rhs,root,weight,hp,↓reduceIte,Z,U] <;> fun_prop

private lemma continuous_M (q : Quad) : Continuous (fun h => M h q) :=
  continuous_matrix fun i j => (continuous_apply j).comp (continuous_row q (q i))

private lemma continuous_coeff {q : Quad} (hd : (M 0 q).det ≠ 0) :
    ContinuousAt (fun h => coeff h q) 0 := by
  have inv : ContinuousAt Ring.inverse (M 0 q).det := by
    rw [show (Ring.inverse : ℝ → ℝ) = Inv.inv from funext Ring.inverse_eq_inv]
    exact continuousAt_inv₀ hd
  have hc := (continuousAt_matrix_inv _ inv).comp (continuous_M q).continuousAt (x := 0)
  have hv : Continuous (fun h => V h q) := continuous_pi fun i => continuous_rhs q (q i)
  have hp : Continuous (fun p : Mat × Vec => p.1 *ᵥ p.2) :=
    continuous_fst.matrix_mulVec continuous_snd
  exact hp.continuousAt.comp (hc.prodMk_nhds hv.continuousAt)

private lemma nearby {P : Finset Site} {q : Quad} (hq : Supports P q) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), (M h q).det ≠ 0 ∧
      ∀ p ∈ P, p ∉ Set.range q → value h q p (coeff h q) < rhs h q p := by
  apply Filter.Eventually.filter_mono nhdsWithin_le_nhds
  refine ((continuous_M q).matrix_det.continuousAt.eventually_ne (regular hq)).and ?_
  apply (eventually_all_finset P).mpr
  intro p hp
  by_cases hn : p ∈ Set.range q
  · exact Eventually.of_forall fun _ he => False.elim (he hn)
  have hdot : Continuous (fun z : Vec × Vec => z.1 ⬝ᵥ z.2) := by
    simp only [dotProduct,Fin.sum_univ_four]
    fun_prop
  have ht : ContinuousAt (fun h => value h q p (coeff h q)) 0 :=
    hdot.continuousAt.comp
      ((continuous_row q p).continuousAt.prodMk_nhds (continuous_coeff (regular hq)))
  exact (ht.eventually_lt (continuous_rhs q p).continuousAt (at_zero hq hp hn)).mono
    fun _ hh _ => hh

private def changeBasis (h : ℝ) (q : Quad) (a b c d : ℝ) : Vec :=
  ![a-h^4*T q*c-h^6*S q*T q*d, h^2*b+h^4*S q*c+h^6*((S q)^2-T q)*d,
    h^5*c+h^7*S q*d, h^7*d]

private lemma change_eq (h : ℝ) (q : Quad) (p : Site) (a b c d : ℝ) :
    value h q p (changeBasis h q a b c d) = (weight h q p)^2 *
      (a+b*(point h p).1+c*(point h p).2.1+d*(point h p).2.2) := by
  simp [value,row,changeBasis,point,dotProduct,Fin.sum_univ_four,Z,S,T]
  linear_combination
    ((h^4*c+h^6*(I q + J q + U h p)*d)*weight h q p) * root_eq h q p

private lemma independent {h : ℝ} (hh : 0 < h) {q : Quad} (hd : (M h q).det ≠ 0) :
    Independent (point h ∘ q) := by
  intro a b c d hzero
  have hmap : M h q *ᵥ changeBasis h q a b c d = M h q *ᵥ (0 : Vec) := by
    rw [Matrix.mulVec_zero]
    funext i
    change value h q (q i) (changeBasis h q a b c d) = 0
    rw [change_eq]
    exact mul_eq_zero.mpr (.inr (hzero i))
  have hunit : IsUnit (M h q) := by
    rw [Matrix.isUnit_iff_isUnit_det, isUnit_iff_ne_zero]
    exact hd
  have he := Matrix.mulVec_injective_of_isUnit hunit hmap
  have ha := congrFun he 0
  have hb := congrFun he 1
  have hc := congrFun he 2
  have hd' := congrFun he 3
  have hz := hh.ne'
  simp [changeBasis,hz] at hd'
  simp [changeBasis,hz,hd'] at hc
  simp [changeBasis,hz,hd',hc] at hb
  simp [changeBasis,hd',hc] at ha
  exact ⟨ha,hb,hc,hd'⟩

private structure SphereForm where
  c : ℝ
  x : ℝ
  y : ℝ
  z : ℝ

private def SphereForm.eval (F : SphereForm) (p : Pt) : ℝ :=
  p.1^2+p.2.1^2+p.2.2^2+F.c+F.x*p.1+F.y*p.2.1+F.z*p.2.2

private def form (h : ℝ) (q : Quad) (v : Vec) : SphereForm where
  c := h^8*(T q)^2 - h^10*v 0 - h^9*T q*v 2
  x := -2*S q*T q*h^6 - h^8*v 1 + S q*h^7*v 2 - T q*h^7*v 3
  y := -1 + ((S q)^2+2*T q)*h^4 - h^5*v 2 + S q*h^5*v 3
  z := -2*S q*h^2 - h^3*v 3

set_option maxHeartbeats 800000 in
private lemma identity (h : ℝ) (q : Quad) (p : Site) (v : Vec) :
    h^10 * (rhs h q p - value h q p v) =
      (weight h q p)^2 * (form h q v).eval (point h p) := by
  simp [rhs,value,row,dotProduct,Fin.sum_univ_four,SphereForm.eval,form,point,Z,S,T]
  linear_combination
    (h^8*(h*root h q p + weight h q p * (U h p-I q) * (U h p-J q)) -
      h^9*weight h q p * (v 2+U h p*v 3)) * root_eq h q p

private lemma as_ball {F : SphereForm} {a b : Pt} (hne : a.1 ≠ b.1)
    (ha : F.eval a = 0) (hb : F.eval b = 0) :
    ∃ A : ContinuousBall3 ℝ, ∀ p, power A p = F.eval p := by
  let r := (F.x/2)^2+(F.y/2)^2+(F.z/2)^2-F.c
  have e (p : Pt) : (p.1+F.x/2)^2+(p.2.1+F.y/2)^2+(p.2.2+F.z/2)^2-r = F.eval p := by
    unfold SphereForm.eval r
    ring
  have hr : 0 < r := by
    by_contra! h
    rw [← e] at ha hb
    have h₁ : (a.1+F.x/2)^2 = 0 := by
      nlinarith [sq_nonneg (a.2.1+F.y/2),sq_nonneg (a.2.2+F.z/2)]
    have h₂ : (b.1+F.x/2)^2 = 0 := by
      nlinarith [sq_nonneg (b.2.1+F.y/2),sq_nonneg (b.2.2+F.z/2)]
    apply hne
    linarith [sq_eq_zero_iff.mp h₁,sq_eq_zero_iff.mp h₂]
  refine ⟨⟨-(F.x/2),-(F.y/2),-(F.z/2),r,hr⟩, fun p => ?_⟩
  simpa [power] using e p

private lemma separate (p r : Site) (hn : p.t = r.t → p.x ≠ r.x) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), (point h p).1 ≠ (point h r).1 := by
  have hpos : ∀ᶠ h in 𝓝[>] (0 : ℝ), 0 < h := self_mem_nhdsWithin
  have hd : ∀ᶠ h in 𝓝[>] (0 : ℝ), U h p ≠ U h r := by
    by_cases ht : p.t = r.t
    · filter_upwards [hpos] with h hh
      simp [U,ht,hh.ne',hn ht]
    have hc : Continuous (fun h => U h p - U h r) := by unfold U; fun_prop
    have hz : U 0 p - U 0 r ≠ 0 := by simpa [U] using sub_ne_zero.mpr ht
    filter_upwards [(hc.continuousAt.eventually_ne hz).filter_mono nhdsWithin_le_nhds]
      with h he
    exact sub_ne_zero.mp he
  filter_upwards [hpos,hd] with h hh he
  simpa [point,hh.ne'] using he

private lemma realize {P : Finset Site} {q : Quad} (hq : Supports P q) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), Empty P (point h) q := by
  have hpos : ∀ᶠ h in 𝓝[>] (0 : ℝ), 0 < h := self_mem_nhdsWithin
  have hsep := separate (q 0) (q 1) fun _ => hq.2.1.2.2.2.1
  filter_upwards [nearby hq,hpos,hsep] with h hgood hh hne
  have hw (p : Site) : 0 < (weight h q p)^2 := by
    unfold weight
    split <;> positivity
  have hqz (j : Fin 4) : (form h q (coeff h q)).eval (point h (q j)) = 0 := by
    have he := identity h q (q j) (coeff h q)
    rw [equations hgood.1, sub_self, mul_zero] at he
    exact (mul_eq_zero.mp he.symm).resolve_left (hw _).ne'
  obtain ⟨A,hA⟩ := as_ball hne (hqz 0) (hqz 1)
  refine ⟨independent hh hgood.1,A,fun j => (hA _).trans (hqz j),?_⟩
  intro p hp hex
  rw [hA]
  have ht := mul_pos (pow_pos hh 10) (sub_pos.mpr (hgood.2 p hp hex))
  rw [identity] at ht
  exact pos_of_mul_pos_right ht (hw p).le

/-- All specified tetrahedra in one three-dimensional sample, with
strict inequalities off the facets and exact equalities on them. -/
theorem empty_tetrahedra (P : Finset Site) (Q : Finset Quad)
    (hx : ∀ p ∈ P, ∀ r ∈ P, p.t = r.t → p.x = r.x → p = r)
    (hs : ∀ q ∈ Q, Supports P q) :
    ∃ f : Site → Pt, Set.InjOn f (P : Set Site) ∧ ∀ q ∈ Q, Empty P f q := by
  have hem : ∀ᶠ h in 𝓝[>] (0 : ℝ), ∀ q ∈ Q, Empty P (point h) q :=
    (eventually_all_finset Q).mpr fun q hq => realize (hs q hq)
  have hi : ∀ᶠ h in 𝓝[>] (0 : ℝ), ∀ p ∈ P, ∀ r ∈ P, point h p = point h r → p = r := by
    refine (eventually_all_finset P).mpr fun p hp =>
      (eventually_all_finset P).mpr fun r hr => ?_
    by_cases he : p = r
    · exact Eventually.of_forall fun _ _ => he
    have hn := separate p r fun ht ht' => he (hx p hp r hr ht ht')
    exact hn.mono fun _ heq hu => False.elim (heq (congrArg Prod.fst hu))
  obtain ⟨h,h₁,h₂⟩ := (hi.and hem).exists
  exact ⟨point h, fun p hp r hr => h₁ p hp r hr, h₂⟩

end
end EpsNets3D.EmptyTetrahedra
