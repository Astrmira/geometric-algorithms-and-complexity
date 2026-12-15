module

public import EpsNetsAnalysis.Transversals.Remaining.Scan

@[expose] public section
namespace EpsNets3D.Transversals.Window

-- 每个锚点给出两种限制。全体点对用于固定锚点后排除单点，近对还可以直接限制窗口。
def Safe (U : ℕ → Bool) (pairs : ℕ) :=
  ∀ i j, i < 135 → j < 135 → U i = true → U j = true →
    pairs.testBit (135*i+j) = false

def two (x y : ℕ) := (1 <<< (135*x+y)) ||| (1 <<< (135*y+x))
def near (x y : ℕ) :=
  if x < y ∧ y ≤ x+6 then (pattern (slot x)) <<< (64*y) else 0
def local3 (x y z : ℕ) :=
  if x < y ∧ y < z ∧ z ≤ x+6 then
    (pattern (slot x) &&& pattern (slot y)) <<< (64*z) else 0

def Apart (U : ℕ → Bool) (x y : ℕ) := U x = true → U y = true → False

theorem pairs_or {U : ℕ → Bool} {x y : ℕ} (a : Safe U x) (b : Safe U y) :
    Safe U (x ||| y) := by
  intro i j hi hj ui uj
  rw [Nat.testBit_or,a i j hi hj ui uj,b i j hi hj ui uj]; rfl

theorem clear_or {U : ℕ → Bool} {x y : ℕ} (a : Clear U x) (b : Clear U y) :
    Clear U (x ||| y) := by
  intro i hi ui
  rw [Nat.testBit_or,a i hi ui,b i hi ui]; rfl

theorem free_or {U : ℕ → Bool} {x y : ℕ} (a : Free U x) (b : Free U y) :
    Free U (x ||| y) := by
  intro i hi ui
  rw [Nat.testBit_or,a i hi ui,b i hi ui]; rfl

theorem smallPattern (i : ℕ) : pattern (slot i) < 2^64 := by
  unfold pattern
  split <;> decide

theorem pair_sound {U : ℕ → Bool} {x y : ℕ} (a : x < 135) (b : y < 135)
    (sep : Apart U x y) : Safe U (two x y) := by
  intro i j hi hj ui uj
  have n₁ : 135*x+y ≠ 135*i+j := by
    intro e
    exact sep (by rwa [show x = i by omega]) (by rwa [show y = j by omega])
  have n₂ : 135*y+x ≠ 135*i+j := by
    intro e
    exact sep (by rwa [show x = j by omega]) (by rwa [show y = i by omega])
  rw [two,Nat.testBit_or,Nat.shiftLeft_eq,Nat.shiftLeft_eq,Nat.one_mul,Nat.one_mul,
    Nat.testBit_two_pow,Nat.testBit_two_pow,decide_eq_false n₁,decide_eq_false n₂]
  rfl

private theorem read (w i j v : ℕ) (b : w < 2^64) (l : v < 64)
    (h : (w <<< (64*j)).testBit (64*i+v) = true) : i = j ∧ w.testBit v = true := by
  rw [Nat.testBit_shiftLeft,Bool.and_eq_true,decide_eq_true_eq] at h
  have eq : i = j := by
    by_contra ne
    have ge : 64 ≤ 64*i+v-64*j := by omega
    have n := Nat.testBit_lt_two_pow
      (Nat.lt_of_lt_of_le b (Nat.pow_le_pow_right (by decide) ge))
    exact Bool.false_ne_true (n.symm.trans h.2)
  rw [eq,Nat.add_sub_cancel_left] at h
  exact ⟨eq,h.2⟩

theorem near_sound {U : ℕ → Bool} {x y : ℕ} (sep : Apart U x y) : Clear U (near x y) := by
  intro i _ u
  unfold near
  split
  · rename_i h
    apply Bool.eq_false_iff.mpr
    intro b
    obtain ⟨rfl,hb⟩ := read _ _ _ _ (smallPattern x) (small U _) b
    rw [pat _ _ (small U _),tail_bit U x _ h.1 h.2] at hb
    exact sep hb u
  · exact Nat.zero_testBit _

theorem local_sound {U : ℕ → Bool} {x y z : ℕ} (sep : U x = true → Apart U y z) :
    Clear U (local3 x y z) := by
  intro i _ u
  unfold local3
  split
  · rename_i h
    apply Bool.eq_false_iff.mpr
    intro b
    obtain ⟨rfl,hb⟩ := read _ _ _ _ (Nat.and_lt_two_pow _ (smallPattern y)) (small U _) b
    rw [Nat.testBit_and,pat _ _ (small U _),pat _ _ (small U _),
      tail_bit U x _ (by omega) (by omega),tail_bit U y _ (by omega) (by omega),
      Bool.and_eq_true] at hb
    exact sep hb.1 hb.2 u
  · exact Nat.zero_testBit _

-- 逐行压缩验证过的三元禁止式。第三列不需要固定锚点。
abbrev Link := ℕ × ℕ × ℕ
def links (x : ℕ) : List (ℕ × ℕ) → Link
  | [] => (0,0,0)
  | (y,z)::r =>
    let (p,q,t) := links x r
    (two y z ||| p,near y z ||| q,local3 x y z ||| t)

def Good (U : ℕ → Bool) (x : ℕ) (r : Link) :=
  (U x = true → Safe U r.1 ∧ Clear U r.2.1) ∧ Clear U r.2.2

theorem zero (U : ℕ → Bool) (x : ℕ) : Good U x (0,0,0) :=
  ⟨fun _ => ⟨fun _ _ _ _ _ _ => Nat.zero_testBit _,fun _ _ _ => Nat.zero_testBit _⟩,
    fun _ _ _ => Nat.zero_testBit _⟩

theorem assemble {U : ℕ → Bool} {x : ℕ} {rs : List (ℕ × ℕ)}
    (h : ∀ r ∈ rs, r.1 < 135 ∧ r.2 < 135 ∧ (U x = true → Apart U r.1 r.2)) :
    Good U x (links x rs) := by
  induction rs with
  | nil => exact zero U x
  | cons r rs ih =>
    obtain ⟨y,z⟩ := r
    have next := ih (fun w m => h w (List.mem_cons_of_mem _ m))
    obtain ⟨a,b,sep⟩ := h (y,z) List.mem_cons_self
    simp only [links]
    refine ⟨fun hx => ?_, clear_or (local_sound sep) next.2⟩
    exact ⟨pairs_or (pair_sound a b (sep hx)) (next.1 hx).1,
      clear_or (near_sound (sep hx)) (next.1 hx).2⟩

end EpsNets3D.Transversals.Window
