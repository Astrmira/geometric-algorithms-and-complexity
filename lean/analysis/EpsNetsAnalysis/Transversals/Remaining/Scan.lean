module

public import EpsNetsAnalysis.Transversals.Remaining.Window

@[expose] public section
namespace EpsNets3D.Transversals.Window

-- 每行有 64 个窗口状态。将同一掩码同时作用于所有可能的前缀基数。
def stripes : ℕ := (2^8704-1)/(2^64-1)

theorem stripes_eq : stripes = repeatUnits 136 := by decide +kernel

def erase (v b : ℕ) := v ^^^ (v &&& b)

theorem survive {v b i : ℕ} (h : v.testBit i = true) (n : b.testBit i = false) :
    (erase v b).testBit i = true := by
  rw [erase,Nat.testBit_xor,Nat.testBit_and,h,n]
  rfl

def high (i : ℕ) := pattern (slot i) * stripes

private theorem bit_high (U : ℕ → Bool) (i : ℕ) (l : i < 135) :
    (high i).testBit (64*count U i + hist U (i+1)) = U i := by
  have smallMask : pattern (slot i) < 2^64 := by
    unfold pattern
    split <;> decide
  have h := count_le U i
  rw [high,stripes_eq,row_bit smallMask (small U _) (by omega),pat _ _ (small U _)]
  exact tail_bit U i _ (by omega) (by omega)

def row (block i : ℕ) := ((block >>> (64*i)) % 2^64)*stripes

theorem bit_row (U : ℕ → Bool) (block i : ℕ) (l : i < 135) :
    (row block i).testBit (idx U i) = block.testBit (64*i + hist U i) := by
  have h := count_le U i
  rw [row,idx,stripes_eq,row_bit (Nat.mod_lt _ (by decide)) (small U i) (by omega),
    Nat.testBit_mod_two_pow,decide_eq_true (small U i),Bool.true_and,Nat.testBit_shiftRight]

def step (dead block i v : ℕ) :=
  let skip := erase (v ||| (v >>> one i)) (high i)
  if dead.testBit i then skip else
  let hit := erase v (row block i)
  skip ||| (((hit ||| (hit <<< one i)) &&& high i) <<< 64)

def scan (dead block : ℕ) : ℕ → ℕ
  | 0 => 1
  | i+1 => step dead block i (scan dead block i)

def Free (U : ℕ → Bool) (dead : ℕ) :=
  ∀ i, i < 135 → U i = true → dead.testBit i = false

def Clear (U : ℕ → Bool) (block : ℕ) :=
  ∀ i, i < 135 → U i = true → block.testBit (64*i + hist U i) = false

theorem next {U : ℕ → Bool} {dead block v i : ℕ} (hf : Free U dead) (hc : Clear U block)
    (l : i < 135) (a : v.testBit (idx U i) = true) :
    (step dead block i v).testBit (idx U (i+1)) = true := by
  have bh := bit_high U i l
  cases e : U i with
  | false =>
    rw [e] at bh
    have low : (erase (v ||| (v >>> one i)) (high i)).testBit (idx U (i+1)) = true := by
      rw [idx,count,ite_eq_right (by simp [e])]
      apply survive _ bh
      rw [Nat.testBit_or,Nat.testBit_shiftRight,Bool.or_eq_true]
      rcases fall e with h|h
      · rw [h]
        exact .inl a
      · exact .inr (by rw [show one i + (64*count U i + hist U (i+1)) = idx U i by
            unfold idx; omega]; exact a)
    unfold step
    split
    · exact low
    · rw [Nat.testBit_or,low,Bool.true_or]
  | true =>
    rw [e] at bh
    have ok := hf i l e
    have g := survive a ((bit_row U block i l).trans (hc i l e))
    simp only [step,ok,Bool.false_eq_true,↓reduceIte,Nat.testBit_or,Bool.or_eq_true]
    right
    rw [idx,count,ite_eq_left e,show 64*(count U i+1)+hist U (i+1) =
        64+(64*count U i+hist U (i+1)) by omega,
      Nat.testBit_shiftLeft,decide_eq_true (by omega),Bool.true_and,
      Nat.add_sub_cancel_left,Nat.testBit_and,bh,Bool.and_true,Nat.testBit_or,Bool.or_eq_true]
    rcases rise e with h|h
    · rw [h]
      exact .inl g
    · right
      rw [Nat.testBit_shiftLeft,decide_eq_true (by omega),Bool.true_and,
        show 64*count U i + hist U (i+1) - one i = idx U i by unfold idx; omega]
      exact g

theorem present {U : ℕ → Bool} {dead block : ℕ} (hf : Free U dead) (hc : Clear U block)
    (i : ℕ) (l : i ≤ 135) : (scan dead block i).testBit (idx U i) = true := by
  induction i with
  | zero => simp only [scan,idx,count,hist]; decide
  | succ i ih => exact next hf hc l (ih (by omega))

set_option exponentiation.threshold 3200 in
theorem bound {U : ℕ → Bool} {dead block : ℕ} (hf : Free U dead) (hc : Clear U block)
    (cert : scan dead block 135 < 2^3136) : count U 135 ≤ 48 := by
  by_contra h
  have lb : 3136 ≤ idx U 135 := by unfold idx; omega
  have lt : scan dead block 135 < 2^idx U 135 :=
    Nat.lt_of_lt_of_le cert (Nat.pow_le_pow_right (by decide) lb)
  have p := present hf hc 135 (by decide)
  exact Bool.false_ne_true ((Nat.testBit_lt_two_pow lt).symm.trans p)

end EpsNets3D.Transversals.Window
