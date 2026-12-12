/-
  Finite traces of vertical-tangent axis-parallel ellipses by open
  unit balls with one common point. See note 84.
-/
module
public import EpsNetsAnalysis.NetDefinitions

@[expose] public section
namespace EpsNets3D.TangentTransfer
noncomputable section
open Filter Topology
open scoped Classical

structure Param where
  a : ℝ
  g : ℝ
  t : ℝ

def score (q : Param) (p : ℝ × ℝ) :=
  (p.2-q.t)^2 + q.a*p.1^2 - 2*q.g*p.1

private def normSq (z : ℝ × ℝ × ℝ) := z.1^2 + z.2.1^2 + z.2.2^2

private def V (h : ℝ) (p : ℝ × ℝ) :=
  (p.1, h^3*p.2, h^5*p.2^2 - h/2)

private def S (h : ℝ) (p : ℝ × ℝ) :=
  p.1^2 + h^2/4 + h^10*p.2^4

private def B (h : ℝ) (q : Param) := 1 + 2*h^4*q.t^2

private def W (h : ℝ) (q : Param) :=
  (2*q.g*h^5, 2*q.t*h^2, -1-q.a*h^6)

private def lift (h : ℝ) (p : ℝ × ℝ) : ℝ × ℝ × ℝ :=
  let v := V h p
  let s := S h p
  (h*v.1/s, h*v.2.1/s, h*v.2.2/s)

private def ball (h : ℝ) (q : Param) : ContinuousBall3 ℝ :=
  let w := W h q
  let b := B h q
  ⟨w.1/b, w.2.1/b, w.2.2/b, 1, by norm_num⟩

private def scaled (h : ℝ) (q : Param) (p : ℝ × ℝ) :=
  B h q*(score q p + q.a*h^2*(h^4*p.2^2+h^8*p.2^4-1/4)) +
  2*h^2*S h p*(h^2*q.g^2+q.a^2*h^4/4-q.t^4-q.a*h^2*q.t^2)

private lemma length_v (h : ℝ) (p : ℝ × ℝ) : normSq (V h p) = S h p := by
  simp only [normSq, V, S]
  ring

private lemma inj {h : ℝ} (hh : 0 < h) : Function.Injective (lift h) := by
  have hn (p : ℝ × ℝ) : normSq (lift h p) = h^2 / S h p := by
    have hs : 0 < S h p := by unfold S; positivity
    have he := length_v h p
    unfold normSq at he
    simp only [lift, normSq]
    field_simp
    linear_combination he
  intro p r eq
  have hs : S h p = S h r := by
    have he := congrArg normSq eq
    rw [hn,hn] at he
    have hp : 0 < S h p := by unfold S; positivity
    have hr : 0 < S h r := by unfold S; positivity
    rw [div_eq_div_iff hp.ne' hr.ne', mul_right_inj' (sq_pos_of_pos hh).ne'] at he
    exact he.symm
  have hm : 0 < S h r := by unfold S; positivity
  have h₁ := congrArg Prod.fst eq
  have h₂ := congrArg (fun z : ℝ × ℝ × ℝ => z.2.1) eq
  simp only [lift,V,hs,div_left_inj₀ hm.ne',mul_right_inj' hh.ne',
      mul_right_inj' (pow_pos hh 3).ne'] at h₁ h₂
  exact Prod.ext h₁ h₂

private lemma signed {h : ℝ} (hh : 0 < h) (q : Param) (p : ℝ × ℝ) :
    (ball h q).contains (lift h p) ↔ scaled h q p < 0 := by
  let s := S h p
  let b := B h q
  let v := V h p
  let w := W h q
  have hs : 0 < s := by unfold s S; positivity
  have hb : 0 < b := by unfold b B; positivity
  have ht : normSq v = s := length_v h p
  have eq : (h*v.1/s-w.1/b)^2 + (h*v.2.1/s-w.2.1/b)^2 +
      (h*v.2.2/s-w.2.2/b)^2 - 1 = (2*h^6*scaled h q p)/(s*b^2) := by
    have poly : b^2*h^2-2*b*h*(v.1*w.1+v.2.1*w.2.1+v.2.2*w.2.2)+
        (normSq w-b^2)*s = 2*h^6*scaled h q p := by
      simp only [b, v, w, s, scaled, score, B, V, W, S, normSq]
      ring
    rw [← poly]
    unfold normSq at ht ⊢
    field_simp
    linear_combination b^2*h^2*ht
  change (h*v.1/s-w.1/b)*(h*v.1/s-w.1/b) +
    (h*v.2.1/s-w.2.1/b)*(h*v.2.1/s-w.2.1/b) +
    (h*v.2.2/s-w.2.2/b)*(h*v.2.2/s-w.2.2/b) < 1 ↔ _
  rw [← sq, ← sq, ← sq, ← sub_neg, eq, div_lt_iff₀ (by positivity), zero_mul]
  have mul_iff : 2*h^6*scaled h q p < 2*h^6*0 ↔ scaled h q p < 0 :=
    mul_lt_mul_iff_right₀ (by positivity)
  simpa only [mul_zero] using mul_iff


private lemma positive {F : ℝ → ℝ} (hc : Continuous F) (h : 0 < F 0) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), 0 < F x :=
  (tendsto_nhdsWithin_of_tendsto_nhds (hc.tendsto 0)).eventually (lt_mem_nhds h)

private lemma stable {F : ℝ → ℝ} (hc : Continuous F) (h : F 0 ≠ 0) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), F x ≠ 0 ∧ (F x < 0 ↔ F 0 < 0) := by
  rcases lt_or_gt_of_ne h with hn | hp
  · filter_upwards [positive hc.neg (by simpa)] with x hx
    simp only [Pi.neg_apply, neg_pos] at hx
    exact ⟨hx.ne, iff_of_true hx hn⟩
  · filter_upwards [positive hc hp] with x hx
    exact ⟨hx.ne', iff_of_false (not_lt_of_ge hx.le) (not_lt_of_ge hp.le)⟩

private def trim (z : ℝ) (q : Param) : Param :=
  ⟨q.a, q.g*(1-z), q.t+z^2⟩

private lemma avoid (q : Param) (p : ℝ × ℝ) (ha : 0 < q.a) :
    ∀ᶠ z in 𝓝[>] (0:ℝ), score (trim z q) p ≠ 0 ∧
      (score (trim z q) p < 0 ↔ score q p < 0) := by
  by_cases he : score q p = 0
  · suffices h : ∀ᶠ z in 𝓝[>] (0:ℝ), 0 < score (trim z q) p by
      filter_upwards [h] with z hz
      simp [he, hz.ne', not_lt_of_ge hz.le]
    by_cases hx : p.1 = 0
    · have hy : p.2-q.t = 0 := by
        simp [score,hx] at he
        linarith
      filter_upwards [self_mem_nhdsWithin] with z hz
      change 0 < z at hz
      have e : score (trim z q) p = z^4 := by
        simp only [score, trim, hx, sub_eq_zero.mp hy]
        ring
      rw [e]
      positivity
    · have hpos : 0 < 2*q.g*p.1 := by
        unfold score at he
        nlinarith [mul_pos ha (sq_pos_of_ne_zero hx),sq_nonneg (p.2-q.t)]
      let G : ℝ → ℝ := fun z => 2*q.g*p.1 - 2*z*(p.2-q.t)+z^3
      have hc : Continuous G := by unfold G; fun_prop
      filter_upwards [positive hc (by simpa [G]), self_mem_nhdsWithin] with z hz ht
      change 0 < z at ht
      have e : score (trim z q) p = score q p + z * G z := by
        simp only [score,trim,G]
        ring
      rw [e,he,zero_add]
      exact mul_pos ht hz
  · have hc : Continuous (fun z => score (trim z q) p) := by
      simp only [score,trim]
      fun_prop
    have h0 : score (trim 0 q) p = score q p := by simp [trim]
    simpa only [h0] using stable hc (by simpa only [h0])

private lemma center (q : Param) :
    ∀ᶠ h in 𝓝[>] (0:ℝ), (ball h q).contains (0,0,-1) := by
  let F := fun h => (B h q)^2 - ((W h q).1^2+(W h q).2.1^2+((W h q).2.2+B h q)^2)
  have hc : Continuous F := by simp only [F,B,W]; fun_prop
  filter_upwards [positive hc (by norm_num [F,B,W])] with h hh
  let b := B h q
  let w := W h q
  have hb : 0 < b := by unfold b B; positivity
  change (0-w.1/b)*(0-w.1/b) + (0-w.2.1/b)*(0-w.2.1/b) +
    (-1-w.2.2/b)*(-1-w.2.2/b) < 1
  change 0 < b^2 - (w.1^2+w.2.1^2+(w.2.2+b)^2) at hh
  field_simp
  linarith

/-- One sample works for the entire finite table. No general position
condition, even at points on the common tangent. -/
theorem one_tangent (P : Finset (ℝ × ℝ)) (Q : Finset Param) (ha : ∀ q ∈ Q, 0 < q.a) :
    ∃ f : ℝ × ℝ → ℝ × ℝ × ℝ, Function.Injective f ∧
      ∀ q ∈ Q, ∃ C : ContinuousBall3 ℝ, C.rSq = 1 ∧ C.contains (0,0,-1) ∧
        ∀ p ∈ P, (C.contains (f p) ↔ score q p < 0) := by
  have h₁ : ∀ᶠ z in 𝓝[>] (0:ℝ), ∀ q ∈ Q, ∀ p ∈ P, score (trim z q) p ≠ 0 ∧
      (score (trim z q) p < 0 ↔ score q p < 0) :=
    (eventually_all_finset Q).mpr fun q hq => (eventually_all_finset P).mpr
      fun p _ => avoid q p (ha q hq)
  obtain ⟨z,hz⟩ := h₁.exists
  have h₂ : ∀ᶠ h in 𝓝[>] (0:ℝ), ∀ q ∈ Q,
      (ball h (trim z q)).contains (0,0,-1) ∧
      ∀ p ∈ P, (scaled h (trim z q) p < 0 ↔ score q p < 0) := by
    apply (eventually_all_finset Q).mpr
    intro q hq
    apply (center _).and
    apply (eventually_all_finset P).mpr
    intro p hp
    have hc : Continuous (fun h => scaled h (trim z q) p) := by
      unfold scaled B S
      fun_prop
    have e : scaled 0 (trim z q) p = score (trim z q) p := by simp [scaled, B]
    have hn := (hz q hq p hp).1
    filter_upwards [stable hc (by simpa only [e])] with h hh
    rw [hh.2, e]
    exact (hz q hq p hp).2
  obtain ⟨h,hh,hp⟩ := (h₂.and (eventually_mem_set.mpr self_mem_nhdsWithin)).exists
  refine ⟨lift h, inj hp, fun q hq => ⟨ball h (trim z q),rfl,(hh q hq).1,?_⟩⟩
  intro p hP
  exact (signed hp _ _).trans ((hh q hq).2 p hP)

end
end EpsNets3D.TangentTransfer
