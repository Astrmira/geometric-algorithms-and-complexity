/-
  Finite vertical prefix tests with a different horizontal quadratic
  in each row. The mixed coefficient depends only on the level.
  See note 96 for double diagonal switches.
-/
module
public import EpsNetsAnalysis.NetDefinitions

@[expose] public section
namespace EpsNets3D.PrefixSwitch
noncomputable section
open Filter Topology
open scoped Classical

def Decides (x : ℝ) (P : Prop) := x ≠ 0 ∧ (x < 0 ↔ P)
private lemma positive {F : ℝ → ℝ} (hc : Continuous F) (h : 0 < F 0) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), 0 < F x :=
  (tendsto_nhdsWithin_of_tendsto_nhds (hc.tendsto 0)).eventually (lt_mem_nhds h)

private lemma stable {F : ℝ → ℝ} (hc : Continuous F) {P : Prop} (h : Decides (F 0) P) :
    ∀ᶠ x in 𝓝[>] (0:ℝ), Decides (F x) P := by
  rcases lt_or_gt_of_ne h.1 with hn | hp
  · filter_upwards [positive hc.neg (by simpa)] with x hx
    simp only [Pi.neg_apply, neg_pos] at hx
    exact ⟨hx.ne, iff_of_true hx (h.2.mp hn)⟩
  · filter_upwards [positive hc hp] with x hx
    exact ⟨hx.ne', iff_of_false (not_lt_of_ge hx.le) (mt h.2.mpr (not_lt_of_ge hp.le))⟩

private lemma scale {x y : ℝ} {P : Prop} (h : 0 < x) :
    Decides (x*y) P ↔ Decides y P := by
  have hh : x*y < 0 ↔ y < 0 := by
    have hm : x*y < x*0 ↔ y < 0 := mul_lt_mul_iff_right₀ h
    simpa only [mul_zero] using hm
  simp [Decides,hh,h.ne']

structure Row where
  b : ℝ
  l : ℝ
  g : ℝ

structure Col where
  y : ℝ
  z : ℝ

def score (q x : ℝ) (p : Row) (c : Col) : ℝ :=
  (1+q^2*x^2)*(c.y-p.b)^2 + (c.z+p.l)*x - p.g*(1-q^2*x^2)

private def liftRow (d u z : ℝ) (p : Row) : Row :=
  ⟨u+d*p.b, -z*u+d^2*p.l, d^2*p.g⟩

private def liftCol (d v z : ℝ) (c : Col) : Col :=
  ⟨v+d*c.y, z*v+d^2*c.z⟩

private lemma same (q x d u z : ℝ) (p : Row) (c : Col) :
    score q x (liftRow d u z p) (liftCol d u z c) = d^2 * score q x p c := by
  simp only [score,liftRow,liftCol]
  ring

private lemma apart {q x u v z : ℝ} (p : Row) (c : Col) (hu : u^2=1) (hv : v^2=1)
    (hne : u ≠ v) (hz : |z*x| < 1) :
    0 < score q x (liftRow 0 u z p) (liftCol 0 v z c) := by
  have hs : (v-u)^2=4 := by
    have hz' : (v-u)*(v+u)=0 := by nlinarith
    have he := (mul_eq_zero.mp hz').resolve_left (sub_ne_zero.mpr (Ne.symm hne))
    rw [show v-u = 2*v by linarith]
    nlinarith
  have hsq : (z*x)^2 < 1 := by nlinarith [sq_abs (z*x),abs_nonneg (z*x)]
  have hm : -2 < (z*x)*(v-u) := by
    have : ((z*x)*(v-u))^2 < 4 := by rw [mul_pow,hs]; linarith
    nlinarith [sq_nonneg ((z*x)*(v-u)+2)]
  simp [score,liftRow,liftCol,hs]
  nlinarith [sq_nonneg (q*x)]

variable {I J : Type} [Finite I] [Finite J]

private lemma pack (q : ℝ) (x : J → ℝ) (lv : I → ℕ)
    (u : I → ℕ → ℝ) (v : J → ℕ → ℝ)
    (hu : ∀ i l, u i l ^ 2 = 1) (hv : ∀ j l, v j l ^ 2 = 1)
    (z : ℕ → ℝ) (hz : ∀ l j, |z l * x j| < 1)
    (root : I → Row) (H : I → J → Prop)
    (h₀ : ∀ i j, Decides
      (score q (x j) (root i) ⟨v j (lv i),z (lv i)*v j (lv i)⟩) (H i j))
    (n r : ℕ) (hn : ∀ i, lv i < r+n) :
    ∃ p : I → Row, ∃ c : J → Col, ∀ i j, r ≤ lv i →
      Decides (score q (x j) (p i) (c j))
        ((∀ l, r ≤ l → l < lv i → u i l = v j l) ∧ H i j) := by
  induction n generalizing r with
  | zero =>
    exact ⟨root, fun _ => ⟨0,0⟩, fun i _ hi => False.elim (by have := hn i; omega)⟩
  | succ n ih =>
    obtain ⟨p,c,hp⟩ := ih (r+1) (fun i => by have := hn i; omega)
    let newP := fun d i => if lv i = r then root i else liftRow d (u i r) (z r) (p i)
    let newC := fun d j => liftCol d (v j r) (z r) (c j)
    have hpos : ∀ᶠ d in 𝓝[>] (0:ℝ), 0 < d := self_mem_nhdsWithin
    have hit : ∀ᶠ d in 𝓝[>] (0:ℝ), ∀ i j, r ≤ lv i →
        Decides (score q (x j) (newP d i) (newC d j))
          ((∀ l, r ≤ l → l < lv i → u i l = v j l) ∧ H i j) := by
      apply eventually_all.mpr
      intro i
      apply eventually_all.mpr
      intro j
      by_cases he : lv i = r
      · simp only [newP,he,↓reduceIte]
        have hc : Continuous (fun d => score q (x j) (root i) (newC d j)) := by
          simp only [score,newC,liftCol]
          fun_prop
        have hh : ∀ l, r ≤ l → l < r → u i l = v j l := fun l h₁ h₂ => by omega
        have ht : Decides (score q (x j) (root i) (newC 0 j)) (H i j) := by
          simpa [newC,liftCol,he] using h₀ i j
        filter_upwards [stable hc ht] with d hd
        intro
        exact ⟨hd.1,hd.2.trans ⟨fun h => ⟨hh,h⟩,fun h => h.2⟩⟩
      by_cases hs : u i r = v j r
      · filter_upwards [hpos] with d hd
        intro hi
        have hiff : (∀ l, r ≤ l → l < lv i → u i l = v j l) ↔
            (∀ l, r+1 ≤ l → l < lv i → u i l = v j l) := by
          constructor
          · exact fun h l hl ht => h l (by omega) ht
          · intro h l hl ht
            rcases hl.eq_or_lt with hrl|hrl
            · rwa [← hrl]
            exact h l hrl ht
        simp only [newP,newC,he,↓reduceIte,hs,same,scale (sq_pos_of_pos hd),hiff]
        exact hp i j (by omega)
      by_cases hl : r < lv i
      · have hc : Continuous (fun d => score q (x j) (newP d i) (newC d j)) := by
          simp only [newP,newC,he,↓reduceIte,score,liftRow,liftCol]
          fun_prop
        have hh : ¬ (∀ l, r ≤ l → l < lv i → u i l = v j l) := fun h => hs (h r le_rfl hl)
        -- The small mixed term is needed also at levels preceding this row.
        have hzr := hz r j
        have ht : 0 < score q (x j) (newP 0 i) (newC 0 j) := by
          simp only [newP,newC,he,↓reduceIte]
          exact apart (p i) (c j) (hu i r) (hv j r) hs hzr
        filter_upwards [positive hc ht] with d hd
        intro
        exact ⟨hd.ne', iff_of_false (not_lt_of_ge hd.le) (fun he' => hh he'.1)⟩
      exact Eventually.of_forall fun _ h => False.elim (by omega)
    obtain ⟨d,hd⟩ := hit.exists
    exact ⟨newP d, newC d, hd⟩

abbrev Point := ℝ × ℝ × ℝ
def sqDist (a b : Point) : ℝ :=
  (a.1-b.1)^2 + (a.2.1-b.2.1)^2 + (a.2.2-b.2.2)^2
def pole : Point := (0,0,1)

private def D (q x : ℝ) := 1+q^2*x^2
private lemma dpos (q x : ℝ) : 0 < D q x := by unfold D; positivity
private def M (h q x : ℝ) (c : Col) := 1+h^2*c.z*x/(2*D q x)
private def site (h q : ℝ) (p : Row) : Point :=
  (h*p.b, -h^2*p.l/(4*q), h^2*p.g/2)
private def center (h q x : ℝ) (c : Col) : Point :=
  (h*c.y, (2*q*x)*M h q x c/D q x, (1-q^2*x^2)*M h q x c/D q x)
private def power (h q x : ℝ) (p : Row) (c : Col) : ℝ :=
  D q x * ((c.y-p.b)^2+h^2*((p.l/(4*q))^2+(p.g/2)^2)) +
    c.z*x + h^2*(c.z*x)^2/(4*D q x) + M h q x c*(p.l*x-p.g*(1-q^2*x^2))

set_option maxHeartbeats 1000000 in
private lemma identity (h q x : ℝ) (hq : 0 < q) (p : Row) (c : Col) :
    D q x*(sqDist (site h q p) (center h q x c) - 1) = h^2*power h q x p c := by
  have hd := dpos q x
  simp only [site,center,sqDist,power,M]
  field_simp
  unfold D
  ring

private lemma balls (x : J → ℝ) (p : I → Row) (c : J → Col) (H : I → J → Prop)
    (q : ℝ) (hq : 0 < q) (hx : ∀ j, |q*x j| < 1/4)
    (ht : ∀ i j, Decides (score q (x j) (p i) (c j)) (H i j)) :
    ∃ f : I → Point, ∃ g : J → Point, (∀ j, sqDist pole (g j) < 1) ∧
      ∀ i j, Decides (sqDist (f i) (g j) - 1) (H i j) := by
  have h₁ : ∀ᶠ h in 𝓝[>] (0:ℝ), ∀ i j, Decides (power h q (x j) (p i) (c j)) (H i j) := by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro j
    apply stable
    · simp only [power,M]
      fun_prop
    · have he : power 0 q (x j) (p i) (c j) = score q (x j) (p i) (c j) := by
        simp [power,score,M,D]
        ring
      rw [he]
      exact ht i j
  have h₂ : ∀ᶠ h in 𝓝[>] (0:ℝ), ∀ j, sqDist pole (center h q (x j) (c j)) < 1 := by
    apply eventually_all.mpr
    intro j
    have hd := dpos q (x j)
    have he : 1 - sqDist pole (center 0 q (x j) (c j)) =
        (1-3*(q*x j)^2)/D q (x j) := by
      simp only [sqDist,pole,center,M]
      field_simp
      unfold D
      ring
    have hc : Continuous (fun h => 1-sqDist pole (center h q (x j) (c j))) := by
      simp only [sqDist,pole,center,M]
      fun_prop
    have hm : 0 < 1-sqDist pole (center 0 q (x j) (c j)) := by
      rw [he]
      exact div_pos (by nlinarith [hx j,sq_abs (q*x j),abs_nonneg (q*x j)]) hd
    filter_upwards [positive hc hm] with h hh
    exact sub_pos.mp hh
  have hpos : ∀ᶠ h in 𝓝[>] (0:ℝ), 0 < h := self_mem_nhdsWithin
  obtain ⟨h,hh,h₃,h₄⟩ := (hpos.and (h₁.and h₂)).exists
  refine ⟨fun i => site h q (p i), fun j => center h q (x j) (c j), h₄, ?_⟩
  intro i j
  rw [← scale (dpos q (x j)),identity h q (x j) hq,scale (sq_pos_of_pos hh)]
  exact h₃ i j

def gate (a b c t x v : ℝ) : ℝ := x^2+a*x+b+c*v+t*x*v

private def localRow (q a b c : ℝ) : Row := ⟨-q^2*c,2*q^2*a,1-2*q^2*b⟩
private def approxGate (a b c t x v q : ℝ) :=
  gate a b c t x v + q^2*(c^2/2 + x^2*(c*v-b)) + q^4*c^2*x^2/2

private lemma localId (a b c t x v q : ℝ) (hv : v^2 = 1) :
    score q x (localRow q a b c) ⟨v,2*q^2*t*v⟩ = (2*q^2)*approxGate a b c t x v q := by
  simp only [localRow,score,approxGate,gate]
  linear_combination (1+q^2*x^2)*hv

/-- Realize all levels of an arbitrary finite binary prefix system in three
dimensions. Only the coefficient of x*v must be shared within one level. -/
theorem prefix_units (k : ℕ) (x : J → ℝ) (lv : I → ℕ) (hl : ∀ i, lv i < k)
    (u : I → ℕ → ℝ) (v : J → ℕ → ℝ)
    (hu : ∀ i l, u i l ^ 2 = 1) (hv : ∀ j l, v j l ^ 2 = 1)
    (a b c : I → ℝ) (t : ℕ → ℝ) (H : I → J → Prop)
    (hg : ∀ i j, Decides (gate (a i) (b i) (c i) (t (lv i)) (x j) (v j (lv i))) (H i j)) :
    ∃ f : I → Point, ∃ g : J → Point, (∀ j, sqDist pole (g j) < 1) ∧
      ∀ i j, Decides (sqDist (f i) (g j)-1)
        ((∀ l < lv i, u i l = v j l) ∧ H i j) := by
  have h₁ : ∀ᶠ q in 𝓝[>] (0:ℝ), ∀ i j, Decides
      (approxGate (a i) (b i) (c i) (t (lv i)) (x j) (v j (lv i)) q) (H i j) := by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro j
    apply stable
    · unfold approxGate; fun_prop
    · simpa [approxGate] using hg i j
  have h₂ : ∀ᶠ q in 𝓝[>] (0:ℝ), ∀ l ∈ Finset.range k, ∀ j, |2*q^2*t l*x j| < 1 := by
    apply (eventually_all_finset _).mpr
    intro l _
    apply eventually_all.mpr
    intro j
    have hc : Continuous (fun q => 1-|2*q^2*t l*x j|) := by fun_prop
    simpa only [sub_pos] using positive hc (by norm_num)
  have h₃ : ∀ᶠ q in 𝓝[>] (0:ℝ), ∀ j, |q*x j| < 1/4 := by
    apply eventually_all.mpr
    intro j
    have hc : Continuous (fun q => 1/4-|q*x j|) := by fun_prop
    simpa only [sub_pos] using positive hc (by norm_num)
  have hpos : ∀ᶠ q in 𝓝[>] (0:ℝ), 0 < q := self_mem_nhdsWithin
  obtain ⟨q,hq,ha,hb,hc⟩ := (hpos.and (h₁.and (h₂.and h₃))).exists
  let z := fun l => if l < k then 2*q^2*t l else 0
  have hz : ∀ l j, |z l * x j| < 1 := by
    intro l j
    by_cases h : l < k
    · simpa [z,h] using hb l (Finset.mem_range.mpr h) j
    · simp [z,h]
  let root := fun i => localRow q (a i) (b i) (c i)
  have ht : ∀ i j, Decides
      (score q (x j) (root i) ⟨v j (lv i),z (lv i)*v j (lv i)⟩) (H i j) := by
    intro i j
    simp only [root,z,hl i,↓reduceIte,localId _ _ _ _ _ _ _ (hv j (lv i))]
    exact (scale (by positivity : 0 < 2*q^2)).mpr (ha i j)
  obtain ⟨p,d,hd⟩ := pack q x lv u v hu hv z hz root H ht k 0 (by simpa using hl)
  apply balls x p d _ q hq hc
  intro i j
  simpa only [Nat.zero_le,forall_true_left] using hd i j (Nat.zero_le _)

def sign (b : Bool) : ℝ := if b then 1 else -1

private lemma sigsq (b : Bool) : sign b ^ 2 = 1 := by cases b <;> norm_num [sign]

private def dropBit (s : ℕ → Bool) : ℕ → Bool := fun n => s (n+1)
private def xval : ℕ → (ℕ → Bool) → ℝ
| 0, _ => 0
| k+1, s => sign (s 0) + 16 * xval k (dropBit s)

private def high : ℕ → ℕ → (ℕ → Bool) → ℝ
| n, 0, s => 16 * xval (n-1) (dropBit s)
| n, i+1, s => 16 * high (n-1) i (dropBit s)

private lemma separate (k : ℕ) (s t : ℕ → Bool) :
    ((∀ l < k, s l = t l) ∧ xval k s = xval k t) ∨
    (¬(∀ l < k, s l = t l) ∧ 2 ≤ |xval k s - xval k t|) := by
  induction k generalizing s t with
  | zero => exact Or.inl ⟨by simp,rfl⟩
  | succ k ih =>
    rw [xval,xval]
    rcases ih (dropBit s) (dropBit t) with ⟨hs,he⟩|⟨hs,he⟩
    · by_cases h : s 0 = t 0
      · refine Or.inl ⟨?_,by rw [he,h]⟩
        rintro (_|l) hl
        · exact h
        · exact hs l (by omega)
      · refine Or.inr ⟨fun e => h (e 0 (by omega)),?_⟩
        rw [he,add_sub_add_right_eq_sub]
        generalize s 0 = a, t 0 = b at *
        cases a <;> cases b <;> norm_num [sign] at *
    · refine Or.inr ⟨fun e => hs (fun l hl => e (l+1) (by omega)),?_⟩
      have hs₁ := sigsq (s 0)
      have ht₁ := sigsq (t 0)
      rcases le_abs.mp he with h|h
      · exact le_abs.mpr (Or.inl (by nlinarith [sq_nonneg (sign (s 0)+1), sq_nonneg (sign (t 0)-1)]))
      · exact le_abs.mpr (Or.inr (by nlinarith [sq_nonneg (sign (s 0)-1), sq_nonneg (sign (t 0)+1)]))

private def highMatch (n i : ℕ) (u s : ℕ → Bool) :=
  ∀ l, i < l → l < n → u l = s l

private lemma cmp (n i : ℕ) (u s : ℕ → Bool) (h : i < n) :
    (highMatch n i u s ∧ |xval n s-high n i u-16^i*sign (s i)| ≤ 16^i/8 - 1/8) ∨
    (¬highMatch n i u s ∧ 8*16^i + 1 ≤ |xval n s-high n i u|) := by
  induction i generalizing n u s with
  | zero =>
    cases n with
    | zero => omega
    | succ n =>
      simp only [xval,high,Nat.add_sub_cancel,pow_zero,one_mul]
      rcases separate n (dropBit s) (dropBit u) with ⟨hs,he⟩|⟨hs,he⟩
      · refine Or.inl ⟨?_,?_⟩
        · rintro (_|l) hl hn
          · omega
          · exact (hs l (by omega)).symm
        rw [he]
        apply abs_le.mpr
        constructor <;> linarith
      · refine Or.inr ⟨fun e => hs (fun l hl => (e (l+1) (by omega) (by omega)).symm),?_⟩
        rw [mul_one]
        rcases le_abs.mp he with h'|h'
        · exact le_abs.mpr (Or.inl (by nlinarith [sigsq (s 0),sq_nonneg (sign (s 0)+1)]))
        · exact le_abs.mpr (Or.inr (by nlinarith [sigsq (s 0),sq_nonneg (sign (s 0)-1)]))
  | succ i ih =>
    cases n with
    | zero => omega
    | succ n =>
      have iff₁ : highMatch (n+1) (i+1) u s ↔ highMatch n i (dropBit u) (dropBit s) := by
        constructor
        · exact fun e l hl hn => e (l+1) (by omega) (by omega)
        · rintro e (_|l) hl hn
          · omega
          · exact e l (by omega) (by omega)
      simp only [xval,high,Nat.add_sub_cancel,iff₁,pow_succ]
      have ha : (1:ℝ) ≤ 16^i := one_le_pow₀ (by norm_num)
      have hb : -1 ≤ sign (s 0) ∧ sign (s 0) ≤ 1 := by
        cases s 0 <;> norm_num [sign]
      rcases ih n (dropBit u) (dropBit s) (by omega) with ⟨hs,he⟩|⟨hs,he⟩
      · refine Or.inl ⟨hs,?_⟩
        obtain ⟨h₁,h₂⟩ := abs_le.mp he
        change |_-16^i*16*sign (dropBit s i)| ≤ _
        apply abs_le.mpr
        constructor <;> linarith
      · refine Or.inr ⟨hs,?_⟩
        -- Allow one unit of rounding on each successive low digit.
        rcases le_abs.mp he with h'|h'
        · exact le_abs.mpr (Or.inl (by linarith))
        · exact le_abs.mpr (Or.inr (by linarith))

private lemma nearGate (b t : Bool) {x r : ℝ} (hr : 0 < r)
    (h : |x-r*sign b| ≤ r/8) : Decides (x^2-r^2-r*sign t*x) (b=t) := by
  have he : 7*r/8 ≤ sign b*x ∧ sign b*x ≤ 9*r/8 := by
    cases b <;> norm_num [sign] at h ⊢ <;> obtain ⟨_,_⟩ := abs_le.mp h <;>
      constructor <;> linarith
  have hh : (sign b*x)^2=x^2 := by rw [mul_pow,sigsq,one_mul]
  have hp := mul_le_mul_of_nonneg_left he.1 hr.le
  by_cases hb : b=t
  · rw [← hb]
    have h₁ : x^2-r^2-r*sign b*x < 0 := by
      have hu := pow_le_pow_left₀ (by linarith [he.1] : 0 ≤ sign b*x) he.2 2
      nlinarith
    exact ⟨h₁.ne,iff_of_true h₁ rfl⟩
  have neg : sign t = -sign b := by cases b <;> cases t <;> norm_num [sign] at *
  have h₂ : 0 < x^2-r^2-r*sign t*x := by
    have hl := pow_le_pow_left₀ (by positivity : 0 ≤ 7*r/8) he.1 2
    rw [neg]
    nlinarith
  exact ⟨h₂.ne',iff_of_false (not_lt_of_ge h₂.le) hb⟩

private lemma test (k i : ℕ) (u s : ℕ → Bool) (t : Bool) (hi : i < k) :
    Decides (gate (-2*high k i u) ((high k i u)^2-((16:ℝ)^i)^2)
      (16^i*high k i u) (-(16:ℝ)^i) (xval k s) (sign t))
      (highMatch k i u s ∧ s i = t) := by
  have eq : ∀ x w r v : ℝ, gate (-2*w) (w^2-r^2) (r*w) (-r) x v =
      (x-w)^2-r^2-r*v*(x-w) := by intros; unfold gate; ring
  rw [eq]
  have hr : (0:ℝ) < 16^i := by positivity
  rcases cmp k i u s hi with ⟨hm,he⟩|⟨hm,he⟩
  · rw [and_iff_right hm]
    exact nearGate (s i) t hr (he.trans (by linarith))
  · let d := xval k s-high k i u
    have hp := pow_le_pow_left₀ (by positivity : (0:ℝ) ≤ 8*16^i+1) he 2
    rw [sq_abs] at hp
    have hd : 0 < d^2-((16:ℝ)^i)^2-16^i*sign t*d := by
      have hq := sq_nonneg (16^i*sign t-d)
      have hh : ((16:ℝ)^i*sign t)^2=((16:ℝ)^i)^2 := by rw [mul_pow,sigsq,mul_one]
      change (8*(16:ℝ)^i+1)^2 ≤ d^2 at hp
      nlinarith [sq_nonneg ((16:ℝ)^i)]
    exact ⟨hd.ne',iff_of_false (not_lt_of_ge hd.le) (fun h => hm h.1)⟩

/-- Rows prescribe the horizontal high and vertical low digits, with the two
diagonal cells at the active bit. All of these open balls contain one point. -/
theorem diagonal_units (k : ℕ) (lv : I → ℕ) (hl : ∀ i, lv i < k)
    (u w : I → ℕ → Bool) (s t : J → ℕ → Bool) :
    ∃ f : I → Point, ∃ g : J → Point, (∀ j, sqDist pole (g j) < 1) ∧
      ∀ i j, Decides (sqDist (f i) (g j)-1)
        ((∀ l < lv i, w i l = t j l) ∧
         (∀ l, lv i < l → l < k → u i l = s j l) ∧ s j (lv i) = t j (lv i)) := by
  let W := fun i => high k (lv i) (u i)
  let H := fun i j => highMatch k (lv i) (u i) (s j) ∧ s j (lv i) = t j (lv i)
  have hs : ∀ b c, sign b = sign c ↔ b = c := by
    intro b c
    cases b <;> cases c <;> norm_num [sign]
  simpa only [hs,H,highMatch] using
    prefix_units k (fun j => xval k (s j)) lv hl (fun i l => sign (w i l))
      (fun j l => sign (t j l)) (fun _ _ => sigsq _) (fun _ _ => sigsq _)
      (fun i => -2*W i) (fun i => (W i)^2-((16:ℝ)^(lv i))^2)
      (fun i => 16^(lv i)*W i) (fun l => -(16:ℝ)^l) H
      (fun i j => test k (lv i) (u i) (s j) (t j (lv i)) (hl i))

end
end EpsNets3D.PrefixSwitch
