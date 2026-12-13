/-
  Note 78. Low digits first. A prescribed path is cut out by one
  open unit ball. Every sufficiently large subset contains a full path.
-/
module
public import EpsNetsAnalysis.GridCorners

@[expose] public section
namespace EpsNets3D.DigitPaths
noncomputable section
open Finset GridCorners
open scoped Classical

variable {m d a b i j p : ℕ}

def atStep (m p a b : ℕ) := a + (b-a) % (m^p)

def path (m d a b : ℕ) := (range (d+1)).image fun p => atStep m p a b

private lemma step_mod (h : a ≤ b) : atStep m p a b ≡ b [MOD m^p] := by
  unfold atStep Nat.ModEq
  rw [Nat.add_mod_mod, Nat.add_sub_of_le h]

private lemma unique_step (hab : a ≤ b) (hi : a ≤ i) (hu : i < a+m^p)
    (he : i ≡ b [MOD m^p]) : i = atStep m p a b := by
  have h : (i-a) % (m^p) = (b-a) % (m^p) :=
    Nat.ModEq.sub hi hab he (Nat.ModEq.refl _)
  rw [Nat.mod_eq_of_lt (by omega)] at h
  unfold atStep
  omega

private lemma step_succ (hm : 0 < m) (h : a ≤ b) (hij : i < j) (hj : j < m) :
    atStep m (p+1) (i+m*a) (j+m*b) = j+m*atStep m p a b := by
  have h₁ : a ≤ atStep m p a b := Nat.le_add_right _ _
  have h₂ : atStep m p a b < a+m^p :=
    Nat.add_lt_add_left (Nat.mod_lt _ (pow_pos hm p)) _
  symm
  refine unique_step (by gcongr) (by gcongr) ?_ ?_
  · have h₃ := Nat.mul_le_mul_left m (show atStep m p a b + 1 ≤ a + m^p from h₂)
    rw [Nat.mul_add, Nat.mul_add, Nat.mul_one] at h₃
    rw [pow_succ']
    omega
  · rw [pow_succ']
    exact ((step_mod (m := m) (p := p) h).mul_left' m).add_left j

private lemma extend (hm : 0 < m) (h : a ≤ b) (hij : i < j) (hj : j < m) :
    path m (d+1) (i+m*a) (j+m*b) =
      insert (i+m*a) ((path m d a b).image fun z => j+m*z) := by
  ext x
  simp only [path, mem_insert, mem_image, mem_range]
  constructor
  · rintro ⟨p,hp,rfl⟩
    cases p with
    | zero => left; simp [atStep, Nat.mod_one]
    | succ p =>
      right
      exact ⟨_, ⟨p, by omega, rfl⟩, (step_succ hm h hij hj).symm⟩
  · rintro (rfl | ⟨z,⟨p,hp,rfl⟩,rfl⟩)
    · exact ⟨0, by omega, by simp [atStep, Nat.mod_one]⟩
    · exact ⟨p+1, by omega, step_succ hm h hij hj⟩

private def tailSlice (m d j : ℕ) (T : Finset ℕ) :=
  (range (m^d)).filter fun z => j+m*z ∈ T ∧ ∃ i < j, i+m*z ∈ T

private lemma many_tail (hm : 2 ≤ m) {T : Finset ℕ} (hT : T ⊆ range (m^(d+1)))
    (hcard : m^(d+1) < T.card+(m-1)^(d+1)) :
    ∃ j < m, m^d < (tailSlice m d j T).card+(m-1)^d := by
  let first := T.filter fun x => ∀ i < x%m, i + m*(x/m) ∉ T
  have hp : 0 < m := by omega
  have hl (x : ℕ) (hx : x ∈ T) : x/m < m^d := by
    rw [Nat.div_lt_iff_lt_mul hp, ← pow_succ]
    exact mem_range.mp (hT hx)
  have small : first.card ≤ m^d := by
    rw [← card_range (m^d)]
    apply card_le_card_of_injOn (fun x => x/m)
    · intro x hx
      exact mem_range.mpr (hl x (mem_filter.mp hx).1)
    · intro x hx y hy he
      change x/m = y/m at he
      obtain ⟨hx,fx⟩ := mem_filter.mp hx
      obtain ⟨hy,fy⟩ := mem_filter.mp hy
      rcases lt_trichotomy (x%m) (y%m) with h | h | h
      · exact False.elim (fy _ h (by rw [← he, Nat.mod_add_div]; exact hx))
      · have e := Nat.mod_add_div x m
        rw [h,he,Nat.mod_add_div] at e
        exact e.symm
      · exact False.elim (fx _ h (by rw [he,Nat.mod_add_div]; exact hy))
  let J := (range m).erase 0
  let F j := (tailSlice m d j T).image fun z => j+m*z
  have cover : T ⊆ first ∪ J.biUnion F := by
    intro x hx
    by_cases h : ∀ i < x%m, i+m*(x/m) ∉ T
    · exact mem_union_left _ (mem_filter.mpr ⟨hx,h⟩)
    push Not at h
    obtain ⟨i,hi,hw⟩ := h
    apply mem_union_right
    exact mem_biUnion.mpr ⟨x%m, mem_erase.mpr ⟨by omega, mem_range.mpr (Nat.mod_lt _ hp)⟩,
      mem_image.mpr ⟨x/m, mem_filter.mpr ⟨mem_range.mpr (hl _ hx),
        by rw [Nat.mod_add_div]; exact hx, i,hi,hw⟩, Nat.mod_add_div x m⟩⟩
  by_contra! hf
  have all : (J.biUnion F).card ≤ (m-1)*(m^d-(m-1)^d) := by
    apply card_biUnion_le.trans
    have bound (j : ℕ) (hj : j ∈ J) : (F j).card ≤ m^d-(m-1)^d := by
      have u := hf j (mem_range.mp (mem_erase.mp hj).2)
      exact card_image_le.trans (by omega)
    have H := sum_le_card_nsmul J _ _ bound
    simpa [J, card_erase_of_mem (mem_range.mpr hp)] using H
  have hi := (card_le_card cover).trans (card_union_le _ _)
  have eq : m-1+1 = m := by omega
  rw [pow_succ' m, pow_succ' (m-1)] at hcard
  have hpow := Nat.mul_le_mul_left (m-1) (show (m-1)^d ≤ m^d by gcongr; omega)
  rw [Nat.mul_sub] at all
  have e := congrArg (· * m^d) eq
  rw [Nat.add_mul, Nat.one_mul] at e
  omega

/-- More than the coordinate boundary forces a full path inside T. -/
theorem full_path (hm : 2 ≤ m) {T : Finset ℕ} (hT : T ⊆ range (m^d))
    (hcard : m^d < T.card+(m-1)^d) :
    ∃ a b : ℕ, a ≤ b ∧ b < m^d ∧ path m d a b ⊆ T ∧ (path m d a b).card = d+1 := by
  induction d generalizing T with
  | zero =>
    simp only [pow_zero] at hT hcard
    obtain ⟨a,ha⟩ := card_pos.mp (show 0 < T.card by omega)
    refine ⟨a,a,le_rfl,mem_range.mp (hT ha),?_⟩
    simp [path, atStep, ha]
  | succ d ih =>
    have hp : 0 < m := by omega
    obtain ⟨j,hj,hl⟩ := many_tail hm hT hcard
    obtain ⟨a,b,hab,hb,hsub,he⟩ := ih (T := tailSlice m d j T) (filter_subset _ _) hl
    have ha : a ∈ path m d a b := mem_image.mpr ⟨0, mem_range.mpr (by omega), by simp [atStep, Nat.mod_one]⟩
    obtain ⟨i,hi,hfirst⟩ := (mem_filter.mp (hsub ha)).2.2
    refine ⟨i+m*a, j+m*b, by gcongr, ?_, ?_⟩
    · have H := Nat.mul_le_mul_left m (show b+1 ≤ m^d from hb)
      rw [Nat.mul_add, Nat.mul_one] at H
      rw [pow_succ']
      omega
    rw [extend hp hab hi hj]
    constructor
    · intro x hx
      rcases mem_insert.mp hx with rfl | h
      · exact hfirst
      obtain ⟨y,hy,rfl⟩ := mem_image.mp h
      exact (mem_filter.mp (hsub hy)).2.1
    · have hn : i+m*a ∉ (path m d a b).image (fun z => j+m*z) := by
        intro h
        obtain ⟨z,_,hz⟩ := mem_image.mp h
        have H := congrArg (· % m) hz
        simp only [Nat.add_mul_mod_self_left, Nat.mod_eq_of_lt hj, Nat.mod_eq_of_lt (hi.trans hj)] at H
        omega
      have inj : Function.Injective (fun z : ℕ => j+m*z) := by
        intro x y heq
        exact Nat.eq_of_mul_eq_mul_left hp (Nat.add_left_cancel heq)
      rw [card_insert_of_notMem hn, card_image_of_injective _ inj, he]

-- Cumulative low residues can replace individual digits. This costs a
-- smaller base q but makes the agreement of two addresses explicit.
private structure Mesh (m d : ℕ) where
  q : ℝ
  pos : 0 < q
  tiny : q ≤ 1/64
  budget : (d:ℝ)*((m^d:ℕ):ℝ)*q ≤ 1/64

private def mesh (m d : ℕ) : Mesh m d where
  q := 1 / (64*(1+(d:ℝ)*((m^d:ℕ):ℝ)))
  pos := by positivity
  tiny := by
    rw [div_le_div_iff₀ (by positivity) (by positivity)]
    nlinarith [show 0 ≤ (d:ℝ)*((m^d:ℕ):ℝ) by positivity]
  budget := by
    rw [← mul_div_assoc, div_le_div_iff₀ (by positivity) (by positivity)]
    linarith

private def part (data : Mesh m d) (i p : ℕ) : ℝ :=
  ((i % m^(p+1) : ℕ) : ℝ) * data.q^(2*(m^p-1)+1)

private def θ (data : Mesh m d) (i : ℕ) : ℝ := ∑ p ∈ range d, part data i p

private lemma tail (data : Mesh m d) {s : Finset ℕ} (hs : s ⊆ range d) {e : ℕ}
    (he : ∀ p ∈ s, ¬ (i ≡ b [MOD m^(p+1)]) → e ≤ m^p-1)
    (hi : i < m^d) (hb : b < m^d) :
    |∑ p ∈ s, (part data i p - part data b p)| ≤ data.q^(2*e)/64 := by
  have hq := data.pos
  have hg := data.tiny
  have aux (p : ℕ) (hp : p ∈ s) :
      |part data i p - part data b p| ≤ ((m^d:ℕ):ℝ) * data.q^(2*e+1) := by
    by_cases h : i ≡ b [MOD m^(p+1)]
    · unfold Nat.ModEq at h
      unfold part
      rw [h, sub_self, abs_zero]
      positivity
    have hi' : ((i % m^(p+1):ℕ):ℝ) ≤ ((m^d:ℕ):ℝ) := by
      exact_mod_cast (Nat.mod_le _ _).trans hi.le
    have hb' : ((b % m^(p+1):ℕ):ℝ) ≤ ((m^d:ℕ):ℝ) := by
      exact_mod_cast (Nat.mod_le _ _).trans hb.le
    unfold part
    rw [← sub_mul, abs_mul, abs_of_pos (pow_pos hq _)]
    apply mul_le_mul _ _ (by positivity) (by positivity)
    · exact abs_sub_le_iff.mpr ⟨by linarith [Nat.cast_nonneg (α := ℝ) (b % m^(p+1))],
        by linarith [Nat.cast_nonneg (α := ℝ) (i % m^(p+1))]⟩
    · exact pow_le_pow_of_le_one hq.le (by linarith) (by have := he p hp h; omega)
  calc
    _ ≤ ∑ p ∈ s, |part data i p - part data b p| := abs_sum_le_sum_abs _ _
    _ ≤ s.card • (((m^d:ℕ):ℝ) * data.q^(2*e+1)) := sum_le_card_nsmul _ _ _ aux
    _ ≤ (d:ℝ) * (((m^d:ℕ):ℝ) * data.q^(2*e+1)) := by
      rw [nsmul_eq_mul]
      exact mul_le_mul_of_nonneg_right (by exact_mod_cast (show s.card ≤ d by
        simpa using card_le_card hs)) (by positivity)
    _ ≤ _ := by
      rw [pow_succ]
      linarith only [mul_le_mul_of_nonneg_right data.budget (pow_pos hq (2*e)).le]

private lemma angle (data : Mesh m d) (hi : i < m^d) : 0 ≤ θ data i ∧ θ data i ≤ 1/4 := by
  have hq := data.pos
  have h := tail data (i := i) (b := 0) (e := 0) (Finset.Subset.refl (range d))
    (by intros; omega) hi (by omega)
  have hz : θ data 0 = 0 := by simp [θ,part]
  rw [sum_sub_distrib] at h
  change |θ data i - θ data 0| ≤ _ at h
  rw [hz, sub_zero, Nat.mul_zero, pow_zero] at h
  constructor
  · exact sum_nonneg (by intro p _; unfold part; positivity)
  · linarith [le_abs_self (θ data i)]

private lemma near (data : Mesh m d) (hm : 2 ≤ m) (hi : i < m^d) (hb : b < m^d)
    (ha : a ≤ i) (hu : i < a+m^p) (he : i ≡ b [MOD m^p]) :
    |θ data i - θ data b| ≤ data.q^(2*(i-a))/64 := by
  unfold θ
  rw [← sum_sub_distrib]
  apply tail data (Finset.Subset.refl _) _ hi hb
  intro l _ hn
  have h : p ≤ l := by
    by_contra! h
    exact hn (he.of_dvd (pow_dvd_pow m h))
  have hp := pow_le_pow_right₀ (show 1 ≤ m by omega) h
  omega

private lemma far (data : Mesh m d) (hm : 2 ≤ m) (hi : i < m^d) (hb : b < m^d)
    (hab : a ≤ b) (ha : a ≤ i) (hn : i ∉ path m d a b) :
    4*data.q^(2*(i-a)) ≤ |θ data i - θ data b| := by
  have hx : ∃ p, ¬ (i ≡ b [MOD m^(p+1)]) := by
    by_contra! h
    have he : i ≡ b [MOD m^d] :=
      (h d).of_dvd (pow_dvd_pow m (by omega))
    exact hn (mem_image.mpr ⟨d, mem_range.mpr (by omega),
      (unique_step hab ha (by omega) he).symm⟩)
  let p := Nat.find hx
  have hs : ¬ i ≡ b [MOD m^(p+1)] := Nat.find_spec hx
  have agree (l : ℕ) (hl : l < p) : i ≡ b [MOD m^(l+1)] :=
    not_not.mp (Nat.find_min hx hl)
  have hp : p < d := by
    by_contra! h
    have eq : i = b := by
      have he : i ≡ b [MOD m^d] := by
        by_cases hd : d = 0
        · simp [hd, Nat.ModEq, Nat.mod_one]
        exact (agree (d-1) (by omega)).of_dvd (pow_dvd_pow m (by omega))
      simpa only [Nat.ModEq, Nat.mod_eq_of_lt hi, Nat.mod_eq_of_lt hb] using he
    exact hs (by rw [eq])
  have matchp : i ≡ b [MOD m^p] := by
    cases e : p with
    | zero => simp [Nat.ModEq, Nat.mod_one]
    | succ l => exact agree l (by omega)
  have hd : m^p ≤ i-a := by
    by_contra! h
    exact hn (mem_image.mpr ⟨p,mem_range.mpr (by omega),
      (unique_step hab ha (by omega) matchp).symm⟩)
  have hq := data.pos
  have hg := data.tiny
  let W := data.q^(2*(m^p-1)+1)
  have hw : 0 < W := pow_pos hq _
  have big : W ≤ |part data i p - part data b p| := by
    have h1 : 1 ≤ |((i % m^(p+1):ℕ):ℝ) - ((b % m^(p+1):ℕ):ℝ)| := by
      unfold Nat.ModEq at hs
      rcases lt_or_gt_of_ne hs with h | h
      · have hh : ((i % m^(p+1):ℕ):ℝ) + 1 ≤ ((b % m^(p+1):ℕ):ℝ) := by exact_mod_cast h
        exact le_trans (by linarith) (neg_le_abs _)
      · have hh : ((b % m^(p+1):ℕ):ℝ) + 1 ≤ ((i % m^(p+1):ℕ):ℝ) := by exact_mod_cast h
        exact le_trans (by linarith) (le_abs_self _)
    unfold part
    rw [← sub_mul,abs_mul,abs_of_pos hw]
    exact le_mul_of_one_le_left hw.le h1
  have rem := tail data (e := m^p) (erase_subset p (range d)) (by
    intro l hl h
    have ha := (mem_erase.mp hl).1
    have hle : p < l := by
      by_contra! hle
      exact h (agree l (by omega))
    have hlt := pow_lt_pow_right₀ (show 1 < m by omega) hle
    omega) hi hb
  have hi' : 0 < m^p := pow_pos (by omega) _
  have small : data.q^(2*m^p) ≤ W/64 := by
    rw [show 2*m^p = 2*(m^p-1)+1+1 by omega, pow_succ]
    linarith only [mul_le_mul_of_nonneg_left hg hw.le]
  have rel := pow_le_pow_of_le_one hq.le (by linarith : data.q ≤ 1)
    (show 2*m^p ≤ 2*(i-a) by omega)
  have hall : |part data i p - part data b p| ≤ |θ data i - θ data b| +
      |∑ l ∈ (range d).erase p, (part data i l - part data b l)| := by
    unfold θ
    rw [← sum_sub_distrib, ← add_sum_erase _ _ (mem_range.mpr hp)]
    let X := part data i p - part data b p
    let Y := ∑ l ∈ (range d).erase p, (part data i l - part data b l)
    change |X| ≤ |X+Y| + |Y|
    simpa using abs_add_le (X+Y) (-Y)
  linarith only [hw, big, rem, small, rel, hall]

private def w (data : Mesh m d) (i : ℕ) := data.q^(4*(i+1))

private def site (data : Mesh m d) (i : ℕ) := (ax (w data i), circR (θ data i))

private lemma weight (data : Mesh m d) (i : ℕ) :
    0 < w data i ∧ w data i ≤ 1/64 := by
  have h := data.pos
  have hh := data.tiny
  refine ⟨pow_pos h _, le_trans ?_ hh⟩
  simpa only [w, pow_one] using pow_le_pow_of_le_one h.le (by linarith : data.q ≤ 1)
    (show 1 ≤ 4*(i+1) by omega)

private lemma bounds (data : Mesh m d) (i : ℕ) :
    w data i ≤ ax (w data i) ∧ ax (w data i) ≤ 2*w data i :=
  axis_bounds (weight data i).1 (by linarith [(weight data i).2])

private lemma decrease (data : Mesh m d) (hi : i < j) :
    2*ax (w data j) < ax (w data i) := by
  have h := data.pos
  have hh := data.tiny
  have hq : w data j ≤ w data i * data.q := by
    unfold w
    rw [← pow_succ]
    exact pow_le_pow_of_le_one h.le (by linarith) (by omega)
  linarith only [hq, (bounds data j).2, (bounds data i).1,
    (weight data i).1, mul_le_mul_of_nonneg_left hh (weight data i).1.le]

private lemma distinct (data : Mesh m d) : Function.Injective (site data) := by
  intro i j eq
  have hx : ax (w data i) = ax (w data j) := congrArg Prod.fst eq
  have hp := (weight data i).1.trans_le (bounds data i).1
  rcases lt_trichotomy i j with h | h | h
  · linarith [decrease data h]
  · exact h
  · linarith [decrease data h]

private lemma trace_power (data : Mesh m d) (hm : 2 ≤ m) (hab : a ≤ b)
    (hb : b < m^d) (hi : i < m^d) {hit : Prop}
    (yes : ax (w data i) ≤ ax (w data a) →
      4*ax (w data a)*(θ data i-θ data b)^2 < ax (w data i) → hit)
    (no : hit → ax (w data i) < 2*ax (w data a) ∧
      ax (w data a)*(θ data i-θ data b)^2 < 4*ax (w data i)) :
    hit ↔ i ∈ path m d a b := by
  have ha' := (weight data a).1.trans_le (bounds data a).1
  by_cases ha : a ≤ i
  · let Q := data.q^(2*(i-a))
    have hq : 0 < Q := pow_pos data.pos _
    have hpow : w data i = w data a * Q^2 := by
      unfold Q w
      rw [← pow_mul, ← pow_add]
      congr 1
      omega
    have los : w data a * Q^2 ≤ ax (w data i) := hpow ▸ (bounds data i).1
    have his : ax (w data i) ≤ 2*(w data a * Q^2) := hpow ▸ (bounds data i).2
    constructor
    · intro hh
      by_contra hn
      have hgap : (4*Q)^2 ≤ (θ data i - θ data b)^2 := by
        rw [← sq_abs (θ data i - θ data b)]
        exact pow_le_pow_left₀ (by positivity) (far data hm hi hb hab ha hn) 2
      have hc := mul_le_mul_of_nonneg_left hgap ha'.le
      have hl := mul_le_mul_of_nonneg_right (bounds data a).1 (sq_nonneg Q)
      nlinarith only [his, hc, hl, (no hh).2, mul_pos ha' (sq_pos_of_pos hq)]
    · intro h
      apply yes
      · rcases ha.eq_or_lt with he | he
        · rw [he]
        · linarith [decrease data he]
      obtain ⟨p,_,hp⟩ := mem_image.mp h
      have hu : i < a+m^p := by
        rw [← hp]
        exact Nat.add_lt_add_left (Nat.mod_lt _ (pow_pos (by omega : 0 < m) p)) _
      have he : i ≡ b [MOD m^p] := by rw [← hp]; exact step_mod hab
      have hgap : (θ data i - θ data b)^2 ≤ (Q/64)^2 := by
        rw [← sq_abs (θ data i - θ data b)]
        exact pow_le_pow_left₀ (abs_nonneg _) (near data hm hi hb ha hu he) 2
      have hc := mul_le_mul_of_nonneg_left hgap ha'.le
      have hl := mul_le_mul_of_nonneg_right (bounds data a).2 (sq_nonneg Q)
      nlinarith only [los, hc, hl, mul_pos ha' (sq_pos_of_pos hq)]
  · constructor
    · intro hh
      exact False.elim (not_lt_of_ge (decrease data (lt_of_not_ge ha)).le (no hh).1)
    · intro h
      obtain ⟨p,_,hp⟩ := mem_image.mp h
      exact False.elim (ha (hp ▸ Nat.le_add_right a ((b-a) % m^p)))

private lemma trace (data : Mesh m d) (hm : 2 ≤ m) (hab : a ≤ b)
    (hb : b < m^d) (hi : i < m^d) :
    (ball (w data a) (θ data b)).contains (site data i) ↔ i ∈ path m d a b := by
  have hi' := (weight data i).1.trans_le (bounds data i).1
  have ha' := (weight data a).1.trans_le (bounds data a).1
  obtain ⟨yes,no⟩ := power hi' (weight data a).1 (by linarith [(weight data a).2])
    (angle data hb) (angle data hi)
  exact trace_power data hm hab hb hi yes (fun h => ⟨(no h).1, by linarith [(no h).2]⟩)

/-- 把位路径所需的强弱判据与具体曲线分开。坐标同时适用于所有地址对。 -/
theorem realize_power (m d : ℕ) (hm : 2 ≤ m)
    (F : ℝ → ℝ → ℝ → ℝ → Prop)
    (test : ∀ {x A t s : ℝ}, 0 < x → 0 < A → (0 ≤ s ∧ s ≤ 1/4) → (0 ≤ t ∧ t ≤ 1/4) →
      (x ≤ A → 4*A*(t-s)^2 < x → F A s x t) ∧
      (F A s x t → x < 2*A ∧ A*(t-s)^2 < 4*x)) :
    ∃ X Y : ℕ → ℝ, Function.Injective X ∧ (∀ i, 0 < X i) ∧
      (∀ i < m^d, 0 ≤ Y i ∧ Y i ≤ 1/4) ∧
      ∀ a b, a ≤ b → b < m^d → ∀ i < m^d, F (X a) (Y b) (X i) (Y i) ↔ i ∈ path m d a b := by
  let G := mesh m d
  have pos (i : ℕ) := (weight G i).1.trans_le (bounds G i).1
  refine ⟨fun i => ax (w G i), θ G, ?_,pos,fun _ h => angle G h,?_⟩
  · intro i j eq
    rcases lt_trichotomy i j with h | h | h
    · linarith [pos j,decrease G h]
    · exact h
    · linarith [pos i,decrease G h]
  intro a b hab hb i hi
  obtain ⟨y,n⟩ := test (pos i) (pos a) (angle G hb) (angle G hi)
  exact trace_power G hm hab hb hi y n

/-- A single injective sample realizes all address pairs, including carries. -/
theorem realize_paths (m d : ℕ) (hm : 2 ≤ m) :
    ∃ f : ℕ → ℝ × ℝ × ℝ, Function.Injective f ∧
      (∀ i < m^d, (f i).2.1^2+(f i).2.2^2 = 1) ∧
      ∀ a b, a ≤ b → b < m^d →
        ∃ B, ∀ i < m^d, commonUnits B (f i) ↔ i ∈ path m d a b := by
  let G := mesh m d
  refine ⟨site G, distinct G, fun i _ => circle (θ G i), ?_⟩
  intro a b hab hb
  exact ⟨⟨ball (w G a) (θ G b), rfl, origin _ (weight G a).1 (weight G a).2⟩,
      fun _ hi => trace G hm hab hb hi⟩

/-- The finite (d+1)-point lower bound, allowing arbitrary deletion from
the full m^d grid. In particular a full grid forces (m-1)^d points. -/
theorem digit_net (m d N : ℕ) (hm : 2 ≤ m) (hp : 0 < N) (hsize : N ≤ m^d) :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = N ∧
      (∀ z ∈ P, z.2.1^2+z.2.2^2 = 1) ∧
      ∀ S, StrongNetAtLeast commonUnits (((d:ℝ)+1)/N) P S →
        N + (m-1)^d ≤ S.card + m^d := by
  obtain ⟨f,hf,hcirc,hall⟩ := realize_paths m d hm
  let U := (range (m^d)).image f
  have hc : U.card = m^d := by
    unfold U
    rw [card_image_of_injective _ hf, card_range]
  obtain ⟨P,hP,hN⟩ := exists_subset_card_eq (show N ≤ U.card by omega)
  refine ⟨P,hN,?_,?_⟩
  · intro z hz
    obtain ⟨i,hi,rfl⟩ := mem_image.mp (hP hz)
    exact hcirc i (mem_range.mp hi)
  intro S net
  let T := (range (m^d)).filter fun i => f i ∈ P \ S
  have sub : P \ S ⊆ T.image f := by
    intro z hz
    obtain ⟨i,hi,rfl⟩ := mem_image.mp (hP (mem_sdiff.mp hz).1)
    exact mem_image.mpr ⟨i, mem_filter.mpr ⟨hi, hz⟩, rfl⟩
  have num : N - S.card ≤ T.card := by
    have h := (card_le_card sub).trans card_image_le
    rwa [card_sdiff_of_subset net.1,hN] at h
  by_contra! ht
  obtain ⟨a,b,hab,hb,hs,hc⟩ :=
    full_path hm (show T ⊆ range (m^d) from filter_subset _ _) (by omega)
  obtain ⟨B,hB⟩ := hall a b hab hb
  have ge : d+1 ≤ (P.filter (commonUnits B)).card := by
    rw [← hc, ← card_image_of_injective _ hf]
    apply card_le_card
    intro z hz
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hz
    obtain ⟨hlt,hmem⟩ := mem_filter.mp (hs hi)
    exact mem_filter.mpr ⟨(mem_sdiff.mp hmem).1, (hB i (mem_range.mp hlt)).mpr hi⟩
  have heavy : ((d:ℝ)+1)/N*P.card ≤ ((P.filter (commonUnits B)).card : ℝ) := by
    rw [hN, div_mul_cancel₀ _ (by positivity)]
    exact_mod_cast ge
  obtain ⟨z,hz,hz'⟩ := net.2 B heavy
  obtain ⟨i,hi,rfl⟩ := mem_image.mp (hP (net.1 hz))
  exact (mem_sdiff.mp (mem_filter.mp (hs ((hB i (mem_range.mp hi)).mp hz'))).2).2 hz

theorem thousand_four :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 1000 ∧
      ∀ S, StrongNetAtLeast commonUnits (4/1000) P S → 729 ≤ S.card := by
  obtain ⟨P,hP,_,hn⟩ := digit_net 10 3 1000 (by decide) (by decide) (by decide)
  refine ⟨P,hP,fun S hS => ?_⟩
  norm_num at hn hS
  have := hn S hS
  omega

end
end EpsNets3D.DigitPaths
