module

public import EpsNetsAnalysis.FatEllipsesUnconditional
public import Mathlib.Topology.Order.LeftRightNhds

@[expose] public section

namespace EpsNets3D.NearCircle
noncomputable section
open scoped Classical
open Finset

open Filter Topology

/-- 两个锚点的割线。 -/
def slope (i j a b : ℝ) := (a-b)/(i-j)
def line (i j a b x : ℝ) := a + slope i j a b * (x-i)

theorem line_left (i j a b : ℝ) : line i j a b i = a := by simp [line]
theorem line_right {i j : ℝ} (e : i ≠ j) (a b : ℝ) : line i j a b j = b := by
  unfold line slope
  have h := sub_ne_zero.mpr e
  field_simp
  ring

/-- 抵消四次项后，两个一次多项式分别调整一阶和零阶项。 -/
def coeff (i j δ m n u v : ℝ) : CubicPoly :=
  ⟨-(i*j)^2 + δ*i*j*n + δ^2*v,
    2*i*j*(i+j) + δ*(i*j*m-(i+j)*n) + δ^2*u,
    -(i^2+4*i*j+j^2) + δ*(n-(i+j)*m),
    2*(i+j) + δ*m⟩

theorem coeff_eval (i j δ m n u v x : ℝ) :
    (coeff i j δ m n u v).eval x =
    x^4 - (x-i)^2*(x-j)^2 + δ*(x-i)*(x-j)*(m*x+n) + δ^2*(u*x+v) := by
  unfold CubicPoly.eval coeff
  dsimp only
  ring

def fit (i j δ a b c d : ℝ) :=
  coeff i j δ (slope i j a b) (a-slope i j a b*i)
    (slope i j c d) (c-slope i j c d*i)

theorem fit_eval (i j δ a b c d x : ℝ) :
    (fit i j δ a b c d).eval x =
    x^4 - (x-i)^2*(x-j)^2 + δ*(x-i)*(x-j)*line i j a b x + δ^2*line i j c d x := by
  rw [fit,coeff_eval]
  unfold line
  ring

def datum (V k s δ : ℝ) : ℝ × ℝ :=
  (k+δ*s, (k+δ*s)^4 - δ^2*V*s^2)

def D (V i j : ℝ) := V-(i-j)^2
def rate (V i j p : ℝ) := -2*D V i j*p/(i-j)
def bias (V i j p : ℝ) := D V i j*(p^2-1/2)

def curve (V i j p r δ : ℝ) : CubicPoly :=
  fit i j δ (rate V i j p) (rate V j i r) (bias V i j p) (bias V j i r)

def gap (V i j p r k s δ : ℝ) :=
  (curve V i j p r δ).eval (datum V k s δ).1 - (datum V k s δ).2

def localGap (V i j p r k o s δ : ℝ) :=
  let x := k + δ*s
  V*s^2 - s^2*(x-o)^2 + s*(x-o)*line i j (rate V i j p) (rate V j i r) x +
    line i j (bias V i j p) (bias V j i r) x

theorem local_left (V i j p r s δ : ℝ) :
    gap V i j p r i s δ = δ^2 * localGap V i j p r i j s δ := by
  simp only [gap,curve,datum,fit_eval,localGap]
  ring

theorem local_right (V i j p r s δ : ℝ) :
    gap V i j p r j s δ = δ^2 * localGap V i j p r j i s δ := by
  simp only [gap,curve,datum,fit_eval,localGap]
  ring

theorem local_zero {i j : ℝ} (e : i ≠ j) (V p s : ℝ) :
    V*s^2 - s^2*(i-j)^2 + s*(i-j)*rate V i j p + bias V i j p =
    D V i j*((s-p)^2-1/2) := by
  unfold rate bias D
  have h := sub_ne_zero.mpr e
  field_simp
  ring

theorem eventually_sign {f : ℝ → ℝ} (h : Continuous f) (P : Prop)
    (hp : P → 0 < f 0) (hn : ¬P → f 0 < 0) :
    ∀ᶠ δ in 𝓝[>] (0:ℝ), 0 < f δ ↔ P := by
  have ht : Tendsto f (𝓝[>] (0:ℝ)) (𝓝 (f 0)) := h.continuousWithinAt
  by_cases e : P
  · exact (ht.eventually_const_lt (hp e)).mono (fun _ h' => iff_of_true h' e)
  · exact (ht.eventually_lt_const (hn e)).mono (fun _ h' => iff_of_false h'.not_gt e)

theorem local_cont (V i j p r k o s : ℝ) : Continuous (localGap V i j p r k o s) := by
  unfold localGap line
  dsimp only
  fun_prop

abbrev Idx (K q : ℕ) := Fin K × Fin q

def edge {K q : ℕ} (a b x : Idx K q) : Prop :=
  (x.1 = a.1 ∧ x.2 ≠ a.2) ∨ (x.1 = b.1 ∧ x.2 ≠ b.2)

def strength (K : ℕ) : ℝ := (K:ℝ)^2+1

theorem D_pos {K : ℕ} (i j : Fin K) : 0 < D (strength K) i.val j.val := by
  have hi : (i.val:ℝ) < K := by exact_mod_cast i.isLt
  have hj : (j.val:ℝ) < K := by exact_mod_cast j.isLt
  unfold D strength
  nlinarith [Nat.cast_nonneg (α := ℝ) i.val, Nat.cast_nonneg (α := ℝ) j.val,
    mul_nonneg (show 0 ≤ (K:ℝ)+j.val-i.val by linarith)
      (show 0 ≤ (K:ℝ)+i.val-j.val by linarith)]

theorem label_dist {q : ℕ} {s p : Fin q} (h : s ≠ p) : 1 ≤ ((s.val:ℝ)-p.val)^2 := by
  rcases lt_or_gt_of_ne h with e|e
  · have h : (s.val:ℝ)+1 ≤ p.val := by exact_mod_cast e
    nlinarith
  · have h : (p.val:ℝ)+1 ≤ s.val := by exact_mod_cast e
    nlinarith

theorem local_sign {K q : ℕ} (i j : Fin K) (p s : Fin q) {f : ℝ → ℝ} (hc : Continuous f)
    (e : f 0 = D (strength K) i.val j.val * (((s.val:ℝ)-p.val)^2-1/2)) :
    ∀ᶠ δ in 𝓝[>] (0:ℝ), 0 < δ^2*f δ ↔ s ≠ p := by
  have h : ∀ᶠ δ in 𝓝[>] (0:ℝ), 0 < f δ ↔ s ≠ p := by
    apply eventually_sign hc
    · intro hn
      rw [e]
      exact mul_pos (D_pos i j) (by linarith [label_dist hn])
    · intro hn
      rw [e,not_not.mp hn]
      exact mul_neg_of_pos_of_neg (D_pos i j) (by norm_num)
  filter_upwards [h,self_mem_nhdsWithin] with δ hd hp
  exact (mul_pos_iff_of_pos_left (sq_pos_of_pos (show 0 < δ from hp))).trans hd

theorem eventual_edge {K q : ℕ} (a b x : Idx K q) (h : a.1 ≠ b.1) :
    ∀ᶠ δ in 𝓝[>] (0:ℝ), 0 < gap (strength K) a.1.val b.1.val a.2.val b.2.val x.1.val x.2.val δ
      ↔ edge a b x := by
  obtain ⟨i,p⟩ := a
  obtain ⟨j,r⟩ := b
  obtain ⟨k,s⟩ := x
  change i ≠ j at h
  have hij : (i.val:ℝ) ≠ j.val := by exact_mod_cast (show i.val ≠ j.val from fun e => h (Fin.ext e))
  simp only [edge]
  by_cases hi : k = i
  · subst k
    simp only [local_left,h, true_and, false_and, or_false]
    apply local_sign i j p s (local_cont ..)
    simpa only [localGap,zero_mul,add_zero,line_left] using local_zero hij (strength K) p.val s.val
  by_cases hj : k = j
  · subst k
    simp only [local_right,hi,false_and,true_and,false_or]
    apply local_sign j i r s (local_cont ..)
    simp only [localGap,zero_mul,add_zero,line_right hij]
    exact local_zero hij.symm _ _ _
  have hki : (k.val:ℝ) ≠ i.val := by exact_mod_cast (show k.val ≠ i.val from fun e => hi (Fin.ext e))
  have hkj : (k.val:ℝ) ≠ j.val := by exact_mod_cast (show k.val ≠ j.val from fun e => hj (Fin.ext e))
  have hc : Continuous (gap (strength K) i.val j.val p.val r.val k.val s.val) := by
    unfold gap curve datum
    simp only [fit_eval,line]
    fun_prop
  apply eventually_sign hc
  · simp [hi,hj]
  · intro _
    simp only [gap,curve,datum,fit_eval,zero_mul,add_zero,zero_pow,ne_eq,OfNat.ofNat_ne_zero,not_false_eq_true,sub_zero]
    linarith only [mul_pos (sq_pos_of_ne_zero (sub_ne_zero.mpr hki)) (sq_pos_of_ne_zero (sub_ne_zero.mpr hkj))]

def points (K q : ℕ) (δ : ℝ) (x : Idx K q) := datum (strength K) x.1.val x.2.val δ

theorem points_inj {K q : ℕ} {δ : ℝ} (hp : 0 < δ) (hs : δ * q < 1) :
    Function.Injective (points K q δ) := by
  rintro ⟨i,p⟩ ⟨j,r⟩ h
  have e : (i.val:ℝ)+δ*p.val = j.val+δ*r.val := congrArg Prod.fst h
  have f (u : Fin q) : 0 ≤ δ*u.val ∧ δ*u.val < 1 :=
    ⟨by positivity, (mul_lt_mul_of_pos_left (show (u.val:ℝ) < q by exact_mod_cast u.isLt) hp).trans hs⟩
  have h₁ := f p
  have h₂ := f r
  have he : i = j := by
    rcases lt_trichotomy i j with h'|h'|h'
    · linarith [show (i.val:ℝ)+1 ≤ j.val by exact_mod_cast h']
    · exact h'
    · linarith [show (j.val:ℝ)+1 ≤ i.val by exact_mod_cast h']
  subst j
  have e' := mul_left_cancel₀ hp.ne' (add_left_cancel e)
  exact Prod.ext rfl (Fin.ext (by exact_mod_cast e'))

theorem simultaneous_cubics (K q : ℕ) :
    ∃ (Q : Idx K q → ℝ × ℝ) (C : Idx K q × Idx K q → CubicPoly), Function.Injective Q ∧
      ∀ a b : Idx K q, a.1 ≠ b.1 → ∀ x, (Q x).2 < (C (a,b)).eval (Q x).1 ↔ edge a b x := by
  have h : ∀ᶠ δ in 𝓝[>] (0:ℝ), ∀ a b : Idx K q, ∀ _ : a.1 ≠ b.1, ∀ x : Idx K q,
      0 < gap (strength K) a.1.val b.1.val a.2.val b.2.val x.1.val x.2.val δ ↔ edge a b x := by
    exact eventually_all.mpr fun a => eventually_all.mpr fun b =>
      eventually_all.mpr fun e => eventually_all.mpr fun x => eventual_edge a b x e
  have small : ∀ᶠ δ in 𝓝[>] (0:ℝ), δ*(q:ℝ) < 1 := by
    have hc : Continuous (fun δ : ℝ => δ*(q:ℝ)) := by fun_prop
    exact (hc.continuousWithinAt (s := Set.Ioi 0) (x := 0)).tendsto.eventually_lt_const (by simp)
  obtain ⟨δ,hδ,hs,hp⟩ := (h.and (small.and (show ∀ᶠ δ in 𝓝[>] (0:ℝ), 0 < δ from self_mem_nhdsWithin))).exists
  refine ⟨points K q δ,fun z => curve (strength K) z.1.1.val z.2.1.val z.1.2.val z.2.2.val δ,
    points_inj hp hs,?_⟩
  intro a b hab x
  simpa only [points,gap,sub_pos] using hδ a b hab x

def admissible (η : ℝ) (E : SemiAxisEllipse2 ℝ) :=
  E.b ≤ E.a ∧ E.a ≤ (1+η)*E.b ∧ E.contains (0,0)

def contains (η : ℝ) (E : {E // admissible η E}) (x : ℝ × ℝ) : Prop := E.val.contains x

theorem realisation {η : ℝ} (hη : 0 < η) (K q : ℕ) :
    ∃ P : Idx K q → ℝ × ℝ, Function.Injective P ∧ ∀ a b : Idx K q, a.1 ≠ b.1 →
      ∃ E : {E // admissible η E}, ∀ x, contains η E (P x) ↔ edge a b x := by
  obtain ⟨Q,C,hQ,hC⟩ := simultaneous_cubics K q
  let f := Fintype.equivFin (Idx K q)
  let g := Fintype.equivFin (Idx K q × Idx K q)
  obtain ⟨P,E,hP,hE,he⟩ := cubic_hypographs_embed_in_almost_circular_ellipses η hη
    (Q ∘ f.symm) (hQ.comp f.symm.injective) (C ∘ g.symm)
  refine ⟨P ∘ f,hP.comp f.injective,?_⟩
  intro a b hab
  refine ⟨⟨E (g (a,b)),hE _⟩,?_⟩
  intro x
  simp only [contains,Function.comp_apply,he,Equiv.symm_apply_apply,hC a b hab]

end
end EpsNets3D.NearCircle
