/-
  A quadratic family in rational parameters by Euclidean unit balls.
  See note 91 and its applications to strips and diagonal switches.
-/
module
public import EpsNetsAnalysis.NetDefinitions

@[expose] public section
namespace EpsNets3D.QuadraticUnit
noncomputable section
open Filter Topology
open scoped Classical

structure Row (m : ℕ) where
  g : ℝ
  u : Fin m → ℝ
  a : ℝ
  t : ℝ

structure Col (m : ℕ) where
  y : ℝ
  v : Fin m → ℝ
  z : ℝ
  w : ℝ

/-- Three scalar coordinates plus an m-dimensional Euclidean factor. -/
structure Point (m : ℕ) where
  first : ℝ
  mid : Fin m → ℝ
  penult : ℝ
  last : ℝ

variable {m : ℕ}

def distSq (p q : Point m) : ℝ :=
  (p.first-q.first)^2 + (∑ i, (p.mid i-q.mid i)^2) +
  (p.penult-q.penult)^2 + (p.last-q.last)^2

def origin (m : ℕ) : Point m := ⟨0, fun _ => 0, 0, 0⟩
def pole (m : ℕ) : Point m := ⟨0, fun _ => 0, 0, -1⟩

def score (p : Row m) (c : Col m) : ℝ :=
  2*p.g^2*c.y^2 + p.g*c.z + (∑ i, p.u i*c.v i) + p.a*c.y + p.t + c.w

private def K (h : ℝ) (p : Row m) := h^2*p.t-p.g^2
private def D (h : ℝ) (c : Col m) := h^2*c.w-(h^4*c.z^2+(∑ i, (c.v i)^2))/4
private def Q (h : ℝ) (c : Col m) := 1+h^2*c.y^2
private def M (h : ℝ) (c : Col m) := 1+h^10*D h c/2

private def site (h : ℝ) (p : Row m) : Point m :=
  ⟨h^5*p.g, fun i => h^7*p.u i, h^11*p.a/4, h^10*K h p/2⟩
private def center (h : ℝ) (c : Col m) : Point m :=
  ⟨-h^7*c.z/2, fun i => -h^5*c.v i/2, -2*h*c.y*M h c/Q h c,
    -(1-h^2*c.y^2)*M h c/Q h c⟩

private lemma injective {h : ℝ} (hp : 0 < h) : Function.Injective (site (m := m) h) := by
  intro p r he
  have hg := congrArg Point.first he
  have hu (i : Fin m) := congrFun (congrArg Point.mid he) i
  have ha := congrArg Point.penult he
  have ht := congrArg Point.last he
  simp [site,hp.ne'] at hg ha hu
  simp [site,K,hp.ne',hg] at ht
  have hv := funext hu
  cases p
  cases r
  simp_all only

private def scaled (h : ℝ) (p : Row m) (c : Col m) : ℝ :=
  Q h c * (c.w+p.g*c.z+(∑ i, p.u i*c.v i)+h^2*(∑ i, (p.u i)^2)+
    h^10*p.a^2/16+h^8*((K h p)^2+(D h c)^2)/4) +
    2*p.g^2*c.y^2+p.a*c.y+(1-h^2*c.y^2)*p.t+
    h^8*D h c*(h^2*p.a*c.y+(1-h^2*c.y^2)*K h p)/2

private lemma mid_sq (h : ℝ) (p : Row m) (c : Col m) :
    (∑ i, (h^7*p.u i - -h^5*c.v i/2)^2) =
    h^14*(∑ i, (p.u i)^2)+h^12*(∑ i, p.u i*c.v i)+(h^10/4)*(∑ i, (c.v i)^2) := by
  simp only [Finset.mul_sum, ← Finset.sum_add_distrib]
  apply Finset.sum_congr rfl
  intro i _
  ring

set_option maxHeartbeats 800000 in
private lemma identity (h : ℝ) (p : Row m) (c : Col m) :
    Q h c * (distSq (site h p) (center h c) - 1) = h^12 * scaled h p c := by
  simp only [distSq, site,center,mid_sq]
  unfold scaled K M Q D
  field_simp
  ring

private lemma signed {h : ℝ} (hh : 0 < h) (p : Row m) (c : Col m) :
    distSq (site h p) (center h c) < 1 ↔ scaled h p c < 0 := by
  have hq : 0 < Q h c := by unfold Q; positivity
  have hi : ∀ {a b : ℝ}, 0 < a → (a*b < 0 ↔ b < 0) := by
    intro a b ha
    have hx : a*b < a*0 ↔ b < 0 := mul_lt_mul_iff_right₀ ha
    simpa only [mul_zero] using hx
  rw [← sub_neg, ← hi hq, identity, hi (pow_pos hh 12)]

private lemma at_zero (p : Row m) (c : Col m) : scaled 0 p c = score p c := by
  simp [scaled,Q,score]
  ring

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

private def shift (z : ℝ) (c : Col m) := { c with w := c.w+z }

private lemma avoid (p : Row m) (c : Col m) :
    ∀ᶠ z in 𝓝[>] (0:ℝ), score p (shift z c) ≠ 0 ∧
      (score p (shift z c) < 0 ↔ score p c < 0) := by
  have he (z : ℝ) : score p (shift z c) = score p c + z := by unfold score shift; simp [add_assoc]
  by_cases hh : score p c = 0
  · have hz : ∀ᶠ z in 𝓝[>] (0:ℝ), 0 < z := self_mem_nhdsWithin
    filter_upwards [hz] with z hp
    simp [he,hh,hp.ne',not_lt_of_ge hp.le]
  · have hc : Continuous (fun z => score p c + z) := by fun_prop
    simpa only [he,add_zero] using stable hc (by simpa only [add_zero] using hh)

private lemma close_site {r : ℝ} (hr : 0 < r) (p : Row m) :
    ∀ᶠ h in 𝓝[>] (0:ℝ), distSq (site h p) (origin m) < r := by
  let f := fun h => r - distSq (site h p) (origin m)
  have hc : Continuous f := by simp only [f,distSq,site,origin,K]; fun_prop
  simpa only [f,sub_pos] using positive hc (by simpa [f,distSq,site,origin] using hr)

private lemma close_center {r : ℝ} (hr : 0 < r) (c : Col m) :
    ∀ᶠ h in 𝓝[>] (0:ℝ), distSq (center h c) (pole m) < r := by
  let f := fun h => r - distSq (center h c) (pole m)
  have hc : Continuous f := by
    simp only [f,distSq,center,pole,Q,M,D]
    fun_prop (disch := intro x; positivity)
  simpa only [f,sub_pos] using positive hc (by simpa [f,distSq,center,pole,Q,M] using hr)

/-- A single pair of maps for all entries of the finite table.
The input may include ties. The output never has a tie. -/
theorem transfer (P : Finset (Row m)) (A : Finset (Col m)) {r : ℝ} (hr : 0 < r) :
    ∃ f : Row m → Point m, ∃ g : Col m → Point m,
      Function.Injective f ∧ (∀ p ∈ P, distSq (f p) (origin m) < r) ∧
      ∀ c ∈ A, distSq (g c) (pole m) < r ∧
        ∀ p ∈ P, distSq (f p) (g c) ≠ 1 ∧ (distSq (f p) (g c) < 1 ↔ score p c < 0) := by
  have h₀ : ∀ᶠ z in 𝓝[>] (0:ℝ), ∀ c ∈ A, ∀ p ∈ P, score p (shift z c) ≠ 0 ∧
      (score p (shift z c) < 0 ↔ score p c < 0) :=
    (eventually_all_finset A).mpr fun c _ => (eventually_all_finset P).mpr fun p _ =>
      avoid p c
  obtain ⟨z,hz⟩ := h₀.exists
  have h₁ : ∀ᶠ h in 𝓝[>] (0:ℝ), ∀ p ∈ P, distSq (site h p) (origin m) < r :=
    (eventually_all_finset P).mpr fun p _ => close_site hr p
  have h₂ : ∀ᶠ h in 𝓝[>] (0:ℝ), ∀ c ∈ A,
      distSq (center h (shift z c)) (pole m) < r ∧
      ∀ p ∈ P, scaled h p (shift z c) ≠ 0 ∧ (scaled h p (shift z c) < 0 ↔ score p c < 0) := by
    apply (eventually_all_finset A).mpr
    intro c hc
    apply (close_center hr _).and
    apply (eventually_all_finset P).mpr
    intro p hp
    have hh : Continuous (fun h => scaled h p (shift z c)) := by
      simp only [scaled,K,Q,D]
      fun_prop
    filter_upwards [stable hh (by rw [at_zero]; exact (hz c hc p hp).1)] with h he
    exact ⟨he.1, he.2.trans (by rw [at_zero]; exact (hz c hc p hp).2)⟩
  have hpos : ∀ᶠ h in 𝓝[>] (0:ℝ), 0 < h := self_mem_nhdsWithin
  obtain ⟨h,hh,hs,ht⟩ := (hpos.and (h₁.and h₂)).exists
  refine ⟨site h, fun c => center h (shift z c), injective hh, hs, ?_⟩
  intro c hc
  refine ⟨(ht c hc).1, ?_⟩
  intro p hp
  obtain ⟨hne,hsign⟩ := (ht c hc).2 p hp
  refine ⟨?_,(signed hh p (shift z c)).trans hsign⟩
  intro he
  have hi := identity h p (shift z c)
  rw [he,sub_self,mul_zero] at hi
  exact (mul_ne_zero (pow_ne_zero _ hh.ne') hne) hi.symm

structure Strip where
  slope : ℝ
  intercept : ℝ
  widthSq : ℝ

def Strip.inside (q : Strip) (p : ℝ × ℝ) : Prop :=
  (p.2-q.slope*p.1-q.intercept)^2 < q.widthSq

private def stripSite (p : ℝ × ℝ) : Row 1 :=
  ⟨p.1/2, fun _ => -p.2, -p.1*p.2, p.2^2/2⟩

private def stripCol (q : Strip) : Col 1 :=
  ⟨q.slope, fun _ => q.intercept, 2*q.slope*q.intercept,
    (q.intercept^2-q.widthSq)/2⟩

/-- One four-dimensional unit-ball table, including strip boundary points. -/
theorem strips (P : Finset (ℝ × ℝ)) (A : Finset Strip) {r : ℝ} (hr : 0 < r) :
    ∃ f : ℝ × ℝ → Point 1, ∃ g : Strip → Point 1,
      Function.Injective f ∧ (∀ p ∈ P, distSq (f p) (origin 1) < r) ∧
      ∀ q ∈ A, distSq (g q) (pole 1) < r ∧
        ∀ p ∈ P, distSq (f p) (g q) ≠ 1 ∧ (distSq (f p) (g q) < 1 ↔ q.inside p) := by
  obtain ⟨f,g,hin,hf,hg⟩ := transfer (P.image stripSite) (A.image stripCol) hr
  have hs : Function.Injective stripSite := by
    intro p u h
    have h₁ := congrArg Row.g h
    have h₂ := congrFun (congrArg Row.u h) 0
    exact Prod.ext (by simpa [stripSite] using h₁) (by simpa [stripSite] using h₂)
  refine ⟨f ∘ stripSite, g ∘ stripCol, hin.comp hs,
    fun p hp => hf _ (Finset.mem_image_of_mem _ hp), ?_⟩
  intro q hq
  obtain ⟨hc,he⟩ := hg _ (Finset.mem_image_of_mem _ hq)
  refine ⟨hc,fun p hp => ?_⟩
  obtain ⟨hne,hi⟩ := he _ (Finset.mem_image_of_mem _ hp)
  refine ⟨hne,hi.trans ?_⟩
  have hscore : 2*score (stripSite p) (stripCol q) =
      (p.2-q.slope*p.1-q.intercept)^2-q.widthSq := by
    simp [score,stripSite,stripCol]
    ring
  unfold Strip.inside
  constructor <;> intro <;> linarith

end
end EpsNets3D.QuadraticUnit
