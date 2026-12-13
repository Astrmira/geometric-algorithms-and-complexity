/-
  Soundness of small ball certificates encoded as bit-parallel truth tables.
  One bit per subset. All integer computations use kernel reduction.
-/
module

public import EpsNetsAnalysis.GeometricNets
public import Mathlib.Data.Finset.Card
public import Mathlib.Data.Finset.Image

@[expose] public section

namespace EpsNets3D.FiniteBallTables
open Finset

/-! ## Truth tables indexed by omitted sites -/

/-- Bit i in the lower half is copied from lo, bit (width+i) from hi. -/
def halves (width lo hi : ℕ) : ℕ :=
  (lo % (1 <<< width)) ||| (hi <<< width)

def large : ℕ → ℕ → ℕ
  | 0, k => if k = 0 then 1 else 0
  | n+1, k => halves (2^n) (large n k) (large n (k-1))

def inside (b : ScaledBall3) (p : IntPt3) : Bool :=
  scaledBallContainsPt b p

def containsTrace (b : ScaledBall3) : List IntPt3 → ℕ
  | [] => 1
  | p :: ps =>
    let a := containsTrace b ps
    halves (2^ps.length) (if inside b p then 0 else a) a

def covered (ps : List IntPt3) : List ScaledBall3 → ℕ
  | [] => 0
  | b :: bs => containsTrace b ps ||| covered ps bs

def valid (ps : List IntPt3) (b : ScaledBall3) (r : ℕ) : Prop :=
  0 < b.1 ∧ 0 < b.2.2.2.2 ∧ (ps.filter (inside b)).length = r

instance (ps : List IntPt3) (b : ScaledBall3) (r : ℕ) : Decidable (valid ps b r) := by
  unfold valid
  infer_instance

/-- The allowed exceptions form a bit mask. A zero mask allows no exceptions. -/
def certifies (ps : List IntPt3) (bs : List ScaledBall3) (k exceptions : ℕ) : Prop :=
  (large ps.length k &&& (covered ps bs ||| exceptions)) = large ps.length k

instance (ps : List IntPt3) (bs : List ScaledBall3) (k exceptions : ℕ) :
    Decidable (certifies ps bs k exceptions) := by
  unfold certifies
  infer_instance

def indexOf (omitted : IntPt3 → Bool) : List IntPt3 → ℕ
  | [] => 0
  | p :: ps => if omitted p then 2^ps.length + indexOf omitted ps else indexOf omitted ps

private theorem index_lt (f : IntPt3 → Bool) (ps : List IntPt3) :
    indexOf f ps < 2^ps.length := by
  induction ps with
  | nil => simp [indexOf]
  | cons p ps ih =>
    rw [indexOf, List.length_cons, pow_succ]
    split <;> omega

private theorem bit_halves (w a b i : ℕ) (hi : i < w) (v : Bool) :
    (halves w a b).testBit (if v then w+i else i) =
    if v then b.testBit i else a.testBit i := by
  unfold halves
  rw [Nat.shiftLeft_eq, one_mul, Nat.testBit_or, Nat.testBit_mod_two_pow, Nat.testBit_shiftLeft]
  cases v
  · simp [hi, Nat.not_le_of_lt hi]
  · simp [Nat.not_lt_of_ge (Nat.le_add_right w i)]

private theorem large_spec (f : IntPt3 → Bool) (ps : List IntPt3) (k : ℕ) :
    (large ps.length k).testBit (indexOf f ps) = true ↔ k ≤ (ps.filter f).length := by
  induction ps generalizing k with
  | nil =>
    cases k <;> simp [large, indexOf]
  | cons p ps ih =>
    rw [List.length_cons, large, indexOf, bit_halves _ _ _ _ (index_lt f ps)]
    cases hp : f p
    · simpa [List.filter, hp] using ih k
    · simp only [ite_true, ih]
      simp [List.filter, hp]

private theorem trace_spec (f : IntPt3 → Bool) (b : ScaledBall3) (ps : List IntPt3) :
    (containsTrace b ps).testBit (indexOf f ps) = true ↔
    ∀ p ∈ ps, inside b p = true → f p = true := by
  induction ps with
  | nil => simp [containsTrace, indexOf]
  | cons p ps ih =>
    rw [containsTrace, indexOf]
    rw [bit_halves _ _ _ _ (index_lt f ps)]
    cases hp : f p <;> cases hb : inside b p <;> simp [ih, hp, hb]

private theorem cover_spec (f : IntPt3 → Bool) (bs : List ScaledBall3) (ps : List IntPt3)
    (h : (covered ps bs).testBit (indexOf f ps) = true) :
    ∃ b ∈ bs, ∀ p ∈ ps, inside b p = true → f p = true := by
  induction bs with
  | nil => simp [covered] at h
  | cons b bs ih =>
    rw [covered, Nat.testBit_or, Bool.or_eq_true] at h
    rcases h with h | h
    · exact ⟨b, List.mem_cons_self, (trace_spec f b ps).mp h⟩
    · obtain ⟨c, hc, hh⟩ := ih h
      exact ⟨c, List.mem_cons_of_mem _ hc, hh⟩

theorem trace_or_exception {ps : List IntPt3} {bs : List ScaledBall3} {k exceptions : ℕ}
    (hc : certifies ps bs k exceptions) (f : IntPt3 → Bool) (h : k ≤ (ps.filter f).length) :
    (∃ b ∈ bs, ∀ p ∈ ps, inside b p = true → f p = true) ∨
       exceptions.testBit (indexOf f ps) = true := by
  unfold certifies at hc
  have hbit := (large_spec f ps k).mpr h
  have both := congrArg (fun w => Nat.testBit w (indexOf f ps)) hc
  rw [Nat.testBit_and, hbit, Bool.true_and, Nat.testBit_or, Bool.or_eq_true] at both
  exact both.imp_left (cover_spec f bs ps)

theorem index_eq {ps : List IntPt3} {f g : IntPt3 → Bool}
    (h : indexOf f ps = indexOf g ps) : ps.filter f = ps.filter g := by
  induction ps with
  | nil => rfl
  | cons p ps ih =>
    have hf := index_lt f ps
    have hg := index_lt g ps
    rw [indexOf, indexOf] at h
    cases e : f p <;> cases d : g p <;> simp [e, d] at h ⊢
    · exact ih h
    · omega
    · omega
    · exact ih h

/-! ## Interpreting integer certificates as real open balls -/

noncomputable section
open scoped Classical

def embed (p : IntPt3) : ℝ × ℝ × ℝ :=
  (zCast p.1, zCast p.2.1, zCast p.2.2)

theorem embed_injective : Function.Injective embed := by
  rintro ⟨a, b, c⟩ ⟨x, y, z⟩ h
  change ((a : ℝ), (b : ℝ), (c : ℝ)) = ((x : ℝ), (y : ℝ), (z : ℝ)) at h
  simpa using h

def sites (ps : List IntPt3) : Finset (ℝ × ℝ × ℝ) :=
  ps.toFinset.image embed

theorem card_sites {ps : List IntPt3} (h : ps.Nodup) :
    (sites ps).card = ps.length := by
  unfold sites
  rw [card_image_of_injective _ embed_injective, List.toFinset_card_of_nodup h]

def flags (A : Finset (ℝ × ℝ × ℝ)) (p : IntPt3) : Bool := decide (embed p ∈ A)

theorem omitted_length {ps : List IntPt3} (hn : ps.Nodup)
    (A : Finset (ℝ × ℝ × ℝ)) (hA : A ⊆ sites ps) :
    (ps.filter (flags A)).length = A.card := by
  let f := flags A
  have he : sites (ps.filter f) = A := by
    ext x
    constructor
    · intro hx
      obtain ⟨p, hp, rfl⟩ := mem_image.mp hx
      exact of_decide_eq_true (List.mem_filter.mp (List.mem_toFinset.mp hp)).2
    · intro hx
      obtain ⟨p, hp, rfl⟩ := mem_image.mp (hA hx)
      exact mem_image.mpr ⟨p, List.mem_toFinset.mpr
        (List.mem_filter.mpr ⟨List.mem_toFinset.mp hp, decide_eq_true hx⟩), rfl⟩
  rw [← card_sites (hn.filter (flags A)), he]

theorem continuous_trace (ps : List IntPt3) (b : ScaledBall3)
    (hd : 0 < b.1) (hm : 0 < b.2.2.2.2) :
    (sites ps).filter (scaledToContinuousBall (F := ℝ) b hd hm).contains =
      sites (ps.filter (inside b)) := by
  let B := scaledToContinuousBall (F := ℝ) b hd hm
  have hi : ∀ p, B.contains (embed p) ↔ inside b p = true :=
    fun p => scaledToContinuousBall_iff b hd hm p
  have ht : (sites ps).filter B.contains = sites (ps.filter (inside b)) := by
    ext x
    constructor
    · intro hx
      obtain ⟨hmem, hit⟩ := mem_filter.mp hx
      obtain ⟨p, hp, rfl⟩ := mem_image.mp hmem
      exact mem_image.mpr ⟨p, List.mem_toFinset.mpr (List.mem_filter.mpr
        ⟨List.mem_toFinset.mp hp, (hi p).mp hit⟩), rfl⟩
    · intro hx
      obtain ⟨p, hp, rfl⟩ := mem_image.mp hx
      obtain ⟨hmem, hit⟩ := List.mem_filter.mp (List.mem_toFinset.mp hp)
      exact mem_filter.mpr ⟨mem_image.mpr ⟨p, List.mem_toFinset.mpr hmem, rfl⟩,
        (hi p).mpr hit⟩
  exact ht

theorem realize {ps : List IntPt3} (hn : ps.Nodup)
    (A : Finset (ℝ × ℝ × ℝ)) {r : ℕ} {b : ScaledBall3}
    (hv : valid ps b r) (hsub : ∀ p ∈ ps, inside b p = true → flags A p = true) :
    ∃ B : ContinuousBall3 ℝ,
      ((sites ps).filter B.contains).card = r ∧ (sites ps).filter B.contains ⊆ A := by
  obtain ⟨hd, hm, hlen⟩ := hv
  let B := scaledToContinuousBall (F := ℝ) b hd hm
  have hi : ∀ p, B.contains (embed p) ↔ inside b p = true :=
    fun p => scaledToContinuousBall_iff b hd hm p
  have ht : (sites ps).filter B.contains = sites (ps.filter (inside b)) :=
    continuous_trace ps b hd hm
  refine ⟨B, ?_, ?_⟩
  · rw [ht, card_sites (hn.filter (inside b)), hlen]
  · intro x hx
    obtain ⟨hmem, hit⟩ := mem_filter.mp hx
    obtain ⟨p, hp, rfl⟩ := mem_image.mp hmem
    exact of_decide_eq_true (hsub p (List.mem_toFinset.mp hp) ((hi p).mp hit))

end
end EpsNets3D.FiniteBallTables
