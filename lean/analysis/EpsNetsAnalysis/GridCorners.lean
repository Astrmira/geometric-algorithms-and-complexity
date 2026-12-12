/-
  Cooper–Mubayi grid corners as exact unit-ball traces (note 77).
  The axial coordinate separates the ordered grid. The circular coordinate
  singles out a column and then one later point of that column.
-/
module
public import EpsNetsAnalysis.DualBalls

@[expose] public section
namespace EpsNets3D.GridCorners
noncomputable section
open Finset
open scoped Classical

private def ax (w : ℝ) := (circR w).2
private def radial (u : ℝ) := 2*u^2/(1+u^2)

private def ball (u s : ℝ) : ContinuousBall3 ℝ :=
  ⟨ax u, radial u*(circR s).1, radial u*(circR s).2, 1, by norm_num⟩

private lemma axis_bounds {w : ℝ} (hw : 0 < w) (hl : w ≤ 1) :
    w ≤ ax w ∧ ax w ≤ 2*w := by
  have h : 0 < 1+w^2 := by positivity
  simp only [ax, circR, le_div_iff₀ h, div_le_iff₀ h]
  constructor
  · nlinarith [mul_le_mul_of_nonneg_left (show w^2 ≤ 1 by nlinarith) hw.le]
  · nlinarith [show 0 ≤ w^3 by positivity]

private lemma circle (z : ℝ) : (circR z).1^2 + (circR z).2^2 = 1 := by
  have h : 0 < 1+z^2 := by positivity
  simp only [circR]
  field_simp
  ring

private lemma ang {s t : ℝ} (hs : 0 ≤ s ∧ s ≤ 1/4) (ht : 0 ≤ t ∧ t ≤ 1/4) :
    let L := 1 - ((circR s).1*(circR t).1 + (circR s).2*(circR t).2)
    (t-s)^2 ≤ L ∧ L ≤ 2*(t-s)^2 := by
  have a : 0 < 1+s^2 := by positivity
  have b : 0 < 1+t^2 := by positivity
  have e : 1 - ((circR s).1*(circR t).1 + (circR s).2*(circR t).2) =
      2*(t-s)^2/((1+s^2)*(1+t^2)) := by
    simp only [circR]
    field_simp
    ring
  have h₁ : 1 ≤ (1+s^2)*(1+t^2) := by nlinarith [sq_nonneg (s*t)]
  have h₂ : (1+s^2)*(1+t^2) ≤ 2 := by
    have a' : s^2 ≤ 1/16 := by nlinarith [hs.1, hs.2]
    have b' : t^2 ≤ 1/16 := by nlinarith [ht.1, ht.2]
    nlinarith [mul_nonneg (sub_nonneg.mpr a') (sub_nonneg.mpr b')]
  dsimp only
  rw [e, le_div_iff₀ (mul_pos a b), div_le_iff₀ (mul_pos a b)]
  constructor
  · nlinarith [mul_le_mul_of_nonneg_left h₂ (sq_nonneg (t-s))]
  · nlinarith [mul_le_mul_of_nonneg_left h₁ (sq_nonneg (t-s))]

private lemma radial_id (u : ℝ) :
    (ax u)^2 + radial u ^ 2 = 2 * radial u ∧
    2 * radial u = (1+u^2) * (ax u)^2 := by
  have h : 0 < 1+u^2 := by positivity
  simp only [radial, ax, circR]
  constructor <;> field_simp

private lemma power {x u s t : ℝ} (hx : 0 < x) (hu : 0 < u) (hu' : u ≤ 1)
    (hs : 0 ≤ s ∧ s ≤ 1/4) (ht : 0 ≤ t ∧ t ≤ 1/4) :
    let A := ax u
    let hit := (ball u s).contains (x, circR t)
    (x ≤ A → 4*A*(t-s)^2 < x → hit) ∧
    (hit → x < 2*A ∧ A*(t-s)^2 < 2*x) := by
  let A := ax u
  let r := radial u
  let L := 1 - ((circR s).1*(circR t).1 + (circR s).2*(circR t).2)
  have hA : 0 < A := hu.trans_le (axis_bounds hu hu').1
  have hr : 0 < r := by unfold r radial; positivity
  have hr' : A^2 ≤ 2*r := by nlinarith [(radial_id u).1, sq_nonneg (radial u)]
  have hr'' : 2*r ≤ 2*A^2 := by
    rw [show 2*r = (1+u^2)*A^2 from (radial_id u).2]
    exact mul_le_mul_of_nonneg_right (by nlinarith) (sq_nonneg _)
  have hlo : A^2*(t-s)^2 ≤ 2*r*L :=
    mul_le_mul hr' (ang hs ht).1 (sq_nonneg _) (by positivity)
  have hhi : 2*r*L ≤ 2*A^2*(2*(t-s)^2) :=
    mul_le_mul hr'' (ang hs ht).2 ((sq_nonneg _).trans (ang hs ht).1) (by positivity)
  have he : (ball u s).contains (x, circR t) ↔ x^2 + 2*r*L < 2*x*A := by
    change (x-A)*(x-A) +
      ((circR t).1-r*(circR s).1)*((circR t).1-r*(circR s).1) +
      ((circR t).2-r*(circR s).2)*((circR t).2-r*(circR s).2) < 1 ↔ _
    unfold L
    have h : A^2 + r^2 = 2*r := (radial_id u).1
    constructor <;> intro t' <;>
      nlinarith only [h, t', circle t, congrArg (r^2 * ·) (circle s)]
  dsimp only
  rw [he]
  constructor
  · intro ha hb
    nlinarith only [mul_le_mul_of_nonneg_left ha hx.le, hhi,
      mul_lt_mul_of_pos_left hb hA]
  · intro hb
    constructor
    · apply lt_of_mul_lt_mul_left _ hx.le
      nlinarith only [hb, hlo, mul_nonneg (sq_nonneg A) (sq_nonneg (t-s))]
    · apply lt_of_mul_lt_mul_left _ hA.le
      nlinarith only [hb, hlo, sq_nonneg x]

private abbrev Grid (m n : ℕ) := Fin m × Fin n

private structure Scale (m n : ℕ) where
  h : ℝ
  pos : 0 < h
  small : h ≤ 1/8
  row : ∀ i : Fin m, i.val*h ≤ 1/8
  col : ∀ j : Fin n, j.val*h ≤ 1/8

variable {m n : ℕ}

private def chooseScale (m n : ℕ) : Scale m n where
  h := 1/(8*((m : ℝ)+n+1))
  pos := by positivity
  small := by rw [div_le_div_iff₀ (by positivity) (by positivity)]; linarith
  row i := by
    have a : (i.val : ℝ) < m := by exact_mod_cast i.isLt
    rw [← mul_div_assoc, div_le_div_iff₀ (by positivity) (by positivity)]
    linarith
  col j := by
    have a : (j.val : ℝ) < n := by exact_mod_cast j.isLt
    rw [← mul_div_assoc, div_le_div_iff₀ (by positivity) (by positivity)]
    linarith

private def index (p : Grid m n) := 4*n*p.1.val + (n-p.2.val)
private def q (S : Scale m n) := S.h^2/64
private def w (S : Scale m n) (p : Grid m n) := q S ^ index p
private def t (S : Scale m n) (p : Grid m n) :=
  p.2.val*S.h + (p.1.val*S.h)*(q S)^n

private lemma q_bounds (S : Scale m n) :
    0 < q S ∧ q S ≤ 1/64 ∧ q S ≤ S.h := by
  unfold q
  have hp := S.pos
  refine ⟨by positivity, ?_, ?_⟩ <;> nlinarith [S.small]

private lemma k_bounds (S : Scale m n) (j : Fin n) :
    0 < (q S)^n ∧ (q S)^n ≤ q S := by
  obtain ⟨hp, hs, _⟩ := q_bounds S
  refine ⟨by positivity, ?_⟩
  simpa using pow_le_pow_of_le_one hp.le (by linarith : q S ≤ 1)
    (show 1 ≤ n from Nat.zero_lt_of_lt j.isLt)

private lemma w_bounds (S : Scale m n) (p : Grid m n) :
    0 < w S p ∧ w S p ≤ 1/64 := by
  obtain ⟨hp, hs, _⟩ := q_bounds S
  refine ⟨pow_pos hp _, le_trans ?_ hs⟩
  simpa only [pow_one, w] using pow_le_pow_of_le_one hp.le (by linarith : q S ≤ 1)
    (show 1 ≤ index p by unfold index; omega)

private lemma ax_bounds (S : Scale m n) (p : Grid m n) :
    w S p ≤ ax (w S p) ∧ ax (w S p) ≤ 2*w S p :=
  axis_bounds (w_bounds S p).1 (by linarith [(w_bounds S p).2])

private lemma ax_pos (S : Scale m n) (p : Grid m n) : 0 < ax (w S p) :=
  (w_bounds S p).1.trans_le (ax_bounds S p).1

private lemma attenuate (S : Scale m n) {p r : Grid m n} {l : ℕ}
    (hle : index r + l ≤ index p) :
    ax (w S p) ≤ 2 * (q S)^l * ax (w S r) := by
  obtain ⟨hp, hs, _⟩ := q_bounds S
  have h : w S p ≤ (q S)^l * w S r := by
    unfold w
    rw [← pow_add, add_comm l]
    exact pow_le_pow_of_le_one hp.le (by linarith) hle
  apply (ax_bounds S p).2.trans
  rw [mul_assoc]
  gcongr
  exact h.trans (mul_le_mul_of_nonneg_left (ax_bounds S r).1 (by positivity))

private lemma row_step {p r : Grid m n} (h : r.1 < p.1) :
    index r + (3*n+1) ≤ index p := by
  have hi := Nat.mul_le_mul_left (4*n) (show r.1.val+1 ≤ p.1.val by omega)
  rw [Nat.mul_add, Nat.mul_one] at hi
  unfold index
  omega

private lemma earlier (S : Scale m n) {p r : Grid m n}
    (h : index r < index p) : ax (w S p) < ax (w S r) / 2 := by
  have ha := attenuate S (p := p) (r := r) (l := 1) h
  rw [pow_one] at ha
  nlinarith [(q_bounds S).2.1, ax_pos S r]

private lemma t_bounds (S : Scale m n) (p : Grid m n) :
    0 ≤ t S p ∧ t S p ≤ 1/4 := by
  obtain ⟨hp, hk⟩ := k_bounds S p.2
  have hh := S.pos
  have hu : (q S)^n ≤ 1 := by linarith [(q_bounds S).2.1]
  unfold t
  constructor
  · positivity
  · nlinarith [S.col p.2, S.row p.1, show 0 ≤ (p.1.val:ℝ)*S.h by positivity]

private lemma t_step (S : Scale m n) {p r : Grid m n} (h : r.2 < p.2) :
    S.h/2 ≤ t S p - t S r := by
  have hi : (r.2.val:ℝ) + 1 ≤ p.2.val := by
    exact_mod_cast (show r.2.val + 1 ≤ p.2.val by omega)
  obtain ⟨hp, hk⟩ := k_bounds S r.2
  have hh := S.pos
  unfold t
  linarith [mul_le_mul_of_nonneg_right hi hh.le, (q_bounds S).2.2,
    mul_le_mul_of_nonneg_right (S.row r.1) hp.le,
    show 0 ≤ (p.1.val:ℝ)*S.h*(q S)^n by positivity]

private lemma t_gap (S : Scale m n) {p r : Grid m n} (h : p.2 ≠ r.2) :
    8*q S < (t S p - t S r)^2 := by
  unfold q
  rcases lt_or_gt_of_ne h with hl | hr
  · nlinarith [S.pos, t_step S hl, sq_nonneg (t S r - t S p - S.h/2)]
  · nlinarith [S.pos, t_step S hr, sq_nonneg (t S p - t S r - S.h/2)]

private lemma t_row (S : Scale m n) {i d : Fin m} (b : Fin n) (h : i < d) :
    S.h*(q S)^n ≤ t S (d,b) - t S (i,b) ∧
    t S (d,b) - t S (i,b) ≤ (q S)^n/8 := by
  have hi : (i.val:ℝ) + 1 ≤ d.val := by
    exact_mod_cast (show i.val + 1 ≤ d.val by omega)
  have hp := (k_bounds S b).1
  have hh := S.pos
  simp only [t]
  constructor
  · linarith [mul_le_mul_of_nonneg_right hi (show 0 ≤ S.h*(q S)^n by positivity)]
  · linarith [mul_le_mul_of_nonneg_right (S.row d) hp.le,
      show 0 ≤ (i.val:ℝ)*S.h*(q S)^n by positivity]

private lemma subtract_sq (x y : ℝ) : (x-y)^2 = (y-x)^2 := by ring

private lemma t_late (S : Scale m n) {i d : Fin m} (b : Fin n) (h : i ≠ d) :
    4*(q S)^(3*n+1) < (t S (i,b) - t S (d,b))^2 := by
  obtain ⟨hp, hk⟩ := k_bounds S b
  have hq := (q_bounds S).1
  have hh := S.pos
  calc
    4*(q S)^(3*n+1) = 4*q S*((q S)^n)^3 := by rw [pow_succ, Nat.mul_comm 3, pow_mul]; ring
    _ ≤ 4*q S*((q S)^n)^2 := by
      exact mul_le_mul_of_nonneg_left (pow_le_pow_of_le_one hp.le
        (by linarith [(q_bounds S).2.1]) (show 2 ≤ (3:ℕ) by decide)) (by positivity)
    _ < (S.h * (q S)^n)^2 := by
      rw [mul_pow]
      exact mul_lt_mul_of_pos_right (by unfold q; nlinarith) (sq_pos_of_pos hp)
    _ ≤ _ := by
      rcases lt_or_gt_of_ne h with ha | ha
      · rw [subtract_sq (t S (i,b))]
        exact pow_le_pow_left₀ (by positivity) (t_row S b ha).1 _
      · exact pow_le_pow_left₀ (by positivity) (t_row S b ha).1 _

private def site (S : Scale m n) (p : Grid m n) : ℝ × ℝ × ℝ :=
  (ax (w S p), circR (t S p))

private lemma exact_trace (S : Scale m n)
    {a d : Fin m} {b c : Fin n} (had : a < d) (hbc : b < c) (p : Grid m n) :
    (ball (w S (a,c)) (t S (d,b))).contains (site S p) ↔
    p = (a,b) ∨ p = (a,c) ∨ p = (d,b) := by
  obtain ⟨hpos, hsm⟩ := w_bounds S (a,c)
  obtain ⟨yes, no⟩ := power (ax_pos S p) hpos (by linarith)
    (t_bounds S (d,b)) (t_bounds S p)
  have hA := ax_pos S (a,c)
  constructor
  · intro h
    obtain ⟨hh, hg⟩ := no h
    rcases lt_trichotomy (index p) (index (a,c)) with lt | eq | gt
    · linarith [earlier S lt]
    · right; left
      rcases lt_trichotomy p.1 a with h₁ | h₁ | h₁
      · have h₂ := row_step (p := (a,c)) (r := p) h₁
        omega
      · apply Prod.ext h₁
        unfold index at eq
        rw [h₁] at eq
        simp only at eq ⊢
        omega
      · have h₂ := row_step (p := p) (r := (a,c)) h₁
        omega
    · have hb : p.2 = b := by
        by_contra hne
        have hl := attenuate S (r := (a,c)) (p := p) (l := 1) gt
        rw [pow_one] at hl
        have hgap := mul_lt_mul_of_pos_left (t_gap S (p := p) (r := (d,b)) hne) hA
        nlinarith only [hgap, hl, hg, ax_pos S p]
      by_cases ha : p.1 = a
      · exact .inl (Prod.ext ha hb)
      have hi : a < p.1 := by
        by_contra! h₁
        have h₂ := row_step (p := (a,c)) (r := p) (lt_of_le_of_ne h₁ ha)
        omega
      right; right
      apply Prod.ext _ hb
      by_contra hd
      have hl := attenuate S (row_step (p := p) (r := (a,c)) hi)
      have hgap := mul_lt_mul_of_pos_left (t_late S b hd) hA
      rw [show (p.1,b) = p from Prod.ext rfl hb.symm] at hgap
      nlinarith only [hgap, hl, hg]
  · intro h
    apply yes
    · rcases h with rfl | rfl | rfl
      · have hi : index (a,c) < index (a,b) := by simp only [index]; omega
        linarith [earlier S hi]
      · exact le_rfl
      · have hi := row_step (p := (d,b)) (r := (a,c)) had
        linarith [earlier S (p := (d,b)) (r := (a,c)) (by omega)]
    · rcases h with rfl | rfl | rfl
      · obtain ⟨hk, hq⟩ := k_bounds S b
        have hscale : (q S)^n * w S (a,c) ≤ w S (a,b) := by
          unfold w
          rw [← pow_add]
          exact pow_le_pow_of_le_one (q_bounds S).1.le (by linarith [(q_bounds S).2.1])
            (by simp only [index]; omega)
        have hθ : (t S (a,b)-t S (d,b))^2 < (q S)^n / 8 := by
          have h₁ := t_row S b had
          have h₂ : 0 ≤ t S (d,b) - t S (a,b) :=
            (mul_nonneg S.pos.le hk.le).trans h₁.1
          rw [subtract_sq]
          nlinarith [h₁.2, (q_bounds S).2.1]
        have h₁ := mul_lt_mul_of_pos_left hθ hA
        nlinarith only [h₁, hscale, (ax_bounds S (a,b)).1,
          mul_le_mul_of_nonneg_left (ax_bounds S (a,c)).2 hk.le, mul_pos hk hA]
      · have h₁ := t_bounds S (a,c)
        have h₂ := t_bounds S (d,b)
        have h₃ : (t S (a,c)-t S (d,b))^2 ≤ 1/16 := by
          linarith [mul_nonneg (by linarith [h₁.1,h₂.2] : 0 ≤ 1/4+t S (a,c)-t S (d,b))
              (by linarith [h₂.1,h₁.2] : 0 ≤ 1/4-t S (a,c)+t S (d,b))]
        nlinarith [mul_le_mul_of_nonneg_left h₃ hA.le]
      · simpa using ax_pos S (d,b)

private lemma site_injective (S : Scale m n) : Function.Injective (site S) := by
  intro p r he
  have hx : ax (w S p) = ax (w S r) := congrArg Prod.fst he
  have heq : index p = index r := by
    rcases lt_trichotomy (index p) (index r) with h | h | h
    · linarith [earlier S h, ax_pos S p]
    · exact h
    · linarith [earlier S h, ax_pos S r]
  have h₁ : p.1 = r.1 := by
    rcases lt_trichotomy p.1 r.1 with h | h | h
    · have := row_step (p := r) (r := p) h
      omega
    · exact h
    · have := row_step (p := p) (r := r) h
      omega
  apply Prod.ext h₁
  unfold index at heq
  rw [h₁] at heq
  omega

/-- The incidence pattern used in Cooper–Mubayi, §2, in a rectangular grid. -/
theorem corner_bound (T : Finset (Fin m × Fin n)) (hm : 0 < m)
    (h : ∀ a b d c, a < d → b < c → (a,b) ∈ T → (a,c) ∈ T → (d,b) ∉ T) :
    T.card + 1 ≤ m+n := by
  let R := T.filter fun p => ∀ j, (p.1,j) ∈ T → j ≤ p.2
  let C := T.filter fun p => ∀ i, (i,p.2) ∈ T → i ≤ p.1
  have hr : R.card ≤ m := by
    have hi : Set.InjOn (Prod.fst : Fin m × Fin n → Fin m) (R : Set (Fin m × Fin n)) := by
      intro p hp r hs he
      change p.1 = r.1 at he
      obtain ⟨hp, hu⟩ := mem_filter.mp hp
      obtain ⟨hs, hv⟩ := mem_filter.mp hs
      apply Prod.ext he
      exact le_antisymm (hv _ (by rw [← he]; exact hp)) (hu _ (by rw [he]; exact hs))
    rw [← card_image_of_injOn hi]
    simpa using card_le_univ (R.image Prod.fst)
  have hc : C.card ≤ n := by
    have hi : Set.InjOn (Prod.snd : Fin m × Fin n → Fin n) (C : Set (Fin m × Fin n)) := by
      intro p hp r hs he
      change p.2 = r.2 at he
      obtain ⟨hp, hu⟩ := mem_filter.mp hp
      obtain ⟨hs, hv⟩ := mem_filter.mp hs
      apply Prod.ext _ he
      exact le_antisymm (hv _ (by rw [← he]; exact hp)) (hu _ (by rw [he]; exact hs))
    rw [← card_image_of_injOn hi]
    simpa using card_le_univ (C.image Prod.snd)
  have ht : T ⊆ R ∪ C := by
    rintro ⟨a,b⟩ hp
    by_contra he
    simp [R, C, hp] at he
    obtain ⟨⟨c,hc,hbc⟩,⟨d,hd,had⟩⟩ := he
    exact h a b d c had hbc hp hc hd
  rcases T.eq_empty_or_nonempty with h₁ | h₁
  · rw [h₁, card_empty]
    omega
  obtain ⟨p,hp,hmax⟩ := exists_max_image T (fun p => p.1.val+p.2.val) h₁
  have hi : 0 < (R ∩ C).card := by
    rw [card_pos]
    refine ⟨p, mem_inter.mpr ⟨mem_filter.mpr ⟨hp, ?_⟩, mem_filter.mpr ⟨hp, ?_⟩⟩⟩
    · intro j hj
      have := hmax (p.1,j) hj
      dsimp at this
      omega
    · intro i hi
      have := hmax (i,p.2) hi
      dsimp at this
      omega
  have := card_union_add_card_inter R C
  have := card_le_card ht
  omega

/-- All open unit balls containing the origin. -/
def commonUnits
    (B : {B : ContinuousBall3 ℝ // B.rSq = 1 ∧ B.contains (0,0,0)}) :=
  B.val.contains

private lemma origin {u : ℝ} (s : ℝ) (hu : 0 < u) (h : u ≤ 1/64) :
    (ball u s).contains (0,0,0) := by
  let r := radial u
  have hr : 2*r < 1 := by
    unfold r radial
    rw [← mul_div_assoc, div_lt_iff₀ (by positivity)]
    nlinarith
  change (0-ax u)*(0-ax u) + (0-r*(circR s).1)*(0-r*(circR s).1) +
    (0-r*(circR s).2)*(0-r*(circR s).2) < 1
  have e : (ax u)^2+r^2 = 2*r := (radial_id u).1
  nlinarith only [hr,e,congrArg (r^2 * ·) (circle s)]

/-- For any N ≤ mn there is an N-point sample on the circular cylinder
where a strong 3/N-net, even for common-origin unit balls, omits at most
m+n-1 points. -/
theorem grid_unit_net (m n N : ℕ) (hp : 0 < N) (hsize : N ≤ m*n) :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = N ∧
      (∀ z ∈ P, z.2.1^2 + z.2.2^2 = 1) ∧
      ∀ S, StrongNetAtLeast commonUnits (3/(N:ℝ)) P S →
        N + 1 ≤ S.card + (m+n) := by
  let L := chooseScale m n
  let U := (univ : Finset (Grid m n)).image (site L)
  have hc : U.card = m*n := by
    unfold U
    rw [card_image_of_injective _ (site_injective L)]
    simp [Grid]
  obtain ⟨P,hP,hN⟩ := exists_subset_card_eq (show N ≤ U.card by omega)
  refine ⟨P,hN,?_,?_⟩
  · intro z hz
    obtain ⟨p,_,rfl⟩ := mem_image.mp (hP hz)
    exact circle (t L p)
  intro S net
  let T := (univ : Finset (Grid m n)).filter fun p => site L p ∈ P \ S
  have sub : P \ S ⊆ T.image (site L) := by
    intro z hz
    obtain ⟨p,_,rfl⟩ := mem_image.mp (hP (mem_sdiff.mp hz).1)
    exact mem_image.mpr ⟨p, mem_filter.mpr ⟨mem_univ _, hz⟩, rfl⟩
  have num : N - S.card ≤ T.card := by
    have h := (card_le_card sub).trans card_image_le
    rwa [card_sdiff_of_subset net.1,hN] at h
  have hm : 0 < m := by
    by_contra! h
    rw [show m = 0 by omega, zero_mul] at hsize
    omega
  suffices h : T.card+1 ≤ m+n by omega
  apply corner_bound T hm
  intro a b d c had hbc hab hac hdb
  let B : {B : ContinuousBall3 ℝ // B.rSq = 1 ∧ B.contains (0,0,0)} :=
    ⟨ball (w L (a,c)) (t L (d,b)), rfl,
      origin _ (w_bounds L (a,c)).1 (w_bounds L (a,c)).2⟩
  let E : Finset (Grid m n) := {(a,b),(a,c),(d,b)}
  have eT : E ⊆ T := by
    intro p he
    simp only [E, mem_insert, mem_singleton] at he
    rcases he with rfl | rfl | rfl
    · exact hab
    · exact hac
    · exact hdb
  have trace (p : Grid m n) : commonUnits B (site L p) ↔ p ∈ E := by
    simpa only [E, B, commonUnits, mem_insert, mem_singleton] using exact_trace L had hbc p
  have h3 : E.card = 3 := by
    simp [E, had.ne, hbc.ne]
  have ge : 3 ≤ (P.filter (commonUnits B)).card := by
    rw [← h3, ← card_image_of_injective E (site_injective L)]
    apply card_le_card
    intro z hz
    obtain ⟨p,he,rfl⟩ := mem_image.mp hz
    exact mem_filter.mpr ⟨(mem_sdiff.mp (mem_filter.mp (eT he)).2).1, (trace p).mpr he⟩
  have heavy : 3/(N:ℝ)*P.card ≤ ((P.filter (commonUnits B)).card : ℝ) := by
    rw [hN, div_mul_cancel₀ _ (by positivity)]
    exact_mod_cast ge
  obtain ⟨z,hz,hb⟩ := net.2 B heavy
  obtain ⟨p,_,rfl⟩ := mem_image.mp (hP (net.1 hz))
  exact (mem_sdiff.mp (mem_filter.mp (eT ((trace p).mp hb))).2).2 hz

theorem thousand :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 1000 ∧
      ∀ S, StrongNetAtLeast commonUnits (3/1000) P S → 937 ≤ S.card := by
  obtain ⟨P,hP,_,hn⟩ := grid_unit_net 32 32 1000 (by decide) (by decide)
  refine ⟨P,hP,fun S hS => ?_⟩
  norm_num at hn
  have := hn S hS
  omega

end
end EpsNets3D.GridCorners
