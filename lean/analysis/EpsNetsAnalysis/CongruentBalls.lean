/-
  A primal single-logarithmic lower bound using only open unit balls
  tangent to one line and containing one common witness. The quaternary
  tree uses the existing Pach--Tardos lemma. See research notes 49 and 51.
-/
module

public import EpsNetsAnalysis.DualBalls

@[expose] public section

namespace EpsNets3D.Congruent
noncomputable section
open Finset Real
open scoped Classical

/-! ## A prefix test with an adjustable contraction -/

private def addr (q : ℝ) : (n : ℕ) → (Fin n → Fin 4) → ℝ
  | 0, _ => 0
  | n+1, w => q * (((w 0).val : ℝ) + addr q n (fun j => w j.succ))

private theorem addr_bounds {q : ℝ} (hq : 0 < q) (hq' : q ≤ 1 / 64)
    (n : ℕ) (w : Fin n → Fin 4) :
    0 ≤ addr q n w ∧ addr q n w ≤ 4*q := by
  induction n with
  | zero => simp [addr, hq.le]
  | succ n ih =>
    rw [addr]
    obtain ⟨lo, hi⟩ := ih (fun j => w j.succ)
    have hd : ((w 0).val : ℝ) ≤ 3 := by
      exact_mod_cast (show (w 0).val ≤ 3 by omega)
    constructor
    · positivity
    · rw [mul_comm 4]
      exact mul_le_mul_of_nonneg_left (by linarith) hq.le

private def agrees {n k : ℕ} (h : k ≤ n) (w : Fin n → Fin 4) (u : Fin k → Fin 4) :=
  ∀ i : Fin k, w ⟨i.val, by omega⟩ = u i

private theorem prefix_close {q : ℝ} (hq : 0 < q) (hq' : q ≤ 1 / 64)
    {n k : ℕ} (h : k ≤ n) (w : Fin n → Fin 4) (u : Fin k → Fin 4)
    (hwu : agrees h w u) :
    |addr q n w - addr q k u| ≤ q^k * (4*q) := by
  induction k generalizing n with
  | zero =>
    simpa [addr, abs_of_nonneg (addr_bounds hq hq' n w).1] using
      (addr_bounds hq hq' n w).2
  | succ k ih =>
    cases n with
    | zero => omega
    | succ n =>
      have h0 : w 0 = u 0 := hwu 0
      have ht := ih (show k ≤ n by omega) (fun j => w j.succ) (fun j => u j.succ)
        (fun j => hwu j.succ)
      rw [addr, addr, h0, ← mul_sub, add_sub_add_left_eq_sub, abs_mul,
          abs_of_pos hq, pow_succ', mul_assoc]
      exact mul_le_mul_of_nonneg_left ht hq.le

private theorem prefix_far {q : ℝ} (hq : 0 < q) (hq' : q ≤ 1 / 64)
    {n k : ℕ} (h : k ≤ n) (w : Fin n → Fin 4) (u : Fin k → Fin 4)
    (hwu : ¬ agrees h w u) :
    q^k * (3/4) ≤ |addr q n w - addr q k u| := by
  induction k generalizing n with
  | zero => exact False.elim (hwu fun j => Fin.elim0 j)
  | succ k ih =>
    cases n with
    | zero => omega
    | succ n =>
      rw [addr, addr, ← mul_sub, abs_mul, abs_of_pos hq, pow_succ', mul_assoc]
      apply mul_le_mul_of_nonneg_left _ hq.le
      by_cases h0 : w 0 = u 0
      · rw [h0, add_sub_add_left_eq_sub]
        apply ih (show k ≤ n by omega)
        intro ht
        apply hwu
        intro j
        refine Fin.cases h0 (fun i => ht i) j
      · have hd : (w 0).val ≠ (u 0).val := fun he => h0 (Fin.ext he)
        obtain ⟨wlo, whi⟩ := addr_bounds hq hq' n (fun j => w j.succ)
        obtain ⟨ulo, uhi⟩ := addr_bounds hq hq' k (fun j => u j.succ)
        have hp := pow_le_one₀ hq.le (show q ≤ 1 by linarith) (n := k)
        rcases lt_or_gt_of_ne hd with hlt | hgt
        · have hstep : ((w 0).val : ℝ) + 1 ≤ ((u 0).val : ℝ) := by
            exact_mod_cast (show (w 0).val + 1 ≤ (u 0).val by omega)
          exact le_trans (by linarith) (neg_le_abs _)
        · have hstep : ((u 0).val : ℝ) + 1 ≤ ((w 0).val : ℝ) := by
            exact_mod_cast (show (u 0).val + 1 ≤ (w 0).val by omega)
          exact le_trans (by linarith) (le_abs_self _)

/-! ## The vertical address on the unit circle -/

private def rate : ℝ := 1/64

private theorem rate_pos : 0 < rate := by norm_num [rate]
private theorem rate_small : rate ≤ 1/64 := le_rfl

private def dot (u v : ℝ × ℝ) := u.1 * v.1 + u.2 * v.2

private theorem on_circle (a : ℝ) : dot (circR a) (circR a) = 1 := by
  have h : 0 < 1 + a^2 := by positivity
  simp only [dot, circR]
  field_simp
  ring

private theorem cosine_loss (a b : ℝ) :
    1 - dot (circR a) (circR b) =
      2*(a-b)^2 / ((1+a^2)*(1+b^2)) := by
  have ha : 0 < 1+a^2 := by positivity
  have hb : 0 < 1+b^2 := by positivity
  simp only [dot, circR]
  field_simp
  ring

private theorem cosine_bounds {n k : ℕ} (w : Fin n → Fin 4) (u : Fin k → Fin 4) :
    (addr rate n w - addr rate k u)^2 ≤
      1 - dot (circR (addr rate n w)) (circR (addr rate k u)) ∧
    1 - dot (circR (addr rate n w)) (circR (addr rate k u)) ≤
      2*(addr rate n w - addr rate k u)^2 := by
  obtain ⟨ha, ha'⟩ := addr_bounds rate_pos rate_small n w
  obtain ⟨hb, hb'⟩ := addr_bounds rate_pos rate_small k u
  rw [cosine_loss]
  set a := addr rate n w
  set b := addr rate k u
  have hb1 : 1 ≤ (1+a^2)*(1+b^2) := by
    nlinarith [sq_nonneg a, sq_nonneg b, mul_nonneg (sq_nonneg a) (sq_nonneg b)]
  have hb2 : (1+a^2)*(1+b^2) ≤ 2 := by
    have ha1 : 1+a^2 ≤ 5/4 := by nlinarith [show rate = 1/64 by rfl]
    have hb1' : 1+b^2 ≤ 5/4 := by nlinarith [show rate = 1/64 by rfl]
    have := mul_le_mul ha1 hb1' (by positivity) (by norm_num)
    linarith
  have hp : 0 < (1+a^2)*(1+b^2) := by positivity
  constructor
  · rw [le_div_iff₀ hp, mul_comm _ (_*_)]
    exact mul_le_mul_of_nonneg_right hb2 (sq_nonneg _)
  · rw [div_le_iff₀ hp]
    exact le_mul_of_one_le_right (by positivity) hb1

private theorem vertical_test {n k : ℕ} (h : k ≤ n) (w : Fin n → Fin 4) (u : Fin k → Fin 4) :
    let D := 1 - dot (circR (addr rate n w)) (circR (addr rate k u))
    0 ≤ D ∧ (agrees h w u → D ≤ (rate^k)^2 / 32) ∧
      (¬ agrees h w u → 9*(rate^k)^2 / 16 ≤ D) := by
  obtain ⟨lo, hi⟩ := cosine_bounds w u
  have hq := rate_pos
  refine ⟨(sq_nonneg _).trans lo, ?_, ?_⟩
  · intro hwu
    have hm := prefix_close rate_pos rate_small h w u hwu
    have hb := pow_le_pow_left₀ (abs_nonneg _) hm 2
    rw [sq_abs] at hb
    have hsmall : 4*rate = 1/16 := by norm_num [rate]
    rw [hsmall] at hb
    linarith [sq_nonneg (rate^k)]
  · intro hwu
    have hm := prefix_far rate_pos rate_small h w u hwu
    have hb := pow_le_pow_left₀ (by positivity) hm 2
    rw [sq_abs] at hb
    linarith

/-! ## A much finer horizontal code and the distance estimate -/

private def fine (n : ℕ) : ℝ := (rate^n)^2/256

private theorem fine_bounds {n k : ℕ} (h : k ≤ n) :
    0 < fine n ∧ fine n ≤ (rate^k)^2 / 256 ∧ fine n ≤ 1 / 256 := by
  have hp := rate_pos
  have hq : rate ≤ 1 := by norm_num [rate]
  have hle := pow_le_pow_of_le_one hp.le hq h
  have h1 : (rate^n)^2 ≤ 1 := pow_le_one₀ (by positivity) (pow_le_one₀ hp.le hq)
  unfold fine
  refine ⟨by positivity, ?_, by linarith⟩
  gcongr

private theorem horizontal_test {n k l : ℕ} (h : k ≤ n) (hl : l ≤ n)
    (w : Fin n → Fin 4) (u : Fin k → Fin 4) :
    let T := fine n
    let θ := (T^2)^k*T
    let x := (addr (T^2) n w - addr (T^2) k u)/θ
    0 < θ ∧ θ ≤ (rate^l)^2 / 256 ∧
    (agrees h w u → |x| ≤ (rate^l)^2 / 64) ∧ (¬ agrees h w u → 3 ≤ |x|) := by
  dsimp only
  obtain ⟨hpos, hle, hmax⟩ := fine_bounds hl
  have hq : (fine n)^2 ≤ 1/64 := by nlinarith
  have h0 : 0 < (fine n)^2 := by positivity
  have hθ : 0 < ((fine n)^2)^k * fine n := by positivity
  refine ⟨hθ, ?_, ?_, ?_⟩
  · apply le_trans _ hle
    exact mul_le_of_le_one_left hpos.le (pow_le_one₀ h0.le (by linarith))
  · intro hw
    rw [abs_div, abs_of_pos hθ, div_le_iff₀ hθ]
    apply (prefix_close h0 hq h w u hw).trans
    calc
      _ = (4*fine n)*(((fine n)^2)^k*fine n) := by ring
      _ ≤ _ := mul_le_mul_of_nonneg_right (by linarith) hθ.le
  · intro hw
    rw [abs_div, abs_of_pos hθ, le_div_iff₀ hθ]
    apply le_trans _ (prefix_far h0 hq h w u hw)
    rw [← mul_assoc, mul_comm 3, mul_assoc]
    exact mul_le_mul_of_nonneg_left (by linarith) (by positivity)

private theorem sign_test {P Q : Prop} {s θ x D : ℝ}
    (hs' : s ≤ 1) (ht : 0 < θ) (ht' : θ ≤ s/256)
    (hnear : P → |x| ≤ s/64) (hfar : ¬P → 3 ≤ |x|)
    (hD : 0 ≤ D) (hmatch : Q → D ≤ s/32) (hmiss : ¬Q → 9*s/16 ≤ D) :
    0 < 1 - D - (1-s/4-x)^2 - θ^2/4 ↔ P ∧ Q := by
  constructor
  · intro h
    have hp : P := by
      by_contra hf
      rcases le_abs.mp (hfar hf) with h' | h'
      · have he : 1-s/4-x ≤ -2 := by linarith
        nlinarith [sq_nonneg (1-s/4-x+2), sq_nonneg θ]
      · have he : 2 ≤ 1-s/4-x := by linarith
        nlinarith [sq_nonneg (1-s/4-x-2), sq_nonneg θ]
    refine ⟨hp, ?_⟩
    by_contra hf
    have hu := (abs_le.mp (hnear hp)).2
    nlinarith [hmiss hf, sq_nonneg (s/4+x), sq_nonneg θ]
  · rintro ⟨hp, hq⟩
    obtain ⟨lo, hi⟩ := abs_le.mp (hnear hp)
    have hl : 0 ≤ 1-s/4-x := by linarith
    have hu : 1-s/4-x ≤ 1 := by linarith
    have ht1 : θ ≤ 1 := by linarith
    nlinarith [hmatch hq, mul_le_of_le_one_right hl hu, mul_le_of_le_one_right ht.le ht1]

/-- Only translations of the open unit ball tangent to the first coordinate
axis and containing the point (0,1,0) are allowed in the lower bound. -/
def tangentUnit (B : ContinuousBall3 ℝ) : Prop :=
  B.rSq = 1 ∧ B.cy^2 + B.cz^2 = 1 ∧ B.contains (0, 1, 0)

def unitRanges (B : {B : ContinuousBall3 ℝ // tangentUnit B}) : ℝ × ℝ × ℝ → Prop :=
  B.val.contains

private def testBall {n : ℕ} (wx wy : Fin n → Fin 4) : ContinuousBall3 ℝ :=
  let v := circR (addr rate n wy)
  ⟨addr ((fine n)^2) n wx, v.1, v.2, 1, by norm_num⟩

private theorem permitted {n : ℕ} (wx wy : Fin n → Fin 4) : tangentUnit (testBall wx wy) := by
  obtain ⟨hp, _, hm⟩ := fine_bounds (le_refl n)
  have ht : (fine n)^2 ≤ 1/64 := by nlinarith
  obtain ⟨hx, hx'⟩ := addr_bounds (sq_pos_of_pos hp) ht n wx
  obtain ⟨hy, hy'⟩ := addr_bounds rate_pos rate_small n wy
  let a := addr rate n wy
  let b := addr ((fine n)^2) n wx
  have ha : a^2 ≤ 1/16 := by
    change a ≤ 4*rate at hy'
    change 0 ≤ a at hy
    nlinarith [rate_small]
  have hb : b^2 ≤ 1/16 := by
    change 0 ≤ b at hx
    change b ≤ 4*(fine n)^2 at hx'
    nlinarith
  have hc : 3/4 < (circR a).1 := by
    change 3/4 < (1-a^2)/(1+a^2)
    rw [lt_div_iff₀ (by positivity)]
    linarith
  have hu : (circR a).1 ^ 2 + (circR a).2 ^ 2 = 1 := by
    simpa only [dot, sq] using on_circle a
  refine ⟨rfl, hu, ?_⟩
  change (0-b)*(0-b)+(1-(circR a).1)*(1-(circR a).1)+
    (0-(circR a).2)*(0-(circR a).2) < 1
  nlinarith

private def site {m : ℕ} (v : DualNode m) : ℝ × ℝ × ℝ :=
  let n := m+1
  let k := v.1.val
  let l := n-k
  let q := (fine n)^2
  let θ := q^k * fine n
  let u := circR (addr rate l (nodeV v.1 v.2))
  (addr q k (nodeU v.1 v.2) + θ*(1-(rate^l)^2/4),
     θ^2/2*u.1, θ^2/2*u.2)

private theorem power_identity (A C s θ : ℝ) (ht : 0 < θ) (u v : ℝ × ℝ)
    (hu : dot u u = 1) (hv : dot v v = 1) :
    1 - ((A+θ*(1-s/4)-C)*(A+θ*(1-s/4)-C) +
      (θ^2/2*u.1-v.1)*(θ^2/2*u.1-v.1) +
      (θ^2/2*u.2-v.2)*(θ^2/2*u.2-v.2)) =
    θ^2 * (1 - (1-dot v u) - (1-s/4-(C-A)/θ)^2 - θ^2/4) := by
  have he : θ*(1-s/4-(C-A)/θ) = A+θ*(1-s/4)-C := by
    field_simp
    ring
  unfold dot at *
  have hs := congrArg (fun x : ℝ => x^2) he
  rw [mul_pow] at hs
  linarith only [hs, congrArg (fun x : ℝ => θ^4*x/4) hu, hv]

private theorem test_iff {m : ℕ} (nd : DualNode m) (wx wy : Fin (m+1) → Fin 4) :
    (testBall wx wy).contains (site nd) ↔ nodeCovers nd wx wy := by
  let n := m+1
  let k := nd.1.val
  let l := n-k
  have hk : k ≤ n := by dsimp [k, n]; omega
  have hl : l ≤ n := Nat.sub_le _ _
  let q := (fine n)^2
  let θ := q^k*fine n
  let A := addr q k (nodeU nd.1 nd.2)
  let C := addr q n wx
  let s := (rate^l)^2
  let u := circR (addr rate l (nodeV nd.1 nd.2))
  let v := circR (addr rate n wy)
  obtain ⟨ht, ht', hnear, hfar⟩ := horizontal_test hk hl wx (nodeU nd.1 nd.2)
  obtain ⟨hD, hmatch, hmiss⟩ := vertical_test hl wy (nodeV nd.1 nd.2)
  have hs' : s ≤ 1 := by
    have hp := rate_pos
    exact pow_le_one₀ (by positivity) (pow_le_one₀ hp.le (by norm_num [rate]))
  change (A+θ*(1-s/4)-C)*(A+θ*(1-s/4)-C) +
    (θ^2/2*u.1-v.1)*(θ^2/2*u.1-v.1) +
    (θ^2/2*u.2-v.2)*(θ^2/2*u.2-v.2) < 1 ↔ _
  rw [← sub_pos, power_identity A C s θ ht u v (on_circle _) (on_circle _),
      mul_pos_iff_of_pos_left (sq_pos_of_pos ht)]
  exact sign_test hs' ht ht' hnear hfar hD hmatch hmiss

private theorem site_injective (m : ℕ) : Function.Injective (site (m := m)) := by
  intro v w h
  apply dualNode_trace_injective
  intro a b
  rw [← test_iff, ← test_iff, h]

/-! ## Transferring the project tree lemma to sets of sites -/

private def sample (m : ℕ) : Finset (ℝ × ℝ × ℝ) :=
  (univ : Finset (DualNode m)).image site

private theorem sample_card (m : ℕ) : (sample m).card = (m+2)*4^m := by
  unfold sample
  rw [card_image_of_injective _ (site_injective m), card_univ, Fintype.card_prod,
      Fintype.card_fin, Fintype.card_pi]
  simp

private theorem net_half (m : ℕ) {ε : ℝ} (hε : ε * (4:ℝ)^m ≤ 1/3)
    {S : Finset (ℝ × ℝ × ℝ)} (hS : StrongNet unitRanges ε (sample m) S) :
    (sample m).card ≤ 2*S.card := by
  classical
  let r := (m+2)/3 + 1
  have hr : 3*(r-1) ≤ m+2 := by dsimp [r]; omega
  have hr' : m+2 < 3*r := by dsimp [r]; omega
  have heavy : ε * ((sample m).card : ℝ) < (r : ℝ) := by
    have h0 : (m:ℝ)+2 < 3*(r:ℝ) := by exact_mod_cast hr'
    rw [sample_card]
    push_cast
    linarith [mul_le_mul_of_nonneg_left hε (show (0:ℝ) ≤ (m:ℝ)+2 by positivity)]
  let I := (univ : Finset (DualNode m)).filter (fun v => site v ∉ S)
  have image : I.image site = sample m \ S := by
    ext p
    constructor
    · intro hp
      obtain ⟨v, hv, rfl⟩ := mem_image.mp hp
      exact mem_sdiff.mpr ⟨mem_image.mpr ⟨v, mem_univ _, rfl⟩, (mem_filter.mp hv).2⟩
    · intro hp
      obtain ⟨hmem, hnot⟩ := mem_sdiff.mp hp
      obtain ⟨v, hv, rfl⟩ := mem_image.mp hmem
      exact mem_image.mpr ⟨v, mem_filter.mpr ⟨hv, hnot⟩, rfl⟩
  have hcard : I.card + S.card = (sample m).card := by
    rw [← card_image_of_injective I (site_injective m), image,
        card_sdiff_of_subset hS.1]
    exact Nat.sub_add_cancel (card_le_card hS.1)
  by_contra! hbad
  have hlarge : 3*(r-1)*4^m < 2*I.card := by
    have hmul := Nat.mul_le_mul_right (4^m) hr
    rw [← sample_card] at hmul
    omega
  obtain ⟨wx, wy, hcount, hsub⟩ :=
    pach_tardos_lemma_2_1 m r (by dsimp [r]; omega) I hlarge
  let B : {B : ContinuousBall3 ℝ // tangentUnit B} :=
    ⟨testBall wx wy, permitted wx wy⟩
  have hc : r ≤ ((sample m).filter (unitRanges B)).card := by
    apply hcount.trans
    rw [← card_image_of_injective _ (site_injective m)]
    apply card_le_card
    intro p hp
    obtain ⟨v, hv, rfl⟩ := mem_image.mp hp
    exact mem_filter.mpr ⟨mem_image.mpr ⟨v, mem_univ _, rfl⟩,
      (test_iff v wx wy).mpr (mem_filter.mp hv).2⟩
  have hd : (r : ℝ) ≤ (((sample m).filter (unitRanges B)).card : ℝ) := by
    exact_mod_cast hc
  obtain ⟨p, hp, hh⟩ := hS.2 B (heavy.trans_le hd)
  obtain ⟨v, _, rfl⟩ := mem_image.mp (hS.1 hp)
  have hv := hsub (mem_filter.mpr ⟨mem_univ v, (test_iff v wx wy).mp hh⟩)
  exact (mem_filter.mp hv).2 hp

/-- A uniform real-threshold lower bound, using the strict convention.
The sample may depend on ε. All query balls have radius exactly one and
are tangent to the first coordinate axis. -/
theorem tangent_unit_lower_bound_strict (ε : ℝ) (hε : 0 < ε) (hmax : ε ≤ 1/3) :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.Nonempty ∧
      ∀ S, StrongNet unitRanges ε P S → log (1/ε)/48 ≤ ε*(S.card : ℝ) := by
  have hx : 1 ≤ 1/(3*ε) := by
    rw [le_div_iff₀ (by positivity)]
    linarith
  obtain ⟨m, hm, hm'⟩ := exists_nat_pow_near hx (show (1:ℝ) < 4 by norm_num)
  have hlo : ε*(4:ℝ)^m ≤ 1/3 := by
    rw [le_div_iff₀ (by positivity)] at hm
    linarith
  have hhi : 1 < 12*ε*(4:ℝ)^m := by
    rw [div_lt_iff₀ (by positivity), pow_succ] at hm'
    linarith
  have hlog : log (1/ε) ≤ 2*((m:ℝ)+2) := by
    have hpow : 1/ε ≤ (4:ℝ)^(m+2) := by
      rw [div_le_iff₀ hε, pow_add]
      linarith [show 0 < ε*(4:ℝ)^m by positivity]
    have h4 : log (4:ℝ) ≤ 2 := by
      rw [show (4:ℝ) = 2^2 by norm_num, Real.log_pow]
      push_cast
      linarith [Real.log_le_sub_one_of_pos (show (0:ℝ) < 2 by norm_num)]
    apply (Real.log_le_log (by positivity) hpow).trans
    rw [Real.log_pow]
    push_cast
    rw [mul_comm (2:ℝ)]
    exact mul_le_mul_of_nonneg_left h4 (by positivity)
  refine ⟨sample m, card_pos.mp (by rw [sample_card]; positivity), ?_⟩
  intro S hS
  have hn := net_half m hlo hS
  rw [sample_card] at hn
  have hn' : ((m:ℝ)+2)*4^m ≤ 2*(S.card:ℝ) := by exact_mod_cast hn
  linarith [mul_le_mul_of_nonneg_left hn' hε.le,
    mul_le_mul_of_nonneg_left hhi.le (show (0:ℝ) ≤ (m:ℝ)+2 by positivity)]

/-- The usual non-strict threshold has the same lower bound. -/
theorem tangent_unit_lower_bound (ε : ℝ) (hε : 0 < ε) (hmax : ε ≤ 1/3) :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.Nonempty ∧
      ∀ S, StrongNetAtLeast unitRanges ε P S → log (1/ε)/48 ≤ ε*(S.card : ℝ) := by
  obtain ⟨P, hP, h⟩ := tangent_unit_lower_bound_strict ε hε hmax
  exact ⟨P, hP, fun S hS => h S hS.toStrict⟩

end
end EpsNets3D.Congruent
